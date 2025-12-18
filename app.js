


const btn = document.getElementById("genPass");
const newPass = document.getElementById("newPass");
const slider = document.getElementById("range");
const rangeVal = document.getElementById("rangeValue");
const upperCase = document.getElementById("capLet");
const lowerCase = document.getElementById("samLet");
const numbers = document.getElementById("number");
const symbols = document.getElementById("symbol");
const copy = document.getElementById("copyBtn");


rangeVal.innerText = slider.value;

slider.addEventListener('input', (e) => {
    rangeVal.innerText = e.target.value;
})
btn.addEventListener('click', () => {
    let capitalLetter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let smallLetter = 'abcdefghijklmnopqrstuvwxyz';
    let number = '0123456789'
    let symbolStr = '!@#$%^&*()+'
    let finalStr = ''
    if(upperCase.checked){
        finalStr += capitalLetter;
    } 

    if(lowerCase.checked){
        finalStr += smallLetter;
    } 

    if(numbers.checked){
        finalStr += number;
    } 

    if(symbols.checked){
        finalStr += symbolStr;
    } 
if(finalStr === ''){
    alert("Please select atleast one Field");
}

    let latestPass = ''

        console.log(finalStr)
    

    for(let i=0; i<slider.value; i++){
        let randNum = Math.floor(Math.random()* finalStr.length);
        // latestPass += finalStr[randNum];
        latestPass += finalStr.charAt(randNum);
    }


    newPass.innerText = `${latestPass}`
 })

 copy.addEventListener('click' , () => {
    window.navigator.clipboard.writeText(newPass.innerText);
 })