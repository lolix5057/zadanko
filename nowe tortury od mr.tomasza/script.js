let przycisk1 = document.getElementById("G")
let przycisk2 = document.getElementById("Blue")
let przycisk3 = document.getElementById("R")
let przycisk4 = document.getElementById("B")
let przycisk5 = document.getElementById("W")
let tlo = document.getElementById("prawy")

przycisk1.addEventListener("click",Gray)
przycisk2.addEventListener("click",Blue)
przycisk3.addEventListener("click",Red)
przycisk4.addEventListener("click",Black)
przycisk5.addEventListener("click",White)

function Gray () {
  tlo.style.backgroundColor = "Gray";
}

function Blue () {
  tlo.style.backgroundColor = "Blue";
}

function Red () {
  tlo.style.backgroundColor = "Red";
}

function Black () {
  tlo.style.backgroundColor = "Black";
}

function White () {
  tlo.style.backgroundColor = "White";
}
