/* HAMBURGER MENU */

const menuBtn = document.querySelector(".menu-btn");
const navigation = document.querySelector("nav");

menuBtn.addEventListener("click", toggleMenu);

function toggleMenu() {
    navigation.classList.toggle("hide");
}