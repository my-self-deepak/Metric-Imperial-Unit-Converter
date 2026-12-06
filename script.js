const inputEl = document.getElementById("input-el")
const covertBtn = document.getElementById("convert-btn")
const clearBtn = document.getElementById("clear-btn")
const lengthResult = document.getElementById("length-result")
const volumeResult = document.getElementById("volume-result")
const massResult = document.getElementById("mass-result")

covertBtn.addEventListener("click", function() {

    if (inputEl.value.trim() === "") {
        alert("Please enter a number");
        return;
    }

    let inputValue = Number(inputEl.value)
    lengthCal(inputValue)
    volumeCal(inputValue)
    massCal(inputValue)
})

clearBtn.addEventListener("dblclick", function(){
    lengthResult.innerHTML = ""
    volumeResult.innerHTML = ""
    massResult.innerHTML = ""
})


function lengthCal(value) {
    lengthResult.innerHTML = `<p>${value} meters = ${(value * 3.281).toFixed(3)} feet | ${value} feet = ${(value / 3.281).toFixed(3)} meters  </p>`
 }

function volumeCal(value) {
    volumeResult.innerHTML = `<p>${value} liters = ${(value * 0.264).toFixed(3)} gallons | ${value} gallons = ${(value / 0.264).toFixed(3)} liters  </p>`
 }

function massCal(value) {
    massResult.innerHTML = `<p>${value} kilo = ${(value * 2.204).toFixed(3)} pounds | ${value} pounds = ${(value / 2.204).toFixed(3)} kilo  </p>`
 }

