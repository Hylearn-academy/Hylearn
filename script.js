const header = document.querySelector(".site-header");

function updateHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

const planToggleButtons = document.querySelectorAll("[data-plan-toggle]");
const planCards = document.querySelectorAll("[data-plan]");

planToggleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedPlan = button.dataset.planToggle;

    planToggleButtons.forEach((toggle) => {
      toggle.setAttribute("aria-pressed", String(toggle === button));
    });

    planCards.forEach((card) => {
      const isSelected = card.dataset.plan === selectedPlan;
      card.hidden = !isSelected;
      card.classList.remove("is-visible");

      if (isSelected) {
        requestAnimationFrame(() => {
          if (!card.hidden) {
            card.classList.add("is-visible");
          }
        });
      }
    });
  });
});
