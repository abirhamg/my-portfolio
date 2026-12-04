const texts = [
  "Future Developer",
  "Software Engineering Student",
  "Aspiring Software Engineer",
  "Tech Enthusiast"
];

const textElement = document.querySelector(".text");

let textIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentText = texts[textIndex];

  if (isDeleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  textElement.textContent = currentText.substring(0, characterIndex);

  let speed = isDeleting ? 50 : 100;

  // Pause after finishing a word
  if (!isDeleting && characterIndex === currentText.length) {
    speed = 1500;
    isDeleting = true;
  }

  // Move to the next word after deleting
  if (isDeleting && characterIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    speed = 500;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// for Active navigation bar

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionBottom
    ) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});

// GitHub Contribution Calendar

async function loadGitHubContributions() {

  const calendar = document.querySelector(
    "#contribution-calendar"
  );

  const totalElement = document.querySelector(
    "#contribution-total"
  );

  const monthsElement = document.querySelector(
    "#contribution-months"
  );

  try {

    // Fetch 2026 GitHub contribution data
    const response = await fetch(
      "https://github-contributions-api.jogruber.de/v4/abirhamg?y=2026"
    );

    if (!response.ok) {
      throw new Error("Unable to fetch GitHub contributions");
    }

    const data = await response.json();

    const contributions = data.contributions;

    // Display yearly contribution total
    totalElement.textContent =
      `${data.total["2026"] || 0} contributions in 2026`;

    calendar.innerHTML = "";
    monthsElement.innerHTML = "";

    if (!contributions.length) {
      totalElement.textContent =
        "No contribution data available for 2026";
      return;
    }

    // Find the weekday of January 1
    const firstDate = new Date(
      contributions[0].date + "T00:00:00Z"
    );

    const startingDay = firstDate.getUTCDay();

    // Add empty squares before January 1
    for (let i = 0; i < startingDay; i++) {

      const emptyDay = document.createElement("div");

      emptyDay.className = "contribution-day level-0";
      emptyDay.style.visibility = "hidden";

      calendar.appendChild(emptyDay);
    }

    // Store month positions
    const monthPositions = [];

    contributions.forEach((day, index) => {

      const date = new Date(
        day.date + "T00:00:00Z"
      );

      const weekNumber = Math.floor(
        (index + startingDay) / 7
      );

      // Add month label when a new month begins
      if (date.getUTCDate() === 1) {

        const monthName = date.toLocaleString(
          "en-US",
          {
            month: "short",
            timeZone: "UTC"
          }
        );

        monthPositions.push({
          month: monthName,
          week: weekNumber
        });

      }

      // Create contribution square
      const square = document.createElement("div");

      square.className =
        `contribution-day level-${day.level}`;

      square.title =
        `${day.count} contributions on ${day.date}`;

      calendar.appendChild(square);

    });

    // Display month names
    monthPositions.forEach(item => {

      const label = document.createElement("span");

      label.textContent = item.month;

      label.style.gridColumnStart =
        item.week + 1;

      monthsElement.appendChild(label);

    });

  } catch (error) {

    totalElement.textContent =
      "Unable to load GitHub contributions";

    console.error(error);

  }

}

// Run the function
loadGitHubContributions();


// DARK AND LIGHT MODE

const themeToggle = document.querySelector('#theme-toggle');
const themeIcon = themeToggle.querySelector('i');

// Load the saved theme
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
  document.body.classList.add('light-theme');
  themeIcon.classList.replace('fa-sun', 'fa-moon');
  themeToggle.setAttribute('aria-label', 'Switch to dark mode');
}

// Switch themes when clicked
themeToggle.addEventListener('click', () => {

  document.body.classList.toggle('light-theme');

  const isLight = document.body.classList.contains('light-theme');

  if (isLight) {
    themeIcon.classList.replace('fa-sun', 'fa-moon');
    localStorage.setItem('theme', 'light');
    themeToggle.setAttribute('aria-label', 'Switch to dark mode');
  } else {
    themeIcon.classList.replace('fa-moon', 'fa-sun');
    localStorage.setItem('theme', 'dark');
    themeToggle.setAttribute('aria-label', 'Switch to light mode');
  }

});

// BACK TO TOP BUTTON

const backToTop = document.querySelector('#back-to-top');

// Show button after scrolling down
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

// Scroll smoothly to the top
backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
  '#about, #skills, #projects, #contact'
);

// Add the reveal class to each section
revealElements.forEach((element) => {
  element.classList.add('reveal');
});

// Observe sections as they enter the screen
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');

      // Stop observing after the animation happens
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

// Start observing
revealElements.forEach((element) => {
  revealObserver.observe(element);
});
