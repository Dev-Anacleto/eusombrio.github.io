var menu = document.querySelector('.menu')
var nav = document.querySelector('.nav')

function ChamarMenu(){
  if (nav.classList.contains('ativo')) {
    nav.classList.remove('ativo')
    menu.src='menu.png'

  }
  else{
    menu.src='X.png'
  nav.classList.add('ativo')
  }
}
menu.addEventListener("click",ChamarMenu )
