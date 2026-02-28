

// Function for NameCheck

const nameCheck = () =>{
  nameNavigation.style.display = 'block'
  const nameInput = document.getElementById('nameInput').value
  const nameLength = document.getElementById('nameLength') 
  const nameSpace = document.getElementById('nameSpace') 
  const nameNumber = document.getElementById('nameNumber') 

const nameLengthCheck = /.{5}/
if(nameLengthCheck.test(nameInput)){
  nameLength.style.color = 'green'
}else{
  nameLength.style.color = 'gray'
}

const nameSpaceCheck = /(?=.*[\s])/
if(nameSpaceCheck.test(nameInput)){
  nameSpace.style.color = 'green'
}else{
  nameSpace.style.color = 'gray'
}

const nameNumberCheck = /(?=.*[\d])/
if(nameNumberCheck.test(nameInput)){
  nameNumber.style.color = 'red'
}else{
  nameNumber.style.color = 'gray'
}
} 

// Function for Phone Number
const phoneCheck = () =>{
  phoneNavigation.style.display = 'block'
  const phoneInput = document.getElementById('phoneInput').value
  const phoneLength = document.getElementById('phoneLength')
  const phoneCode = document.getElementById('phoneCode')
  const phoneLetter = document.getElementById('phoneLetter')

  const phoneLengthCheck = /.{11}/
  if(phoneLengthCheck.test(phoneInput)){
    phoneLength.style.color = 'green'
  }else{
    phoneLength.style.color = 'gray'
  }


  const phoneCodeCheck = /(?=.*^[+])/
  if(phoneCodeCheck.test(phoneInput)){
    phoneCode.style.color = 'green'
  }else{
    phoneCode.style.color = 'gray'
  }

  const phoneLetterCheck = /(?=.*[A-Za-z])/
  if(phoneLetterCheck.test(phoneInput)){
    phoneLetter.style.color = 'red'
  }else{
    phoneLetter.style.color = 'gray'
  }
}


// Function for Email Address
const emailCheck = () => {
  emailNavigation.style.display = 'block'
  const emailInput = document.getElementById('emailInput').value

  const emailCharacterCheck = /(?=.*[@])/
  if(emailCharacterCheck.test(emailInput)){
    emailCharacter.style.color = 'green'
  }else{
    emailCharacter.style.color = 'gray'
  }

  const emailDotCheck = /(?=.*[.])/
  if(emailDotCheck.test(emailInput)){
    emailDot.style.color = 'green'
  }else{
    emailDot.style.color = 'gray'
  }

}


// Function for passwordCheck
function passwordCheck() {
  validation.style.display = 'block'
  const passwordInput = document.getElementById('passwordInput').value
  const upperCase = document.getElementById('upperCase')
  const lowerCase = document.getElementById('lowerCase')
  const length = document.getElementById('length')
  const number = document.getElementById('number')
  const character = document.getElementById('character')


  // For password upperCase
  const upperCaseCheck = /(?=.*[A-Z])/
  if (upperCaseCheck.test(passwordInput)) {
    upperCase.style.color = 'green'
  } else {
    upperCase.style.color = 'gray'
  }


  // For password lowerCase
  const lowerCaseCheck = /(?=.*[a-z])/
  if (lowerCaseCheck.test(passwordInput)) {
    lowerCase.style.color = 'green'
  } else {
    lowerCase.style.color = 'gray'
  }


  // For password length
  const lengthCheck = /.{8}/
  if (lengthCheck.test(passwordInput)) {
    length.style.color = 'green'
  } else {
    length.style.color = 'gray'
  }

  // For password number
  const numberCheck = /(?=.*[\d])/
  if (numberCheck.test(passwordInput)) {
    number.style.color = 'green'
  } else {
    number.style.color = 'gray'
  }

  // For password Character
  const CharacterCheck = /(?=.*[@=+.-_])/
  if(CharacterCheck.test(passwordInput)){
    character.style.color ='green'
  }else{
    character.style.color = 'gray'
  }
}

