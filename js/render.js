/* ======================
   RENDER
====================== */

const svg = document.getElementById('board')

function draw() {
  svg.innerHTML = ''

  // garis
  edges.forEach(([a,b]) => {
    const [x1,y1] = points[a]
    const [x2,y2] = points[b]
    const line = document.createElementNS("http://www.w3.org/2000/svg","line")
    line.setAttribute('x1',x1)
    line.setAttribute('y1',y1)
    line.setAttribute('x2',x2)
    line.setAttribute('y2',y2)
    line.setAttribute('stroke','#444')
    line.setAttribute('stroke-width','3')
    svg.appendChild(line)
  })

  // titik
  points.forEach(([x,y],i) => {
    const circle = document.createElementNS("http://www.w3.org/2000/svg","circle")
    circle.setAttribute('cx',x)
    circle.setAttribute('cy',y)
    circle.setAttribute('r',18)
    circle.setAttribute('fill',
      state[i] === 'red' ? '#ef4444' :
      state[i] === 'blue' ? '#3b82f6' :
      '#e5e7eb'
    )
    circle.setAttribute('stroke', selected === i ? '#000' : '#333')
    circle.setAttribute('stroke-width', selected === i ? '4' : '2')
    circle.classList.add('cursor-pointer')

    circle.addEventListener('click', () => onClick(i))
    svg.appendChild(circle)
  })

  const winner = checkWin()
  if (winner) {
    document.getElementById('turn').textContent = winner === 'red'
      ? 'Merah MENANG 🎉'
      : 'Biru MENANG 🎉'
  } else {
    document.getElementById('turn').textContent = 'Giliran: ' + (turn === 'red' ? 'Merah' : 'Biru')
  }
}