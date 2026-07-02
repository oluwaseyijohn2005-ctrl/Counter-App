const display = document.querySelector("#display")
const btnInc = document.querySelector("#btnInc")
const btnDec = document.querySelector("#btnDec")
const Reset = document.querySelector('#reset')

let counter = 0;
btnInc.addEventListener('click', function(){

counter++;
display.textContent = counter;

})

btnDec.addEventListener('click', function(){
if(counter > 0)
    counter--
 
display.textContent = counter
})
reset.addEventListener('click', function(){
counter = 0
display.textContent = counter
})
