//Seleçao de elemento
const generatePassWordButton = document.querySelector("#generate-password")
const generatePasswordElement = document.querySelector("#generated-password")

//Funçoes

//letras, numeros e simbolos
//asci-value
const getLetterLowerCase = () => {
    return(String.fromCharCode(Math.floor(Math.random() * 26) + 97)); //floor arrendonda o valor e * 26 (nuemro de letras do alfabeto)
};


const getLetterUpperCase = () => {
    return(String.fromCharCode(Math.floor(Math.random() * 26) + 65)); //floor arrendonda o valor e * 26 (nuemro de letras do alfabeto)
};

const getNumber = () => {
    return Math.floor(Math.random() * 10).toString();
};

const getSymbol = () => {
    const symbols = "(){}[]=<>!@#$%¨&*_+-";
    return symbols[Math.floor(Math.random() * symbols.length)];
};


const generatedPassword = (getLetterLowerCase, getLetterUpperCase, getNumber, getSymbol) => {
    
    let password = ""

    const passwordLength = 10

    const generators = [
        getLetterLowerCase,
        getLetterUpperCase,
        getNumber,
        getSymbol
    ]

    for(let i=0; i< passwordLength; i = i + 4){ //numero de funçao no generator
        generators.forEach(() => {
            const randomValue = 
            generators[Math.floor(Math.random() * generators.length)]();
            password += randomValue;
        });
        
    }
    password = password.slice(0, passwordLength)
    console.log(password)

    generatePasswordElement.style.display = "block"
    generatePasswordElement.querySelector("h4").innerText = password
};  

//Eventos

generatePassWordButton.addEventListener("click", () => {
    
    generatedPassword(getLetterLowerCase, getLetterUpperCase, getNumber, getSymbol)
    

})