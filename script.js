//declaration of variables
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const btn4 = document.getElementById("btn4");
const btn5 = document.getElementById("btn5");
const btn6 = document.getElementById("btn6");   
const btn7 = document.getElementById("btn7");
const btn8 = document.getElementById("btn8");
const btn9 = document.getElementById("btn9");
const btn0 = document.getElementById("btn0");
const btnPlus = document.getElementById("btnPlus");
const btnMinus = document.getElementById("btnMinus");
const btnMultiply = document.getElementById("btnMultiply");
const btnDivide = document.getElementById("btnDivide");
const btnEqual = document.getElementById("btnEqual");  
const btnClear = document.getElementById("btnClear");   
const btnDecimal = document.getElementById("btnDecimal");
const display = document.getElementById("display");
let value = "";


//affichage des chiffres 
btn1.addEventListener("click", function() {
    value += "1";
    display.textContent = value;
});
btn2.addEventListener("click", function() {
    value += "2";
    display.textContent = value;
});
btn3.addEventListener("click", function() {
    value += "3";
    display.textContent = value;
}); 
btn4.addEventListener("click", function() {
    value += "4";
    display.textContent = value;
});
btn5.addEventListener("click", function() {
    value += "5";
    display.textContent = value;
});
btn6.addEventListener("click", function() {
    value += "6";
    display.textContent = value;
});
btn7.addEventListener("click", function() {
    value += "7";
    display.textContent = value;
});
btn8.addEventListener("click", function() {
    value += "8";
    display.textContent = value;
}); 
btn9.addEventListener("click", function() {
    value += "9";
    display.textContent = value;
});
btn0.addEventListener("click", function() {
    value += "0";
    display.textContent = value;
});


//affichage des opérateurs
btnPlus.addEventListener("click", function() {
    value += "+";
    display.textContent = value;
}); 
btnMinus.addEventListener("click", function() {
    value += "-";
    display.textContent = value;
});
btnMultiply.addEventListener("click", function() {
    value += "*";
    display.textContent = value;
}); 
btnDivide.addEventListener("click", function() {
    value += "/";
    display.textContent = value;
});
btnEqual.addEventListener("click", function() {
    display.textContent = eval(value);
    value = "";
});

//fonctionnalité des boutons Clear et Decimal 
btnClear.addEventListener("click", function() {
    value = "";
    display.textContent = "0";
});     
btnDecimal.addEventListener("click", function() {
    value += ".";
    display.textContent = value;
});     