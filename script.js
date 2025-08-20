"use strict";
const preloaderText = document.getElementById("preloader-text");
const preloader = document.getElementById("preloader");
const spinner = document.querySelector(".spinner");
const toggleTheme = document.getElementById("toggle-theme");
const searchBar = document.getElementById("search-bar");
const searchBtn = document.getElementById("search-btn");
const header = document.querySelector(".header");
const sunBtn = document.querySelector(".sun-btn");
const moonBtn = document.querySelector(".moon-btn");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("close-btn");
const mobHeader = document.querySelector(".mob-header");
const hamMenu = document.getElementById("ham-menu");
const sectionHero = document.getElementById("hero-container");
const heroImages = document.querySelectorAll(".hero__slider-img");
const nextPicBtn = document.getElementById("next-pic");
const prevPicBtn = document.getElementById("prev-pic");
const ctaBtn = document.getElementById("button-cta");
const heroTitle = document.getElementById("hero-title");
const heroParagraph = document.getElementById("hero-paragraph");
const getToTopBtn = document.getElementById("getToTop");
const img1 = document.querySelectorAll(".about-image-1");
const img2 = document.querySelectorAll(".about-image-2");
const servicesForm = document.getElementById("services-form");
const servicesInput = document.getElementById("services-form-input");
const servicesResultsContainer = document.getElementById(
  "services-result-container"
);
const errorPopup = document.querySelector(".error_popup");
const errorMessage = document.querySelector(".error_message");
const showMore = document.getElementById("services-show-more");
const searchBarForm = document.getElementById("searchBarForm");
const servicesSection = document.querySelector(".services");
const filtersContainer = document.getElementById("edit_buttons_container");
const rangeSlider = document.getElementById("range_slider");
const activeFilter = document.getElementById("activeFilter");
const activeFilterValue = document.getElementById("activeFilterValue");
const editedImage = document.getElementById("editor__img");
const rotateContainer = document.querySelector(".edit__flips__container");
const editorSection = document.querySelector(".editor");
const getBackBtn = document.getElementById("getback");
const clearBtn = document.querySelector(".clear__search");

const accessKey = "j58ZRA7U9n3egoF-t5VvoCDiTMhjytVlm6FMsuntjRU";

const imagesObject = [
  {
    title: "Discover Your Perfect Shot",
    paragraph:
      "Explore thousands of stunning visuals that bring your creative vision to life",
  },
  {
    title: "Unleash Your Creativity",
    paragraph:
      "From breathtaking landscapes to intimate portraits, find the image that tells your story",
  },
  {
    title: "Quality Without Compromise",
    paragraph:
      "Professional-grade photography at your fingertips, ready to elevate your projects",
  },
  {
    title: "Inspiration Meets Innovation",
    paragraph:
      "Where artistic excellence meets cutting-edge technology to deliver exceptional results",
  },
];

// HEADER SECTION
function makeHeaderSticky() {
  if (window.scrollY > 0) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}

window.addEventListener("scroll", makeHeaderSticky);

function preloaderTextAnimation() {
  preloaderText.innerHTML = "";
  const text = preloaderText.getAttribute("data-label");
  for (let i = 0; i < text.length; i++) {
    let el = document.createElement("span");
    el.textContent += text[i];
    el.style.opacity = 0;
    el.style.display = "inline-block";
    el.style.transform = `translateY(${10 * (i + 1)}px)`;
    el.style.transition = "all 1s ease";
    preloaderText.appendChild(el);
    setTimeout(() => {
      el.style.transform = `translateY(0)`;
      0;
      el.style.opacity = 1;
    }, 120 * (i + 1));
  }
}
preloaderTextAnimation();
let timerInterval = setInterval(preloaderTextAnimation, 1900);

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    preloader.classList.add("loaded");
    clearInterval(timerInterval);
  }, 2000);

  setTimeout(() => {
    preloaderText.style.display = "none";
    spinner.style.display = "none";
    nextPicBtn.classList.add("loaded");
    prevPicBtn.classList.add("loaded");
  }, 3500);
});

const html = document.documentElement;
const isDark = window.matchMedia("(prefers-color-scheme:dark)").matches;

if (sessionStorage.getItem("theme")) {
  html.dataset.theme = sessionStorage.getItem("theme");
} else {
  html.dataset.theme = isDark ? "dark" : "light";
}

let isPressed = false;

const changeTheme = function () {
  isPressed = !isPressed;
  html.setAttribute(
    "data-theme",
    html.dataset.theme === "light" ? "dark" : "light"
  );
  sessionStorage.setItem("theme", html.dataset.theme);

  sunBtn.classList.toggle("active");
  moonBtn.classList.toggle("active");
};

