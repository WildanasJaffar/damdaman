function onClick(i) {
  // pilih bidak sendiri
  if (state[i] === turn) {
    selected = i
    draw()
    afterHumanMove()

    const winner = checkWin()
    if (winner) {
      endGame(winner)
    }

    return
  }

  if (selected !== null && state[i] === null) {

    // =====================
    // CEK MAKAN
    // =====================
    const eatenIndex = canEat(selected, i)
    if (eatenIndex !== false) {
      state[i] = turn
      state[selected] = null
      state[eatenIndex] = null

      // pindah posisi seleksi ke titik baru
      selected = i

      // cek apakah masih bisa makan lagi
      if (!hasMoreEat(state, selected, turn)) {
        selected = null
        turn = turn === 'red' ? 'blue' : 'red'
      }

      draw()
      afterHumanMove()

      const winner = checkWin()
      if (winner) {
        endGame(winner)
      }

      return
    }

    // =====================
    // PINDAH BIASA
    // =====================
    if (adjacency[selected]?.includes(i)) {
      state[i] = turn
      state[selected] = null
      selected = null
      turn = turn === 'red' ? 'blue' : 'red'
      draw()
      afterHumanMove()

      const winner = checkWin()
      if (winner) {
        endGame(winner)
      }
    }
  }
}