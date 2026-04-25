//Seleçao de elemento
const generatePassWordButton = document.querySelector("#generate-password")
const generatePasswordElement = document.querySelector("#generated-password")

//novas funcionalidades
const openCloseGeneratorButton = document.querySelector("#open-generate-password")
const generatePasswordContainer = document.querySelector("#generate-options")
const lenghtInput = document.querySelector("#lenght")
const lettersInput = document.querySelector("#letters")
const numbersInput = document.querySelector("#numbers")
const symbolsInput = document.querySelector("#symbols")
const copyPasswordButton = document.querySelector("#copy-password")

//letras, numeros e simbolos
//asci-value
const getLetterLowerCase = () => {
    return(String.fromCharCode(Math.floor(Math.random() * 26) + 97)); //floor arrendonda o valor e * 26 (nuemro de letras do alfabeto)
    //String.fromCharCode é uma função do JavaScript que transforma códigos numéricos (Unicode) em caracteres (letras, símbolos, etc.).
    //Em outras palavras: você passa um número → ele retorna a letra correspondente.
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

    const passwordLength = +lenghtInput.value; // + converte string e m int

    const generators = []

    if(lettersInput.checked){
        generators.push(getLetterLowerCase, getLetterUpperCase)
    }

    
    if(numbersInput.checked){
        generators.push(getNumber) //push serve para adicionar (salvar) um valor dentro de um array.
    }

    
    if(symbolsInput.checked){
        generators.push(getSymbol)
    }

    
   if(generators.length === 0){
    return;
   }

   console.log(generators.length)

    for(let i=0; i< passwordLength; i = i + generators.length){ //numero de funçao no generator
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
    
});

openCloseGeneratorButton.addEventListener("click", () =>{
    generatePasswordContainer.classList.toggle("hide") 

    /* O que o toggle faz:
    Ele alterna a classe:
    Se já tem "hide" → ele remove
    Se não tem "hide" → ele adiciona */
});

copyPasswordButton.addEventListener("click", (e) =>{
    e.preventDefault()
    const password = generatePasswordElement.querySelector("h4").innerText;
    navigator.clipboard.writeText(password).then(() => { //clip board nome certo para copiar
        copyPasswordButton.innerText = "senha copiada com sucesso";

        setTimeout(() => {
             copyPasswordButton.innerText = "Copiar";

        }, 1000);

    })
});