const burgerMenu = document.getElementById("burgerMenu");
const menuZone = document.getElementById("menuZone");
const menuUl = menuZone.querySelector("ul");
const activeBurgerMenu = document.querySelector(".activeBurgerMenu");
const burgerMenuImg = burgerMenu.querySelector("img");
let active = false;

const activateBurgerMenu = () => {
  active = !active;
  if (active) {
    menuZone.removeChild(menuUl);
    activeBurgerMenu.appendChild(menuUl);
    menuUl.classList.remove("row");
    activeBurgerMenu.style.display = "flex";
    burgerMenu.style.backgroundColor = "rgb(0, 0, 0)";
    burgerMenuImg.src = "../images/burgerMenu/burgerMenuWhite.png";
    activeBurgerMenu.classList.add("animationActiveBM");
    activeBurgerMenu.addEventListener("animationend", () => {
      activeBurgerMenu.classList.remove("animationActiveBM");
    });
  } else {
    burgerMenu.style.backgroundColor = "rgba(255,255,255,1)";
    burgerMenuImg.src = "../images/burgerMenu/burgerMenu.png";
    activeBurgerMenu.style.display = "none";
    activeBurgerMenu.removeChild(menuUl);
    menuZone.appendChild(menuUl);
    menuUl.classList.add("row");
  }
};

burgerMenu.addEventListener("click", activateBurgerMenu);
