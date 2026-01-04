const cloneState = (state) => state.slice()

const getLegalMoves = (state, player) => {
  const moves = []

  for (let i = 0; i < state.length; i++) {
    if (state[i] !== player) continue

    for (let j = 0; j < state.length; j++) {
      // cek makan
      const eatIndex = canEatSim(state, i, j, player)
      if (eatIndex !== false) {
        moves.push({
          from: i,
          to: j,
          eat: eatIndex
        })
      }

      // pindah biasa
      if (state[j] === null && adjacency[i]?.includes(j)) {
        moves.push({
          from: i,
          to: j,
          eat: null
        })
      }
    }
  }

  return moves
}

const applyMove = (state, move, player) => {
  const newState = cloneState(state)

  newState[move.from] = null
  newState[move.to] = player

  let has_more_eat = false

  if (move.eat !== null) {
    newState[move.eat] = null
    has_more_eat = hasMoreEat(newState, move.to, player)
  }

  return {
    state: newState,
    has_more_eat
  }
}

class MCTSNode {
  constructor(state, player, parent = null, move = null) {
    this.state = state
    this.player = player // player yg AKAN jalan
    this.parent = parent
    this.move = move

    this.children = []
    this.visits = 0
    this.wins = 0
  }

  get winRate() {
    return this.visits === 0 ? 0 : this.wins / this.visits
  }
}

// Metode A
const selectChildByWinRate = (node) => {
  return node.children.reduce((best, child) => {
    if (!best) return child
    return child.winRate > best.winRate ? child : best
  }, null)
}

// Metode B (UCT)
const selectChildByUCT = (node, c = Math.sqrt(2)) => {
  return node.children.reduce((best, child) => {
    if (!best) return child

    const uct = (n) => {
      if (n.visits === 0) return Infinity

      return (
        n.wins / n.visits +
        c * Math.sqrt(Math.log(node.visits) / n.visits)
      )
    }

    return uct(child) > uct(best) ? child : best
  }, null)
}

// Metode C
const selectChildEpsilonGreedy = (node, epsilon = 0.2) => {
  if (Math.random() < epsilon) {
    return node.children[
      Math.floor(Math.random() * node.children.length)
    ]
  }
  return selectChildByWinRate(node)
}

const selection = (node, strategy) => {
  let current = node

  while (current.children.length > 0) {
    if (strategy === 'A') {
      current = selectChildByWinRate(current)
    } else if (strategy === 'B') {
      current = selectChildByUCT(current)
    } else if (strategy === 'C') {
      current = selectChildEpsilonGreedy(current)
    }
  }

  return current
}

const expansion = (node) => {
  const moves = getLegalMoves(node.state, node.player)

  const triedMoves = node.children.map(c => JSON.stringify(c.move))

  const untried = moves.filter(
    m => !triedMoves.includes(JSON.stringify(m))
  )

  if (untried.length === 0) return node

  const move = untried[Math.floor(Math.random() * untried.length)]
  const result = applyMove(node.state, move, node.player)
  const nextState = result.state

  const nextPlayer = node.player === 'red' ? 'blue' : 'red'

  const child = new MCTSNode(nextState, nextPlayer, node, move)
  node.children.push(child)

  return child
}

const simulation = (state, player, maxStep = 50) => {
  let currentState = cloneState(state)
  let currentPlayer = player
  let forcePos = null // posisi bidak yang wajib lanjut makan

  for (let i = 0; i < maxStep; i++) {
    let moves = getLegalMoves(currentState, currentPlayer)

    // kalau lagi makan beruntun, filter hanya bidak itu
    if (forcePos !== null) {
      moves = moves.filter(m => m.from === forcePos && m.eat !== null)
    }

    if (moves.length === 0) break

    const move = moves[Math.floor(Math.random() * moves.length)]
    const result = applyMove(currentState, move, currentPlayer)

    currentState = result.state

    if (move.eat !== null && result.has_more_eat) {
      // masih boleh makan → player tetap
      forcePos = move.to
    } else {
      // ganti giliran
      currentPlayer = currentPlayer === 'red' ? 'blue' : 'red'
      forcePos = null
    }

    const winner = checkWinSim(currentState)
    if (winner) return winner
  }

  return null
}


const backpropagation = (node, winner, aiPlayer) => {
  let current = node

  while (current) {
    current.visits++

    if (winner === aiPlayer) {
      current.wins++
    }

    current = current.parent
  }
}

const mcts = (rootState, aiPlayer, nSim, strategy) => {
  const root = new MCTSNode(rootState, aiPlayer)

  for (let i = 0; i < nSim; i++) {
    let node = selection(root, strategy)
    node = expansion(node)
    const winner = simulation(node.state, node.player)
    backpropagation(node, winner, aiPlayer)
  }

  return selectChildByWinRate(root)
}