/* ======================
   DATA PAPAN
====================== */

// titik (x, y)
const points = []

// GRID 5x5
const startX = 100
const startY = 150
const gap = 100

for (let r = 0; r < 5; r++) {
  for (let c = 0; c < 5; c++) {
    points.push([
      startX + c * gap,
      startY + r * gap
    ])
  }
}

// segitiga atas
points.unshift(
  [300, 20], [200, 20], [400, 20],
  [250, 80], [350, 80]
)

// segitiga bawah
points.push(
  [250, 620], [350, 620],
  [300, 700], 
  [200, 700], 
  [400, 700],
)

const GRID_OFFSET = 4
const GRID_SIZE = 5

function buildGridEdges5x5(offset) {
  const e = []
  const cols = 5

  const idx = (r, c) => offset + r * cols + c

  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const i = idx(r, c)

      // kanan
      if (c < 4) e.push([i, idx(r, c + 1)])
      // bawah
      if (r < 4) e.push([i, idx(r + 1, c)])

      // diagonal \
      if (r < 4 && c < 4)
        e.push([i, idx(r + 1, c + 1)])

      // diagonal /
      if (r < 4 && c > 0)
        e.push([i, idx(r + 1, c - 1)])
    }
  }
  return e
}

const edges = [

  /* =====================
     SEGITIGA ATAS
  ====================== */
  [0,1],[0,2],[0,7], 
  [1,3],[2,4],[3,4],

  /* sambungan ke grid */
  [3,7],
  [4,7],

  /* =====================
     GRID 5x5
  ====================== */
  ...buildGridEdges5x5(5),

  /* =====================
     SEGITIGA BAWAH
  ====================== */
  // sambungan dari tengah grid
  [27,30],[27,31],[27,32],
  [30,31],
  [32,33],
  [32,34],
  [30,33],
  [31,34]
]

// sambungan segitiga bawah
const bottomCenter = GRID_OFFSET + 12 // titik tengah grid
const bottomStart = GRID_OFFSET + 25

// adjacency map
const adjacency = {}
edges.forEach(([a,b]) => {
  adjacency[a] ??= []
  adjacency[b] ??= []
  adjacency[a].push(b)
  adjacency[b].push(a)
})