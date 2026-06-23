const display = document.querySelector('.display');
const belowDisplay = document.querySelector('.belowDisplay');

console.log(belowDisplay);

operations_list = ["Deg", "Rad", "x!", "(", ")", "%", "CE", "Inv",
    "sin", "ln", "1", "2", "3", "/", "π", "cos", "log", "4", "5", 
    "6", "*", "e", "tan", "√", "7", "8", "9", "-", "Ans", "EXP", 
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

        let answer = 0;
        // let operationOccurrence = 0;
        let operationArrIndex = 0;
        const operationIndices = [];

        if (operation.textContent == "="){
            display.textContent = display.textContent.slice(0,-1);
            const arr = display.textContent.split("");
            for (k = 0; k<arr.length; k++){
                if ((arr[k]== "+") || (arr[k]== "-") || (arr[k]== "*") || (arr[k]== "/")){
                    // operationOccurrence++;
                    operationIndices[operationArrIndex] = k;
                    operationArrIndex++;
                }
            }

            // console.log(operationOccurrence);
            console.log("this is the split array: " + arr);

            //making the strings surrounding the operation into numbers
            const finalStatement = [];
            operationIndexCounter = 0;
            temp = -1;

            for (a = 0; a < arr.length; a++){
                temp++;
                if (arr[a] == "+"){
                    if (operationIndexCounter == 0){
                        operationIndexCounter++;
                        finalStatement[temp] = Number(display.textContent.slice(0,a));
                        temp+=1;
                        finalStatement[temp] = Number(display.textContent.slice(a+1,operationIndices[operationIndexCounter]));
                        // operationIndexCounter++;
                    }
                    else if (operationIndexCounter = operationIndices.length -1){
                        finalStatement[temp] = Number(display.textContent.slice(a+1));
                    }
                    else{
                        finalStatement[temp] = Number(display.textContent.slice(a+1,operationIndices[operationIndexCounter]));
                        temp+=1;
                        operationIndexCounter++;
                    }
                    
                }
                else if (arr[a] == "-"){
                    if (operationIndexCounter == 0){
                        operationIndexCounter++;
                        finalStatement[temp] = Number(display.textContent.slice(0,a));
                        temp+=1;
                        finalStatement[temp] = Number(display.textContent.slice(a+1,operationIndices[operationIndexCounter]));
                        // operationIndexCounter++;
                    }
                    else if (operationIndexCounter = operationIndices.length -1){
                        finalStatement[temp] = Number(display.textContent.slice(a+1));
                    }
                    else{
                        finalStatement[temp] = Number(display.textContent.slice(a+1,operationIndices[operationIndexCounter]));
                        temp+=1;
                        operationIndexCounter++;
                    }
                }
                else if (arr[a] == "*"){
                    if (operationIndexCounter == 0){
                        operationIndexCounter++;
                        finalStatement[temp] = Number(display.textContent.slice(0,a));
                        console.log("this is finalStatement[temp]" + finalStatement[temp]);
                        temp+=1;
                        finalStatement[temp] = Number(display.textContent.slice(a+1,operationIndices[operationIndexCounter]));
                        console.log(finalStatement[temp]);
                        // operationIndexCounter++;
                    }
                    else if (operationIndexCounter = operationIndices.length -1){
                        finalStatement[temp] = Number(display.textContent.slice(a+1));
                        console.log("this is finalStatement[temp]" + finalStatement[temp]);
                    }
                    else{
                        finalStatement[temp] = Number(display.textContent.slice(a+1,operationIndices[operationIndexCounter]));
                        console.log("this is finalStatement[temp]" + finalStatement[temp]);
                        temp+=1;
                        operationIndexCounter++;
                    }
                }
                else if (arr[a] == "/"){
                    if (operationIndexCounter == 0){
                        operationIndexCounter++;
                        finalStatement[temp] = Number(display.textContent.slice(0,a));
                        temp+=1;
                        finalStatement[temp] = Number(display.textContent.slice(a+1,operationIndices[operationIndexCounter]));
                        // operationIndexCounter++;
                    }
                    else if (operationIndexCounter = operationIndices.length -1){
                        finalStatement[temp] = Number(display.textContent.slice(a+1));
                    }
                    else{
                        finalStatement[temp] = Number(display.textContent.slice(a+1,operationIndices[operationIndexCounter]));
                        temp+=1;
                        operationIndexCounter++;
                    }
                }
                else {
                    temp--;
                }
            }

            console.log(finalStatement.length);
            console.log(finalStatement);

            temp1 = 0

            //completing the operations prompted by the user
            for (j = 0; j < arr.length; j++){
                if (arr[j] == "+"){
                    if(temp1 == 0){
                        answer += finalStatement[temp1];
                        temp1++;
                        answer += finalStatement[temp1];
                    }
                    else{
                        answer+= finalStatement[temp1];
                    }
                    temp1++;
                    // console.log(answer);
                }
                else if (arr[j] == "-"){
                    if(temp1 == 0){
                        answer += finalStatement[temp1];
                        temp1++;
                        answer -= finalStatement[temp1];
                    }
                    else{
                        answer-= finalStatement[temp1];
                    }
                    temp1++;
                    // answer += Number(display.textContent.slice(0,j)) - Number(display.textContent.slice(j,operationIndices[j+1]));

                    // console.log(answer);
                }
                else if (arr[j] == "*"){
                    if(temp1 == 0){
                        answer += finalStatement[temp1];
                        temp1++;
                        answer *= finalStatement[temp1];
                    }
                    else{
                        answer*= finalStatement[temp1];
                    }
                    temp1++;
                    // answer += Number(display.textContent.slice(0,j)) * Number(display.textContent.slice(j,operationIndices[j+1]));
                    // console.log(answer);
                }
                else if (arr[j] == "/"){
                    if(temp1 == 0){
                        answer = finalStatement[temp1];
                        temp1++;
                        answer /= finalStatement[temp1];
                    }
                    else{
                        answer/= finalStatement[temp1];
                    }
                    temp1++;
                    // answer += Number(display.textContent.slice(0,j)) / Number(display.textContent.slice(j,operationIndices[j+1]));
                    // console.log(answer);
                }
                else {
                    answer+=0;
                }
                
            }
            // display.textContent = "";
            display.textContent = answer;
        }
        
    });

}


