const mazeElement = document.getElementById("maze");
const messageBox = document.getElementById("messageBox");

const maze = [
  "###########E########",
  "#     #       #  M #",
  "# ### # ####### ## #",
  "# #   #  M  # # #  #",
  "# # ####### # # # ##",
  "# # M     # #M# #  #",
  "# ####### # # # ####",
  "#   M   # #   #    #",
  "##### # # ### # ####",
  "#   # # #     # M  #",
  "# # # # ####### ## #",
  "# #   #  M    # #M #",
  "# ####### ### # ####",
  "#  M    # #   #    #",
  "# ##### # # ###### #",
  "# M   # # #  M   # #",
  "### # # # ###### #M#",
  "#   #  M#  M   # # #",
  "# ########### ## # #",
  "#P       M     #   #",
  "####################"
];

function mensagensAleatorias() {
  const frases = [
    "🌟 Você é mais forte do que imagina!",
    "💪 Cada passo é uma vitória.",
    "🤝 Sempre há alguém disposto a ouvir você.",
    "💛 A sua vida tem muito valor."
  ];
  return frases[Math.floor(Math.random() * frases.length)];
}

// Posição inicial do jogador
let playerPos = { x: 1, y: 1 };
for (let y = 0; y < maze.length; y++) {
  for (let x = 0; x < maze[y].length; x++) {
    if (maze[y][x] === "P") playerPos = { x, y };
  }
}

// Ajusta o tamanho das células
function ajustarTamanhoCelas() {
  const containerHeight = window.innerHeight 
    - document.querySelector("h1").offsetHeight
    - document.querySelector(".controls").offsetHeight
    - 20;
  const containerWidth = window.innerWidth * 0.9;
  const cellSize = Math.floor(Math.min(containerHeight / maze.length, containerWidth / maze[0].length));
  mazeElement.style.gridTemplateColumns = `repeat(${maze[0].length}, ${cellSize}px)`;
  document.querySelectorAll(".cell").forEach(cell => {
    cell.style.width = `${cellSize}px`;
    cell.style.height = `${cellSize}px`;
  });
}

// Desenha o labirinto
function drawMaze() {
  mazeElement.innerHTML = "";
  for (let y = 0; y < maze.length; y++) {
    for (let x = 0; x < maze[y].length; x++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      if (maze[y][x] === "#") cell.classList.add("wall");
      if (playerPos.x === x && playerPos.y === y) cell.classList.add("player");
      mazeElement.appendChild(cell);
    }
  }
  ajustarTamanhoCelas();
}

// Atualiza mensagem
function checkMessage() {
  if (maze[playerPos.y][playerPos.x] === "M") {
    messageBox.innerText = mensagensAleatorias();
  } else if (maze[playerPos.y][playerPos.x] === "E") {
    messageBox.innerText = "🌻 Você chegou ao fim! Nunca esqueça: você não está sozinho.";
  } else {
    messageBox.innerText = "✨ Encontre a saída e lembre-se: você nunca está sozinho!";
  }
}

// Movimentação
function move(dir) {
  let newX = playerPos.x;
  let newY = playerPos.y;
  if (dir === "up") newY--;
  if (dir === "down") newY++;
  if (dir === "left") newX--;
  if (dir === "right") newX++;
  if (maze[newY][newX] !== "#") {
    playerPos = { x: newX, y: newY };
    drawMaze();
    checkMessage();
  }
}

// Teclado
document.addEventListener("keydown", (event) => {
  switch (event.key) {
    case "ArrowUp": case "w": case "W": move("up"); break;
    case "ArrowDown": case "s": case "S": move("down"); break;
    case "ArrowLeft": case "a": case "A": move("left"); break;
    case "ArrowRight": case "d": case "D": move("right"); break;
  }
});

// Resize
window.addEventListener("resize", ajustarTamanhoCelas);

// Primeira renderização
drawMaze();
checkMessage();
