// script.js

const menuIcon = document.getElementById("menuIcon");
const mobileMenu = document.getElementById("mobileMenu");

menuIcon.addEventListener("click", () => {

  if(mobileMenu.style.display === "flex"){
    mobileMenu.style.display = "none";
  }

  else{
    mobileMenu.style.display = "flex";
  }

});