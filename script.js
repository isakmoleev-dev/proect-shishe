 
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
const chitat = document.querySelector('.shisha')
const pikcha = document.querySelector('#kamish') 
const krest = document.querySelector('.mim')
const storalef = document.querySelector('.bimbimbim-left')
const storaprav = document.querySelector('.bimbimbim-right')  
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

    let animation = false;
    BtnPrev.addEventListener('click', function(){
           if (animation) return;
             animation = true;

        count=count - 1;
        if (count < 0){
             count = allCard.length - 1;   } 
           
shtoraMove();
setTimeout(move,200);
})
    BtnNext.addEventListener('click', function(){
        if(animation) return;
        animation=true;
        count=count + 1;
        if ( count >= allCard.length){
     count = 0;
}

shtoraMove();
setTimeout(move,200);
})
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
        chitat.style.display = 'none';
    }
   
});
shedevr.addEventListener('click', function(){
    const currentImg = allCard[count].querySelector('img');
    kartina.src = currentImg.src;
    lubuemsya.style.display = 'flex';
    chitat.style.display='none';
    kartina.style.display = 'block';


});
lubuemsya.addEventListener('click', function(event){
    if(event.target === lubuemsya || event.target === kartina ||event.target === krest){
        lubuemsya.style.display = 'none';
   kartina.style.display = 'none';
        chitat.style.display ='none';
    }});

pikcha.addEventListener('click', function(event){
        kartina.style.display = 'none';
        chitat.style.display ='block';
        lubuemsya.style.display='flex';
})
window.addEventListener('load', function(){
    move();
storalef.style.width='70vw'
storaprav.style.width='70vw'
    setTimeout(function(){
        storalef.src = 'штораПол-л.png';
         storaprav.src = 'штораПол-л.png';
           storaprav.style.width = '60vw'
          storalef.style.width = '60vw'
        
    },400);
    setTimeout(function(){
         storalef.src = 'штораОтк-р.png';
         storaprav.src = 'штораОтк-р.png';
      storaprav.style.width = '40vw'
          storalef.style.width = '40vw'
    },700)
});
function shtoraMove(){
        storalef.src = 'штораПол-л.png';
         storaprav.src = 'штораПол-л.png';
           storaprav.style.width = '60vw'
          storalef.style.width = '60vw';
    setTimeout(function(){
        storalef.src = 'штораЗак-р.png';
         storaprav.src = 'штораЗак-р.png';
           storaprav.style.width = '70vw'
          storalef.style.width = '70vw'
        
    },200);
    setTimeout(function(){
         storalef.src = 'штораПол-л.png';
         storaprav.src = 'штораПол-л.png';
           storaprav.style.width = '60vw'
          storalef.style.width = '60vw'
    },700);
     setTimeout(function(){
         storalef.src = 'штораОтк-р.png';
         storaprav.src = 'штораОтк-р.png';
      storaprav.style.width = '40vw'
          storalef.style.width = '40vw'

          animation=false
    },1000)
  
}