window.addEventListener("load", function () {
  toggleTheme.addEventListener("click", changeTheme);
});

searchBtn.addEventListener("click", () => {
  searchBar.classList.toggle("active");
});

hamMenu.addEventListener("click", () => {
  mobHeader.classList.add("active");
  overlay.classList.add("active");
});

closeBtn.addEventListener("click", () => {
  mobHeader.classList.remove("active");
  overlay.classList.remove("active");
});

overlay.addEventListener("click", () => {
  overlay.classList.remove("active");
  mobHeader.classList.remove("active");
});

let currentIdx = 0;
let sliderInterval;

function initSlider() {
  heroTitle.textContent = imagesObject[currentIdx].title;
  heroParagraph.textContent = imagesObject[currentIdx].paragraph;
  heroImages[0].classList.add("active");
  updateSlide();
  startAutoSlide();
}

function updateSlide() {
  heroTitle.textContent = imagesObject[currentIdx].title;
  heroParagraph.textContent = imagesObject[currentIdx].paragraph;

  heroImages.forEach((img, idx) => {
    img.classList.toggle("active", idx === currentIdx);
  });
}

function nextPic() {
  currentIdx = (currentIdx + 1) % imagesObject.length;
  updateSlide();
  resetAutoSlide();
}

function prevPic() {
  currentIdx = (currentIdx - 1 + imagesObject.length) % imagesObject.length;
  updateSlide();
  resetAutoSlide();
}

function startAutoSlide() {
  sliderInterval = setInterval(nextPic, 4000);
}

function resetAutoSlide() {
  clearInterval(sliderInterval);
  startAutoSlide();
}

nextPicBtn.addEventListener("click", nextPic);
prevPicBtn.addEventListener("click", prevPic);

setTimeout(initSlider, 2000);

function getToTop() {
  if (window.scrollY > sectionHero.clientHeight) {
    getToTopBtn.classList.add("active");
  } else {
    getToTopBtn.classList.remove("active");
  }
}
getToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
window.addEventListener("scroll", getToTop);

img2.forEach((img) => {
  img.addEventListener("mouseenter", (e) => {
    img1[e.target.dataset.index].classList.add("active");
  });
  img.addEventListener("mouseleave", (e) => {
    img1[e.target.dataset.index].classList.remove("active");
  });
});

let page = 1;
let inputData = "";

async function searchImages() {
  try {
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    if (page === 1) {
      servicesResultsContainer.innerHTML = "";
    }

    const results = data.results;
    results.forEach((res, i) => {
      const html = `
    <div class="image" style="transition-delay: ${i * 120}ms;">
              <a id="edit__image" class="edit__image" data-id=${
                res.id
              }><i class="ri-edit-line"></i></a>
              <a href=${
                res.links.download
              } id="download__image" target="_blank"><i class="ri-file-download-line"></i></a>
              <a href=${res.links.html} target="_blank">
                <img src=${res.urls.small} alt=${
        res.alt_description
      } class="services-img"
              /></a>
    </div>`;
      servicesResultsContainer.insertAdjacentHTML("beforeend", html);
    });

    servicesResultsContainer.addEventListener("click", (e) => {
      if (!e.target.closest(".edit__image")) return;
      const selectedBtn = e.target.closest(".edit__image");
      console.log(selectedBtn);
      handleToEdit(selectedBtn);
    });
    requestAnimationFrame(() => {
      document.querySelectorAll(".image").forEach((el) => {
        el.style.transform = "translateY(0)";
        el.style.opacity = "1";
      });
    });
    page++;
    if (page > 1) {
      showMore.classList.add("active");
    }
  } catch (error) {
    console.error("Error: ", error);
  }
}

