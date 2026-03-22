const progressBar = document.getElementById("progress-bar");
window.addEventListener("scroll", () => {
  const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  progressBar.style.width = scrolled + "%";
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const sections = document.querySelectorAll("section[id], div[id^='section-']");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    const height = section.offsetHeight;
    if(window.scrollY >= top && window.scrollY < top + height){
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    const href = link.getAttribute("href").replace("#", "");
    if(href === current){
      link.classList.add("active");
    }
  });
});

const demoModal = document.getElementById("demo-modal");
const demoFrame = document.getElementById("demo-frame");
const demoTitle = document.getElementById("demo-title");
const demoOpenLink = document.getElementById("demo-open-link");
const demoClose = document.getElementById("demo-close");
const demoLoading = document.getElementById("demo-loading");

function openDemo(title, url){
  demoTitle.textContent = title;
  demoFrame.src = url;
  demoOpenLink.href = url;
  demoModal.classList.add("open");
  document.body.style.overflow = "hidden";
  demoLoading.classList.remove("hidden");
}

demoFrame.addEventListener("load", () => {
  demoLoading.classList.add("hidden");
});

function closeDemo(){
  demoModal.classList.remove("open");
  demoFrame.src = "";
  document.body.style.overflow = "";
}

demoClose.addEventListener("click", closeDemo);

demoModal.addEventListener("click", (e) => {
  if(e.target === demoModal){
    closeDemo();
  }
});

document.addEventListener("keydown", (e) => {
  if(e.key === "Escape"){
    closeDemo();
  }
});


