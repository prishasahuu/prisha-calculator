const display = document.querySelector('.display');
const belowDisplay = document.querySelector('.belowDisplay');

console.log(belowDisplay);

operations_list = ["Deg", "Rad", "x!", "(", ")", "%", "CE", "Inv",
    "sin", "ln", "1", "2", "3", "/", "π", "cos", "log", "4", "5", 
    "6", "x", "e", "tan", "√", "7", "8", "9", "-", "Ans", "EXP", 
    "\(x^{y}\)", "0", ".", "=", "+"];

for (i = 0; i<operations_list.length; i++){
    const operation = document.createElement("button");
    operation.textContent = operations_list[i];
    operation.style.fontFamily = '"Bitcount Prop Single", sans-serif';
    operation.classList.add("operations");
    belowDisplay.appendChild(operation);

    operation.addEventListener('click', function() {

        if (operation.textContent == "CE"){
            display.textContent = "";
            return;
        }

        display.textContent += operation.textContent;
        display.style.fontSize = "40px";
        display.style.fontFamily = '"Bitcount Prop Single", sans-serif';

        let answer = "";

        if (operation.textContent == "="){
            display.textContent = display.textContent.slice(0,-1);
            const arr = display.textContent.split("");

            for (j = 0; j < arr.length; j++){
                if (arr[j] == "+"){
                    answer += Number(arr[j-1]) + Number(arr[j+1]);
                    console.log(answer);
                }
                else if (arr[j] == "-"){
                    answer += Number(arr[j-1]) - Number(arr[j+1]);
                }
                else if (arr[j] == "x"){
                    answer += Number(arr[j-1]) * Number(arr[j+1]);
                }
                else if (arr[j] == "/"){
                    answer += Number(arr[j-1]) / Number(arr[j+1]);
                }
                else {
                    answer+="";
                }
                
            }
            // display.textContent = "";
            display.textContent = answer;
        }


        

        

        
    });

}


