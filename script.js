const buttons = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll(".experience-card");
const filterStatus = document.querySelector("#filter-status");

function filterExperiences(event) {
  const selected = event.currentTarget.dataset.filter;
  let count = 0;
  cards.forEach(function(card) {
    card.hidden = selected !== "all" && card.dataset.category !== selected;
    if (!card.hidden) count++;
  });
  buttons.forEach(function(button) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === selected));
  });
  if (filterStatus) {
    filterStatus.textContent = count + (count === 1 ? " experience shown" : " experiences shown");
  }
}

buttons.forEach(function(button) {
  button.addEventListener("click", filterExperiences);
});
