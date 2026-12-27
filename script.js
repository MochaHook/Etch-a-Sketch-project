let inputNumber = +prompt("Input a number from 1 to 100");
while (inputNumber > 100 || inputNumber < 1) {
    inputNumber = +prompt("Invalid, input a number from 1 to 100");
}
console.log(inputNumber);

const container = document.querySelector(".container");

for (n = 0; n < inputNumber; n++) {
    const rowContainer = document.createElement("div");
    rowContainer.classList = "row-container";
    for (i = 0; i < inputNumber; i++) {
        const square = document.createElement("div");
        square.classList = "square";
        square.addEventListener("mouseenter", () => {
            square.classList.toggle("fill");
        })        
        rowContainer.appendChild(square);
    }
    container.appendChild(rowContainer);
}


//to do
//make total space taken up by squares equal, no matter how many squares exist on screen
//maybe flex basis will be needed?
//add a button that prompts for a new number and resets the page