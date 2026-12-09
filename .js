 
const list = document.querySelector('.gagarin')
const BtnPrev= document.querySelector('#listat')
const BtnNext= document.querySelector('#listat2')
const allCard = document.querySelectorAll('.gali')
const gallery = document.querySelector('.gallery')
const title = document.querySelector('#bende')
const desc = document.querySelector('#opa')
const musika = document.querySelector('#tobyfox')
const knopka = document.querySelector('#minus-toby')
const shedevr = document.querySelector('.viewport')
const lubuemsya = document.querySelector('#lubuemsya')
const kartina = document.querySelector('#lubuemsya-img')
musika.volume = 0.3;
lubuemsya.style.display = 'none';
    let count = 0;
    function move(){
 const currentImg = allCard[count].querySelector('img');
 title.textContent = currentImg.dataset.title ||'';
 desc.textContent = currentImg.dataset.desc||'';
 gallery.style.width= (currentImg.offsetWidth * 1.25) + 'px';
 gallery.style.height = (currentImg.offsetHeight * 1.70) + 'px';
 list.style.transform = `translateX(${-count *100}%)`
    }
    BtnPrev.addEventListener('click', function(){
        count=count - 1;
        if (count < 0){
             count = allCard.length - 1;   } 
move();
})
    BtnNext.addEventListener('click', function(){
        count=count + 1;
        if ( count >= allCard.length){
     count = 0;
}

move();
}
 
)
knopka.addEventListener('click', function(){
     if (musika.paused) {
       
        musika.play();
        knopka.textContent = '♪';
    } else {
        musika.pause();
        knopka.textContent = '♫';
    }
});
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
       BtnPrev.click();
    }
    if (event.key === 'ArrowRight') {
        BtnNext.click();
    }
    if (event.key === 'Escape') {
        lubuemsya.style.display = 'none';
    }
   
});
shedevr.addEventListener('click', function(){
    const currentImg = allCard[count].querySelector('img');
    kartina.src = currentImg.src;
    lubuemsya.style.display = 'flex';
});
lubuemsya.addEventListener('click', function(){
    lubuemsya.style.display = 'none';
});
window.addEventListener('load',move);