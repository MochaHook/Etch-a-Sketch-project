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
        square.textContent = i;
        rowContainer.appendChild(square);
    }
    container.appendChild(rowContainer);
}


//create 16 by 16 grid of divs
//____________________________
//for 0 to input num, create a row container
//for each row container, 0 to input num, draw a new row