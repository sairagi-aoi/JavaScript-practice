
const userinput=document.querySelector('#item');
const mihon=document.querySelector('#preview');

function showPreview(){
    mihon.textContent=(userinput.value);
}

showPreview();

userinput.addEventListener('input',showPreview)


console.log(userinput);
console.log(userinput.value);



