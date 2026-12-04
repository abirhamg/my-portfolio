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