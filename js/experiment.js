// AI vs AI
function playAIVsAI(
  strategyRed,
  strategyBlue,
  simCount = 500,
  delay = 50
) {
  function step() {
    const winner = checkWin()
    if (winner) {
      
      return
    }

    if (turn === 'red') {
      aiMove('red', strategyRed, simCount)
    } else {
      aiMove('blue', strategyBlue, simCount)
    }

    setTimeout(step, delay)
  }

  step()
}
// 
function runExperiment(
  nGame,
  strategyRed,
  strategyBlue,
  simCount = 300
) {
  let winRed = 0
  let winBlue = 0

  for (let g = 0; g < nGame; g++) {
    // reset state
    state = state.slice()
    turn = 'red'

    let safety = 0
    while (!checkWinSim(state) && safety < 200) {
      if (turn === 'red') {
        const node = mcts(state, 'red', simCount, strategyRed)
        if (!node) break
        state = applyMove(state, node.move, 'red').state
        turn = 'blue'
      } else {
        const node = mcts(state, 'blue', simCount, strategyBlue)
        if (!node) break
        state = applyMove(state, node.move, 'blue').state
        turn = 'red'
      }
      safety++
    }

    const winner = checkWinSim(state)
    if (winner === 'red') winRed++
    if (winner === 'blue') winBlue++
  }

  console.table({
    strategyRed,
    strategyBlue,
    nGame,
    winRed,
    winBlue,
    draw: nGame - winRed - winBlue
  })
}
