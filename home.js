// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {

  navbar.classList.toggle("active");

  if (navbar.classList.contains("active")) {
    menuBtn.innerHTML = "✕";
  } else {
    menuBtn.innerHTML = "☰";
  }

});


// Close mobile menu after clicking a link

document.querySelectorAll(".navbar a").forEach(link => {

  link.addEventListener("click", () => {

    navbar.classList.remove("active");

    menuBtn.innerHTML = "☰";

  });

});


// ===============================
// ANIMATED COUNTERS
// ===============================

const counters = document.querySelectorAll(
  ".stat strong"
);

const observer = new IntersectionObserver(
  entries => {

    entries.forEach(entry => {

      if (!entry.isIntersecting) {
        return;
      }

      const counter = entry.target;

      const target =
        Number(counter.dataset.target);

      let current = 0;

      const increment =
        Math.max(1, Math.ceil(target / 60));

      function updateCounter() {

        current += increment;

        if (current >= target) {

          counter.innerText =
            target + "+";

          return;
        }

        counter.innerText = current;

        requestAnimationFrame(
          updateCounter
        );
      }

      updateCounter();

      observer.unobserve(counter);

    });

  },
  {
    threshold: 0.5
  }
);


counters.forEach(counter => {
  observer.observe(counter);
});


// ===============================
// CONTACT FORM
// ===============================

const contactForm =
  document.getElementById("contactForm");

const formMessage =
  document.getElementById("formMessage");


contactForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const name =
    document.getElementById("name").value.trim();

  const email =
    document.getElementById("email").value.trim();

  const message =
    document.getElementById("message").value.trim();


  if (!name || !email || !message) {

    formMessage.textContent =
      "Please fill in all the fields.";

    formMessage.style.color =
      "#b42318";

    return;
  }


  formMessage.textContent =
    `Thank you, ${name}! Your message has been received.`;

  formMessage.style.color =
    "#16794c";


  contactForm.reset();

});


// ===============================
// CURRENT YEAR
// ===============================

document.getElementById("year").textContent =
  new Date().getFullYear();


// ===============================
// BACK TO TOP
// ===============================

const topBtn =
  document.getElementById("topBtn");


window.addEventListener("scroll", () => {

  if (window.scrollY > 500) {

    topBtn.classList.add("show");

  } else {

    topBtn.classList.remove("show");

  }

});


topBtn.addEventListener("click", () => {

  window.scrollTo({

    top: 0,

    behavior: "smooth"

  });

});