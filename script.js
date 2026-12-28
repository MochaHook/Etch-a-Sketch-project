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
                //change to toggle to add to make permanent
                //add a random function
            })        
            rowContainer.appendChild(square);
        }
        container.appendChild(rowContainer);
    }
    function createResetButton() {
        //get input number again somehow
        let resetButton = document.createElement("button");
        resetButton.textContent = "Reset Etch-a-Sketch";
        resetButton.addEventListener("click", () => {
            let totalSquares = inputNumber ** 2;
            for (i = totalSquares; i > 0; i--){
                let square = document.querySelector(".square");
                //on third button press, this returns null
                square.remove();
                console.log(square.remove());
            }
            for (i = inputNumber; i > 0; i--) {
                let row = document.querySelector(".row-container");
                row.remove();
            }
            inputNumber = getSquareSize();
            drawGrid(inputNumber);
        })
        if (document.querySelector("button") === null) {
            container.before(resetButton);
            // console.log(document.querySelector("button"));
        }
    }
    
    createResetButton();
}
