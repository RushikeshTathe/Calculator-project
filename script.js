const display = document.querySelector('.display');
const keypad = document.querySelector('.keypad');
const clearButton = document.querySelector('.clear');
const operators = ['+', '-', '*', '/'];


//============================
// Functions
//============================
  function calculate(value){
          const lastChar= display.value[display.value.length-1];
          if (operators.includes(lastChar)) {

           display.value = "Error";
           return;
    }
       try{
    display.value = eval(display.value);
}
catch{
    display.value = "Error";
}

    }

    //write Expressions
    function appendValue(value){
      const lastChar= display.value[display.value.length-1];
        const isOperator = operators.includes(value);
        if(isOperator && operators.includes(lastChar)){
            //dont allowed 
            display.value =display.value.slice(0,-1) + value;
          
        }
        else{
             //replace last operator with new operator  
            if(display.value === "0" || display.value ==="Error"){
                display.value = value;;
            }
            else{
            display.value += value;
        }}
    }

   // Handle backspace button
    function handleBackspace(){
        display.value = display.value.slice(0,-1);
        if(display.value === ""){
            display.value = "0";
        }
    }

//============================
// Event Listeners
//============================

//Clear display
clearButton.addEventListener('click', () => {
    display.value = "0";
});


keypad.addEventListener('click', (event) => {
    const button =event.target;
    if(button.tagName !== "BUTTON"){
        return;
    }
    const value=button.dataset.value;
    //clear
    if(value ==="="){
        //calculate
      calculate(value);
    }

    // Backspace 
    else if(value ==="backspace"){
       handleBackspace();
        
    }
    else{
        //append value to display
       appendValue(value);
        
    }
});