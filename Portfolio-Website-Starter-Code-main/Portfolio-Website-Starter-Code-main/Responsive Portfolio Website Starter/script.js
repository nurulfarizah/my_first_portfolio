let menuIcon = document.querySelector('#menu-icon')
let navbar = document.querySelector('.navbar')

menuIcon.onclick = () => {
    menuIconclassList.toggle('bx-x')
    navbar.classList.toggle('active')
}