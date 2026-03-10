let mainColor = localStorage.getItem("color_option");
if (mainColor) {
  document.documentElement.style.setProperty("--main-color", mainColor);
  document
    .querySelectorAll(".color-list li")
    .forEach((li) =>
      li.classList.toggle("active", li.dataset.color === mainColor)
    );
}

// زر الإعدادات
const settingBtn = document.querySelector(".toggle-settings .fa-gear");
const settingBox = document.querySelector(".settings-box");
settingBtn.onclick = () => {
  settingBtn.classList.toggle("fa-spin");
  settingBox.classList.toggle("open");
};

// اختيار الألوان
document.querySelectorAll(".color-list li").forEach((li) => {
  li.onclick = (e) => {
    let color = e.target.dataset.color;
    document.documentElement.style.setProperty("--main-color", color);
    localStorage.setItem("color_option", color);
    setActive(e);
  };
});

// الخلفيات العشوائية
let backgroundOption = localStorage.getItem("background_option") !== "false";
let backgroundInterval;
const landingPage = document.querySelector(".landing-page");
const imgsArray = ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"];

function randomizeImgs() {
  if (backgroundOption) {
    backgroundInterval = setInterval(() => {
      let random = Math.floor(Math.random() * imgsArray.length);
      landingPage.style.backgroundImage = `url("imgs/${imgsArray[random]}")`;
    }, 10000);
  }
}
randomizeImgs();

document.querySelectorAll(".random-bacokgrounds span").forEach((span) => {
  span.onclick = (e) => {
    setActive(e);
    if (span.dataset.background === "yes") {
      backgroundOption = true;
      localStorage.setItem("background_option", true);
      randomizeImgs();
    } else {
      backgroundOption = false;
      localStorage.setItem("background_option", false);
      clearInterval(backgroundInterval);
    }
  };
});

// شريط المهارات
const skills = document.querySelector(".skills");
window.onscroll = () => {
  if (window.scrollY > skills.offsetTop + 400 - window.innerHeight) {
    document
      .querySelectorAll(".skill-box .skill-progress span")
      .forEach((skill) => {
        let p = skill.dataset.progress;
        skill.style.width = p;
        skill.style.transition = `width ${parseInt(p) * 7}ms linear`;
      });
  }
};

// الجاليري
document.querySelectorAll(".gallery img").forEach((img) => {
  img.onclick = () => {
    let overlay = document.createElement("div");
    overlay.className = "popup-overlay";
    document.body.appendChild(overlay);

    let box = document.createElement("div");
    box.className = "popup-box";

    if (img.alt) {
      let h3 = document.createElement("h3");
      h3.textContent = img.alt;
      box.appendChild(h3);
    }

    let image = document.createElement("img");
    image.src = img.src;
    box.appendChild(image);

    let close = document.createElement("span");
    close.textContent = "x";
    close.className = "close-button";
    box.appendChild(close);

    document.body.appendChild(box);
  };
});

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("close-button")) {
    e.target.parentNode.remove();
    document.querySelector(".popup-overlay").remove();
  }
});

// التنقل السلس
function scrollToSection(elements) {
  elements.forEach((el) => {
    el.onclick = (e) => {
      e.preventDefault();
      document
        .querySelector(e.currentTarget.dataset.section)
        ?.scrollIntoView({ behavior: "smooth" });
    };
  });
}
scrollToSection(document.querySelectorAll(".nav-bullets .bullet"));
scrollToSection(document.querySelectorAll(".links a"));

// تفعيل العنصر النشط
function setActive(e) {
  e.target.parentElement
    .querySelectorAll(".active")
    .forEach((el) => el.classList.remove("active"));
  e.target.classList.add("active");
}

// إظهار أو إخفاء الرصاصات
const bulletsContainer = document.querySelector(".nav-bullets");
const bulletsSpan = document.querySelectorAll(".bullets-option span");
if (localStorage.getItem("bullets_option") === "none") {
  bulletsContainer.style.display = "none";
  document.querySelector(".bullets-option .no").classList.add("active");
} else {
  bulletsContainer.style.display = "block";
  document.querySelector(".bullets-option .yes").classList.add("active");
}

bulletsSpan.forEach((span) => {
  span.onclick = (e) => {
    bulletsContainer.style.display =
      span.dataset.display === "show" ? "block" : "none";
    localStorage.setItem("bullets_option", bulletsContainer.style.display);
    setActive(e);
  };
});

// إعادة تعيين
document.querySelector(".reset-option").onclick = () => {
  ["bullets_option", "color_option", "background_option"].forEach((k) =>
    localStorage.removeItem(k)
  );
  location.reload();
};

// القائمة الصغيرة
const toggleBtn = document.querySelector(".toggle-menu");
const links = document.querySelector(".links");
toggleBtn.onclick = (e) => {
  e.stopPropagation();
  toggleBtn.classList.toggle("menu-active");
  links.classList.toggle("open");
};
links.onclick = (e) => e.stopPropagation();
document.addEventListener("click", (e) => {
  if (e.target !== toggleBtn && e.target !== links) {
    toggleBtn.classList.remove("menu-active");
    links.classList.remove("open");
  }
});
