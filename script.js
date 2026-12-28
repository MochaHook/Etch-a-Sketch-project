const container = document.querySelector(".container");

drawGrid(getSquareSize());

function getSquareSize() {
    let inputNumber = +prompt("Input a number from 1 to 100");
    while (inputNumber > 100 || inputNumber < 1) {
        inputNumber = +prompt("Invalid, input a number from 1 to 100");
    }
    return inputNumber;
}

function drawGrid(inputNumber) {
    //create row, fill with squares, repeat
    for (n = 0; n < inputNumber; n++) {
        const rowContainer = document.createElement("div");
        rowContainer.classList.add("row-container");
        for (i = 0; i < inputNumber; i++) {
            const square = document.createElement("div");
            square.classList.add("square");
            square.addEventListener("mouseenter", () => {
                square.classList.toggle("fill");
            })        
            rowContainer.appendChild(square);
        }
        container.appendChild(rowContainer);
    }
    function createResetButton() {
        let resetButton = document.createElement("button");
        resetButton.textContent = "Reset Etch-a-Sketch";
        //
        resetButton.addEventListener("click", () => {
        let totalSquares = inputNumber ** 2;
        for (i = totalSquares; i > 0; i--){
            let square = document.querySelector(".square");
            square.remove();
        }
        for (i = inputNumber; i > 0; i--) {
            let row = document.querySelector(".row-container");
            row.remove();
        }
        })
        //
        container.before(resetButton);
    }
    
    createResetButton();
}
