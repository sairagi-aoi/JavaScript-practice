const siznow = document.querySelector('#size');
const genko =document.querySelector('#passage');
const nowlabel=document.querySelector('#sizeLabel');

console.log(siznow.value);



function nowslider() {
    nowlabel.textContent = siznow.value + ` px`;
    genko.style.fontSize = siznow.value +`px`;
    

}

nowslider();


