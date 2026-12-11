const slider = document.getElementById("slider-line");

const getLastSlideIndex = () => {
  const slidesCounts = slider.children.length;
  const lastSlide = slidesCounts - 4;
  console.log(lastSlide);
  return lastSlide;
};

const FIRST_SLIDER_INDEX = 1;
const LAST_SLIDER_INDEX = getLastSlideIndex();
let TIMER = 0;

let currentSlide = FIRST_SLIDER_INDEX;

const sliderInit = () => {
  //строку ниже ни в коем случае не удалять. ляжет всё!
  // данная строка задаёт начальное занчение - 0. без него будет NaN.
  slider.style.transform = `translateX(0px)`;
  moveSlider(
    calculateTranslateX(
      getSlideWidth(),
      getGapLength(),
      getlengthToCenterWindow(),
    ),
  );
};

const getTranslate = () => {
  const transform = slider.style.transform;
  const translateX = parseFloat(transform.replace("translateX(", ""));
  return translateX;
};

const moveSlider = (positionX) => {
  slider.style.transform = `translateX(${positionX}px)`;
};

const calculateTranslateX = (slideWidth, gapLength, lengthToCenterWindow) => {
  const offset = -((slideWidth + gapLength) * (currentSlide + 1));
  const centeredPosition = offset + lengthToCenterWindow;
  return centeredPosition;
};

const getlengthToCenterWindow = () => {
  const slideWidth = getSlideWidth();
  const halfSlideWidth = slideWidth / 2;
  const centerWindow = window.innerWidth / 2;
  const lengthToCenterWindow = centerWindow - halfSlideWidth;
  return lengthToCenterWindow;
};

const getSlideWidth = () => {
  const slideWidth = document.querySelector(".slide").offsetWidth;
  return slideWidth;
};

const getGapLength = () => {
  const slider = document.getElementById("slider-line");
  const sliderLength = slider.offsetWidth;
  const gapLength = (sliderLength / 100) * 2;
  return gapLength;
};

sliderInit();

window.addEventListener("load", sliderInit);
window.addEventListener("resize", sliderInit);

const nextSlide = () => {
  currentSlide++;
  if (currentSlide <= LAST_SLIDER_INDEX) {
    console.log(currentSlide);
    slider.style.transition = "transform 0.5s ease-out";
    moveSlider(
      calculateTranslateX(
        getSlideWidth(),
        getGapLength(),
        getlengthToCenterWindow(),
      ),
    );
  } else {
    currentSlide = FIRST_SLIDER_INDEX;
    slider.style.transition = "none";
    moveSlider(
      calculateTranslateX(
        getSlideWidth(),
        getGapLength(),
        getlengthToCenterWindow(),
      ),
    );
  }
};

const prevSlide = () => {
  currentSlide--;
  if (currentSlide >= FIRST_SLIDER_INDEX) {
    console.log(currentSlide);
    slider.style.transition = "transform 0.5s ease-out";
    moveSlider(
      calculateTranslateX(
        getSlideWidth(),
        getGapLength(),
        getlengthToCenterWindow(),
      ),
    );
  } else {
    currentSlide = LAST_SLIDER_INDEX;
    slider.style.transition = "none";
    moveSlider(
      calculateTranslateX(
        getSlideWidth(),
        getGapLength(),
        getlengthToCenterWindow(),
      ),
    );
  }
};

const prevBut = document.getElementById("prevBut");
const nextBut = document.getElementById("nextBut");

nextBut.addEventListener("click", () => {
  nextSlide();
});
prevBut.addEventListener("click", () => {
  prevSlide();
});

const autoScroll = () => {
  if (currentSlide === LAST_SLIDER_INDEX) TIMER = 0;
  else TIMER = 3000;
  console.log(TIMER);
  nextSlide();
  setTimeout(autoScroll, TIMER);
};
autoScroll();
