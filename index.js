/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function RandomFreelancer() {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const occupation =
    OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  const rate =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;
  return { name, occupation, rate };
}

let freelancers = Array.from({ length: NUM_FREELANCERS }, RandomFreelancer);

function calculateAvgFreelancers(freelancers) {
  const total = freelancers.reduce(
    (sum, freelancer) => sum + freelancer.rate,
    0
  );
  return total / freelancers.length;
}

let avgrate = calculateAvgFreelancers(freelancers);

function freelancer({ name, occupation, rate }) {
  const div = document.createElement("div");
  div.className = "freelancer";
  div.innerHTML = `<strong>${name}</strong> - ${occupation} - $${rate}/hr `;
  return div;
}

function freelancerList(freelancers) {
  const container = document.createElement("div");
  container.className = "freelancer-list";
  freelancers.forEach((f) => container.appendChild(freelancer(f)));
  return container;
}

function averageRate(rate) {
  const h1 = document.createElement("h1");
  h1.innerText = `Average Rate: $${rate}/hr`;
  return h1;
}

function render() {
  const $app = document.getElementById("app");
  $app.innerHTML = "";
  $app.appendChild(freelancerList(freelancers));
  $app.appendChild(avgrate(avgrate));
}

render();
