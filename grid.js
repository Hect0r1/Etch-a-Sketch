function getRandomIntInclusive(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); // The maximum is inclusive and the minimum is inclusive
}

const promptButton = document.getElementById("promptButton");

promptButton.addEventListener("click", promptGridSize);

function activateHoverEffect(eventObject) {
    let red = getRandomIntInclusive(0, 255);
    let green = getRandomIntInclusive(0, 255);
    let blue = getRandomIntInclusive(0, 255);
    eventObject.target.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
}

function createGrid(semiTotalSquares) {
    let gridContainer = document.getElementById("gridContainer");
    const gridWidth = window.getComputedStyle(gridContainer).width.replace("px", "");
    let squareSize = Number(gridWidth) / semiTotalSquares;
    let totalAmountOfSquares = semiTotalSquares * semiTotalSquares;

    gridContainer.innerHTML = "";
    for (i = 0; i < totalAmountOfSquares; i++) {
        let gridElement = document.createElement("div");
        gridElement.addEventListener("mouseenter", activateHoverEffect);
        gridElement.style.borderColor = "rgb(185, 180, 180)";
        gridElement.style.borderStyle = "solid";
        gridElement.style.borderWidth = "0.5px";
        gridElement.style.width = `${squareSize}px`;
        gridElement.style.height = `${squareSize}px`;
        gridElement.style.boxSizing = "border-box";
        gridContainer.appendChild(gridElement);
        console.log(window.getComputedStyle(gridElement).backgroundColor);
    }
}

let semiTotalSquares = 16;
createGrid(semiTotalSquares);

function promptGridSize() {
    let gridSize = prompt("Ingrese el tamaño de la cuadrícula (máximo de 100)");
    while (gridSize === "" || Number.isNaN(Number(gridSize)) || !Number.isNaN(Number(gridSize)) && gridSize > 100) {
        if (!Number.isNaN(Number(gridSize))) {
            gridSize = prompt("Ingrese un tamaño de cuadrícula máximo de 100");
        }
        else {
            gridSize = prompt("Ingrese un tamaño de cuadrícula válido, por ejemplo: 16 (máximo de 100)");
        }
    }
    createGrid(gridSize);
}