const burgerMenu = document.getElementById("burgerMenu");
const menuZone = document.getElementById("menuZone");
const menuUl = menuZone.querySelector("ul");
const activeBurgerMenu = document.querySelector(".activeBurgerMenu");
const burgerMenuImg = burgerMenu.querySelector("img");
let active = false;
let BUREGER_MENU = "../images/burgerMenu/burgerMenu.png";
let BUREGER_MENU_WHITE = "../images/burgerMenu/burgerMenuWhite.png";
const page = window.location.pathname;
if (document.title == "Главная") {
  BUREGER_MENU = "images/burgerMenu/burgerMenu.png";
  BUREGER_MENU_WHITE = "images/burgerMenu/burgerMenuWhite.png";
}

const activateBurgerMenu = () => {
  active = !active;
  if (active) {
    menuZone.removeChild(menuUl);
    activeBurgerMenu.appendChild(menuUl);
    menuUl.classList.remove("row");
    activeBurgerMenu.style.display = "flex";
    burgerMenu.style.backgroundColor = "rgb(0, 0, 0)";
    burgerMenuImg.src = BUREGER_MENU_WHITE;
    activeBurgerMenu.classList.add("animationActiveBM");
    activeBurgerMenu.addEventListener("animationend", () => {
      activeBurgerMenu.classList.remove("animationActiveBM");
    });
  } else {
    burgerMenu.style.backgroundColor = "rgba(255,255,255,1)";
    burgerMenuImg.src = BUREGER_MENU;
    activeBurgerMenu.style.display = "none";
    activeBurgerMenu.removeChild(menuUl);
    menuZone.appendChild(menuUl);
    menuUl.classList.add("row");
  }
};

burgerMenu.addEventListener("click", activateBurgerMenu);
