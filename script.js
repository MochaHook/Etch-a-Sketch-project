
//add a button that prompts for a new number and resets the page
//total squares equals input number squared
//for i = input number while i is greater than 0
//remove square
//remove each rowContainer for input number is greater than 0
drawGrid();

function drawGrid() {
    const container = document.querySelector(".container");
    let resetButton = document.createElement("button");
    resetButton.textContent = "Reset Etch-a-Sketch";
    //add reset button logic
    resetButton.addEventListener("click", () => {
        let totalSquares = inputNumber ** 2;
        for (i = totalSquares; i > 0; i--){
            let square = document.querySelector(".square");
            square.remove();
        }
    })
    container.before(resetButton);


    let inputNumber = +prompt("Input a number from 1 to 100");
    while (inputNumber > 100 || inputNumber < 1) {
        inputNumber = +prompt("Invalid, input a number from 1 to 100");
    }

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
}

//to do
//make total space taken up by squares equal, no matter how many squares exist on screen
//done!