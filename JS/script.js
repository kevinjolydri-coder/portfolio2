const main = document.querySelector("main");
const listeli = document.querySelectorAll ("main li")
const listeImages = document.querySelectorAll ('img'); 
const image1 = listeImages[0];
main.addEventListener('click', function(){
    for(let i=0 ; i<listeli.length; i++) {
    listeli[i].style.backgroundColor = 'green';
    }

})

