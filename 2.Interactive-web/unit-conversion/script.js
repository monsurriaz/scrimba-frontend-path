/*
  1 meter = 3.281 feet
  1 liter = 0.264 gallon
  1 kilogram = 2.204 pound
*/

const conversionInputEl = document.getElementById("conversion-input-el")
const conversionBtn = document.getElementById("conversion-btn")
const meterFeetEl = document.getElementById("meter-feet-display-el")
const literGallonEl = document.getElementById("liter-gallon-display-el")
const kiloPoundEl = document.getElementById("kilo-pound-display-el")
const meterFeetUnit = 3.281
const ltrGallonUnit = 0.264
const kiloPoundUnit = 2.204
let isConverted = false

function converter() {
  let value = Number(conversionInputEl.value)

  let meterToFeet = (meterFeetUnit * value).toFixed(3)
  let feetToMeter = (value / meterFeetUnit).toFixed(3)

  let ltrToGal = (ltrGallonUnit * value).toFixed(3)
  let galToLtr = (value / ltrGallonUnit).toFixed(3)

  let kiloToPounds = (kiloPoundUnit * value).toFixed(3)
  let poundToKilo = (value / kiloPoundUnit).toFixed(3)

  meterFeetEl.textContent = `${value} meters = ${meterToFeet} feet | ${value} feet = ${feetToMeter} meters`
  literGallonEl.textContent = `${value} liters = ${ltrToGal} gallons | ${value} gallons = ${galToLtr} meters`
  kiloPoundEl.textContent = `${value} kilos = ${kiloToPounds} pounds | ${value} pounds = ${poundToKilo} kilos`
}

conversionBtn.addEventListener("click", ()=> {
  converter()
  isConverted = true
})

conversionInputEl.addEventListener("keydown", (event)=> {
  if(isConverted && event.key == "Enter") converter()
})

converter()
