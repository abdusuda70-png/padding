// the menu part

const nav = document.querySelector("#nav");
const manu = document.querySelector("#menu");

manu.addEventListener("click", function(){
  if (getComputedStyle(nav).display === 'none'){
    nav.style.display = "flex"
  }else {
    nav.style.display = "none"
  }
}); 

// the active part 

 

 

// the reserve popup 

const reserve = document.querySelector(".reserve")
const show = document.querySelector(".overlay")
const rive = document.querySelector('#reserve-btn')
const remove = document.querySelector('.remove')

function open (){
  if (getComputedStyle(show).display === 'none'){
    show.style.display = 'flex'
  }else{
    show.style.display = 'none'
  }
}

reserve.addEventListener('click', open)
rive.addEventListener('click', open)

remove.addEventListener('click', function(){
  show.style.display = 'none'
})
