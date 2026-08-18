const letters = 
["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
const uppercase = 
["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]
const numbers = 
["0", "1", "2", "3", "4", "5", "6", "7","8","9"]
const symbols =
["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"]

const passwordDisplayEl = document.getElementById("password-display-el")
const passwordCopyBtnEl = document.getElementById("password-copy-btn")
const passwordCopyIconEl = document.getElementById("password-copy-el")
const passwordCopiedIconEl = document.getElementById("password-copied-el")

const passwordLengthEl = document.getElementById("password-length-el")
const passwordLengthValEl = document.getElementById("password-length-value")

const passwordOptionsEls = document.querySelectorAll(".password-option__checkbox")
const includeUppercaseEl = document.getElementById("include-uppercase")
const includeNumbersEl = document.getElementById("include-numbers")
const includeSymbolsEl = document.getElementById("include-symbols")
const passwordGenerateBtn = document.getElementById("generate-btn-el")

let copiedIconTimer
let state = {
  password: "",
  passwordLen: Number(passwordLengthEl.value),
  isGenerated: false,
  isCopied: false
}

function getAvailableCharacters() {
  let available = [...letters]

  if(includeUppercaseEl.checked)
    available.push(...uppercase)

  if(includeNumbersEl.checked)
    available.push(...numbers)

  if(includeSymbolsEl.checked)
    available.push(...symbols)

  return available
}

function getRandomIndex (charLength) {
  return Math.floor(Math.random() * charLength)
}

function updateOptions() {
  if(state.isGenerated) {
    generatePassword()
  }
}

function updateRange() {
  const min = Number(passwordLengthEl.min);
  const max = Number(passwordLengthEl.max);
  const value = Number(passwordLengthEl.value);

  const percentage = ((value - min) / (max - min)) * 100;

  state.passwordLen = value;
  passwordLengthValEl.textContent = value;

  passwordLengthEl.style.setProperty(
    "--range-progress",
    `${percentage}%`
  );

  if(state.isGenerated) {
    generatePassword()
  }
}

function generatePassword() {
  let availableCharacters = getAvailableCharacters()
  let charLen = availableCharacters.length
  state.password = ""

  for (let i = 0; i < state.passwordLen; i++) {
    let randomIdx = getRandomIndex(charLen)
    state.password += availableCharacters[randomIdx]
  }

  state.isGenerated = true
  state.isCopied = false
  
  passwordDisplayEl.value = state.password
  toggleCopyIcon()
}

function hideCopiedIcon() {
  passwordCopiedIconEl.style.display = 'none'
  passwordCopyIconEl.style.display = 'block'
}

function toggleCopyIcon() {
  clearTimeout(copiedIconTimer)

  if(state.isGenerated && !state.isCopied) {
    hideCopiedIcon()
    return
  }

  if(state.isGenerated && state.isCopied) {
    passwordCopyIconEl.style.display = 'none'
    passwordCopiedIconEl.style.display = 'block'

    copiedIconTimer = setTimeout(hideCopiedIcon, 2000)
  }
}

async function copyPassword() {
  try {
    await navigator.clipboard.writeText(state.password)
    return true
  }
  catch (err) {
    console.log('Failed to copy text ', err)
  }
  return false
}

passwordLengthEl.addEventListener("input", updateRange);

passwordOptionsEls.forEach(option => {
  option.addEventListener("change", updateOptions)
})

passwordGenerateBtn.addEventListener("click", ()=> {
  generatePassword()
})

passwordCopyBtnEl.addEventListener('click', async ()=> {
  let isSuccessful = await copyPassword()
  if(isSuccessful) {
    state.isCopied = true
    toggleCopyIcon()
  }
})

updateRange();