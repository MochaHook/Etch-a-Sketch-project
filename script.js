const container = document.querySelector(".container");
let resetButton = document.createElement("button");
resetButton.textContent = "Reset Etch-a-Sketch";
//add reset button logic
resetButton.addEventListener("click", () => {
    let squareList = document.querySelectorAll(".square");
    // console.log(squareList);
})
container.before(resetButton);

drawGrid();
//add a button that prompts for a new number and resets the page
//  get all the square elements
//  queryselectorall ???? 
//  get length then loop length-1???

function drawGrid() {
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