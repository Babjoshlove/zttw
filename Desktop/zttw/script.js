const hamburger = getElementById("hamburger")
const navMenu = getElementById("nav-menu")

hamburger.addEventListner("click", function(){
    navMenu.classList.toggle("active")
});