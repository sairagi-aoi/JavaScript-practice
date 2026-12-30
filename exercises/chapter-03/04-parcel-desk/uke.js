const userinput =document.querySelector('#parcelCode');
const madoguti=document.querySelector('#desk');

function showPreview (){
   madoguti.textContent=("総合窓口");
   if(userinput.value ===('BOOK')){
    madoguti.textContent=("図書窓口");}
    else if(userinput.value ===("ART"))
        madoguti.textContent=("作品窓口");
    }


 



showPreview();

userinput.addEventListener('input',showPreview)




