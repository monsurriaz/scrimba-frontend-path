const letters = 
["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
const numbers = 
["0", "1", "2", "3", "4", "5", "6", "7","8","9"]
const symbols =
["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"]

const passwordGenerateBtn = document.getElementById("generate-btn")
const passwordLengthEl = document.getElementById("password-length")
const passwordLengthValEl = document.getElementById("password-length-value")
const includeNumbersEl = document.getElementById("include-numbers")
const includeSymbolsEl = document.getElementById("include-symbols")
const passwordOptionsEls = document.querySelectorAll(".password-option__checkbox")
const passwordDisplayEl = document.getElementById("password-display-el")
const passwordCopyBtnEl = document.getElementById("password-copy-btn")
const passwordCopyEl = document.getElementById("password-copy-el")
const passwordCopiedEl = document.getElementById("password-copied-el")
const passwordCopyStateEl = document.getElementById("password-copy__success")

let state = {
  password: "",
  passwordLen: Number(passwordLengthEl.value),
  isNumbers: includeNumbersEl.checked,
  isSymbols: includeSymbolsEl.checked,
  isGenerated: passwordDisplayEl.value !== "",
  isCopied: false
}

function getAvailableCharacters() {
  let available = [...letters]

  if(includeNumbersEl.checked)
    available.push(...numbers)

  if(includeSymbolsEl.checked)
    available.push(...symbols)

  return available
}

function getRandomIndex (x) {
  return Math.floor(Math.random() * x)
}

function isChecked(inputEl) {
  return inputEl.checked
}

function updateOptions() {
  state.isNumbers = isChecked(includeNumbersEl)
  state.isSymbols = isChecked(includeSymbolsEl)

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

  passwordDisplayEl.value = state.password
  state.isGenerated = true
  state.isCopied = false
  toggleCopyIcon()
  toggleCopyState()
}

function toggleCopyIcon() {
  if(state.isGenerated && !state.isCopied) {
    passwordCopiedEl.style.display = 'none'
    passwordCopyEl.style.display = 'block'
    return
  }

  if(state.isGenerated && state.isCopied) {
    passwordCopiedEl.style.display = 'block'
    passwordCopyEl.style.display = 'none'
  }
}

function toggleCopyState() {
  if(state.isCopied && state.isGenerated) {
    passwordCopyStateEl.classList.add("show-success")
  }
  else {
    passwordCopyStateEl.classList.remove("show-success")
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
    toggleCopyState()
  }
})

updateRange();