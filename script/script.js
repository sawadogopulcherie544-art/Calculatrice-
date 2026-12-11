//Declaration des variables
const bt1 = document.getElementById("btn1");
const bt2 = document.getElementById("btn2");
const bt3 = document.getElementById("btn3");
const bt4 = document.getElementById("btn4");
const bt5 = document.getElementById("btn5");
const bt6 = document.getElementById("btn6");
const bt7 = document.getElementById("btn7");
const bt8 = document.getElementById("btn8");
const bt9 = document.getElementById("btn9");
const bt0 = document.getElementById("btn0");
const btPlus = document.getElementById("btnPlus");
const btMinus = document.getElementById("btnMinus");
const btMultiply = document.getElementById("btnMultiply");
const btDivide = document.getElementById("btnDivide");
const btEqual = document.getElementById("btnEqual");
const btClear = document.getElementById("btnClear");
const btDecimal = document.getElementById("btnDecimal");
const btDelete = document.getElementById("btnDelete");
const display = document.getElementById("display");
let value = "";

//Affichage des chiffres
bt1.addEventListener("click", function () {
    value += "1";
    display.textContent = value;
});
bt2.addEventListener("click", function () {
    value += "2";
    display.textContent = value;
});
bt3.addEventListener("click", function () {
    value += "3";
    display.textContent = value;
});
bt4.addEventListener("click", function () {
    value += "4";
    display.textContent = value;
});
bt5.addEventListener("click", function () {
    value += "5";
    display.textContent = value;
});
bt6.addEventListener("click", function () {
    value += "6";
    display.textContent = value;
});
bt7.addEventListener("click", function () {
    value += "7";
    display.textContent = value;
});
bt8.addEventListener("click", function () {
    value += "8";
    display.textContent = value;
});
bt9.addEventListener("click", function () {
    value += "9";
    display.textContent = value;
});
bt0.addEventListener("click", function () {
    value += "0";
    display.textContent = value;
});


//Affichage des operateurs de calcul
btPlus.addEventListener("click", function () {
    let dernierCaractere = value.slice(-3);
    if (dernierCaractere === " + " || dernierCaractere === " - " || dernierCaractere === " * " || dernierCaractere === " / ") {
    }
    else {
        value += " + ";
        display.textContent = value;
    }
});

btMinus.addEventListener("click", function () {
    let dernierCaractere = value.slice(-3);
    if (dernierCaractere === " + " || dernierCaractere === " - " || dernierCaractere === " * " || dernierCaractere === " / ") {
    }
    else {
        value += " - ";
        display.textContent = value;
    }
});
btMultiply.addEventListener("click", function () {
    let dernierCaractere = value.slice(-3);
    if (dernierCaractere === " + " || dernierCaractere === " - " || dernierCaractere === " * " || dernierCaractere === " / ") {
    }
    else {
        value += " * ";
        display.textContent = value;
    }
});
btDivide.addEventListener("click", function () {
    let dernierCaractere = value.slice(-3);
    if (dernierCaractere === " + " || dernierCaractere === " - " || dernierCaractere === " * " || dernierCaractere === " / ") {
    }
    else {
        value += " / ";
        display.textContent = value;
    }
});

// Affichage du bouton pour les decimaux
btDecimal.addEventListener("click", function () {
    //Pour empecher de mettre de deux decimaux '.' a la fois
    let position = Math.max(
        value.lastIndexOf(" + "),
        value.lastIndexOf(" - "),
        value.lastIndexOf(" * "),
        value.lastIndexOf(" / ")
    );

    let dernierNombre = value.slice(position + 1);

    if (dernierNombre.includes(".")) {
        //Rien faire
    }
    else {
        value += ".";
        display.textContent = value;
    }
});

//Affichage du bouton egal et clear
btEqual.addEventListener("click", function () {
    let dernierCaractere = value.slice(-3);

    if (value === "" || dernierCaractere === " + " || dernierCaractere === " - " || dernierCaractere === " * " || dernierCaractere === " / ") {
        return;
    }

    let position = value.lastIndexOf("/");
    let dernierNombre = value.slice(position + 1).trim();

    if (position !== -1 && Number(dernierNombre) === 0) {
        display.textContent = "Impossible";
    }
    else {
        display.textContent = eval(value);
    }

    value = "";
});
btClear.addEventListener("click", function () {
    value = ''
    display.textContent = 0;
});
btDelete.addEventListener("click", function () {
    value = value.slice(0, -1);
    display.textContent = value || "0";
});