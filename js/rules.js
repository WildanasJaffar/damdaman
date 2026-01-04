function canEat(from, to) {
  // harus kosong
  if (state[to] !== null) return false

  const [x1, y1] = points[from]
  const [x2, y2] = points[to]

  // titik tengah
  let mx = (x1 + x2) / 2
  let my = (y1 + y2) / 2
  
  if (y1 == 20) {
    if (y2 == 150) {
      my = 80
    } else if (y2 == 250) {
      my = 150
    }
  } else if (y1 == 80) {
    if (y2 == 250) {
      mx = 300;
      my = 150;
    }
  } else if (y1 == 150) {
    if (y2 == 20) {
      my = 80
    }
  } else if (y1 == 250){
    if (y2 == 20) {
      my = 150
    } if (y2 == 80) {
      mx = 300
      my = 150
    }
  } else if (y1 == 700) {
    if (y2 == 550) {
      my = 620
    } else if (y2 == 450){
      my = 550
    }
  } else if (y1 == 450) {
    if (y2 == 700) {
      my = 550
    } else if (y2 == 620) {
      my == 550;
    }
  } else if (y1 == 550) {
    if (y2 == 700) {
      my = 620
    }
  } else if (y1 == 620) {
    if (y2 == 450) {
      mx = 300
      my = 550
    }
  }

  // cari index titik tengah
  const midIndex = points.findIndex(([x, y]) => x === mx && y === my)
  if (midIndex === -1) return false

  // harus ada lawan di tengah
  if (state[midIndex] === null) return false
  if (state[midIndex] === turn) return false

  // from -> mid -> to harus segaris
  const is_one_line = adjacency[from]?.includes(midIndex) && adjacency[midIndex]?.includes(to)
  if (is_one_line) return midIndex

  return false
}

function canEatSim(state, from, to, player) {
  if (state[to] !== null) return false

  const [x1, y1] = points[from]
  const [x2, y2] = points[to]

  let mx = (x1 + x2) / 2
  let my = (y1 + y2) / 2

  if (y1 == 20) {
    if (y2 == 150) {
      my = 80
    } else if (y2 == 250) {
      my = 150
    }
  } else if (y1 == 80) {
    if (y2 == 250) {
      mx = 300;
      my = 150;
    }
  } else if (y1 == 150) {
    if (y2 == 20) {
      my = 80
    }
  } else if (y1 == 250){
    if (y2 == 20) {
      my = 150
    } if (y2 == 80) {
      mx = 300
      my = 150
    }
  } else if (y1 == 700) {
    if (y2 == 550) {
      my = 620
    } else if (y2 == 450){
      my = 550
    }
  } else if (y1 == 450) {
    if (y2 == 700) {
      my = 550
    } else if (y2 == 620) {
      my == 550;
    }
  } else if (y1 == 550) {
    if (y2 == 700) {
      my = 620
    }
  } else if (y1 == 620) {
    if (y2 == 450) {
      mx = 300
      my = 550
    }
  }

  const midIndex = points.findIndex(([x,y]) => x === mx && y === my)
  if (midIndex === -1) return false
  if (state[midIndex] === null) return false
  if (state[midIndex] === player) return false

  const is_one_line = adjacency[from]?.includes(midIndex) && adjacency[midIndex]?.includes(to)
  if (is_one_line) return midIndex

  return false
}

function hasMoreEat(state, from, player) {
  for (let i = 0; i < state.length; i++) {
    if (canEatSim(state, from, i, player) !== false) return true
  }

  return false
}

function checkWin() {
  let redCount = 0
  let blueCount = 0

  state.forEach(p => {
    if (p === 'red') redCount++
    if (p === 'blue') blueCount++
  })

  if (redCount === 0) return 'blue'
  if (blueCount === 0) return 'red'
  return null
}

function endGame(winner) {
  alert(
    winner === 'red'
      ? 'Merah MENANG 🎉'
      : 'Biru MENANG 🎉'
  )
}

function checkWinSim(state) {
  let redCount = 0
  let blueCount = 0

  state.forEach(p => {
    if (p === 'red') redCount++
    if (p === 'blue') blueCount++
  })

  if (redCount === 0) return 'blue'
  if (blueCount === 0) return 'red'
  return null
}

function aiMove(player, strategy = 'A', simCount = 500) {
  const bestNode = mcts(state, player, simCount, strategy)
  if (!bestNode || !bestNode.move) return

  const move = bestNode.move

  state[move.from] = null
  state[move.to] = player
  if (move.eat !== null) {
    state[move.eat] = null
  }

  turn = player === 'red' ? 'blue' : 'red'
  draw()

  const winner = checkWin()
  if (winner) endGame(winner)
}

// merah manusia, biru AI
function afterHumanMove() {
  if (turn === 'blue') {
    setTimeout(() => {
      aiMove('blue', 'B', 800)
    }, 300)
  }
}