async function handleToEdit(target) {
  const imgID = target.dataset.id;
  const url = `https://api.unsplash.com/photos/${imgID}?client_id=${accessKey}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const imageData = await response.json();
    console.log(imageData);

    editedImage.src = imageData.urls.small;
    editorSection.classList.add("active");
    editorSection.scrollIntoView({ behavior: "smooth" });
  } catch (error) {
    console.error("Error fetching image:", error);
    return null;
  }
}

getBackBtn.addEventListener("click", () => {
  servicesSection.scrollIntoView({ behavior: "smooth" });
  setTimeout(() => {
    editorSection.classList.remove("active");
  }, 1000);
});

function submitForm(e) {
  e.preventDefault();
  inputData = servicesInput.value.trim();
  if (inputData === "") {
    showError("Input value is empty");
    servicesResultsContainer.innerHTML = "";
    if (showMore.classList.contains("active")) {
      showMore.classList.remove("active");
    }
    return;
  }
  page = 1;
  searchImages();
}

servicesForm.addEventListener("submit", submitForm);

showMore.addEventListener("click", () => {
  searchImages();
});

searchBarForm.addEventListener("submit", (e) => {
  e.preventDefault();
  servicesSection.scrollIntoView({ behavior: "smooth" });
  inputData = searchBar.value.trim();
  servicesInput.value = inputData;
  page = 1;
  searchImages();
});

function showError(message) {
  errorMessage.textContent = message;
  errorPopup.classList.add("active");
  setTimeout(() => {
    errorPopup.classList.remove("active");
  }, 1500);
}

filtersContainer.addEventListener("click", handleFilterClick);
rangeSlider.addEventListener("input", handleSliderInput);

let activeFilterType = "brightness";
function handleFilterClick(e) {
  e.preventDefault();

  if (e.target.classList.contains("editing-btn")) {
    document
      .querySelectorAll(".editing-btn")
      .forEach((btn) => btn.classList.remove("active"));
    e.target.classList.add("active");
    activeFilterType = e.target.textContent.toLowerCase();
    setupSliderFor(activeFilterType);
  }
}

function setupSliderFor(filterType) {
  const configs = {
    brightness: {
      name: "Brightness",
      min: 0,
      max: 200,
      default: 100,
      unit: "%",
    },
    saturation: {
      name: "Saturation",
      min: 0,
      max: 200,
      default: 100,
      unit: "%",
    },
    inversion: { name: "Invert", min: 0, max: 100, default: 0, unit: "%" },
    grayscale: {
      name: "GrayScale",
      min: 0,
      max: 200,
      default: 100,
      unit: "%",
    },
  };

  const config = configs[filterType];
  activeFilter.textContent = config.name;
  activeFilterValue.textContent = `${config.default}${config.unit}`;

  rangeSlider.min = config.min;
  rangeSlider.max = config.max;
  rangeSlider.value = config.default;
}

function handleSliderInput() {
  const value = rangeSlider.value;
  activeFilterValue.textContent = `${value}%`;
  if (activeFilterType === "saturation") {
    activeFilterType = "saturate";
  }
  if (activeFilterType === "inversion") {
    activeFilterType = "invert";
  }
  editedImage.style.filter = `${activeFilterType}(${value}%)`;
}

rotateContainer.addEventListener("click", handleRotateClick);
function handleRotateClick(e) {
  e.preventDefault();
  let activeRotateType = "";
  if (e.target.classList.contains("flip__btn")) {
    activeRotateType = e.target.dataset.label;
    setupRotaterFor(activeRotateType);
  }
}

function setupRotaterFor(activeType) {
  switch (activeType) {
    case "flip-left":
      editedImage.style.transform += "rotate(-90deg)";
      break;
    case "flip-right":
      editedImage.style.transform += "rotate(90deg)";
      break;
    case "flip-sides":
      editedImage.style.transform += "rotateY(180deg)";
      break;
    case "flip-tops":
      editedImage.style.transform += "rotateX(180deg)";
    default:
      break;
  }
}

emailjs.init("mCF8vho013H_91cyI");

document
  .querySelector(".newsletter-form")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const emailInput = this.querySelector(".newsletter-input");
    const submitBtn = this.querySelector(".newsletter-btn");
    const userEmail = emailInput.value.trim();

    if (!userEmail) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Subscribing...";

    try {
      await emailjs.send("service_tdwldc7", "template_zx5pu3j", {
        to_email: userEmail,
        user_email: userEmail,
        subject: "Welcome to Imagico Newsletter! 🎉",
        message: `
        Hi there!
        
        Congratulations! You've successfully subscribed to our newsletter.
        
        You'll now receive:
        ✅ Latest high-quality images
        ✅ Photography tips and tricks  
        ✅ Exclusive content and early access
        ✅ Creative inspiration weekly
        
        Thank you for joining our community of creators!
        
        Best regards,
        The Imagico Team
      `,
      });

      // Success feedback
      showError("🎉 Welcome! Check your email for confirmation.");
      emailInput.value = "";
    } catch (error) {
      console.error("Email failed:", error);
      showError("❌ Subscription failed. Please try again.");
    } finally {
      // Reset button
      submitBtn.disabled = false;
      submitBtn.textContent = "Subscribe";
    }
  });
