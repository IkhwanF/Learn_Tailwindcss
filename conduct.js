// Wait for the HTML to be fully loaded before running the script
document.addEventListener("DOMContentLoaded", () => {
  // Get the button by its ID
  const slideoverButton = document.getElementById("myElement");

  // Your existing function to show/hide the slideover
  function toggleSlideover() {
    const slideover = document.getElementById("slideover");

    // Check if slideover is currently hidden
    if (slideover.classList.contains("hidden")) {
      // Show the slideover
      slideover.classList.remove("hidden");
      // Wait for the next frame to ensure transition works
      setTimeout(() => {
        slideover.classList.remove("-translate-y-full");
      }, 20);
    } else {
      // Hide the slideover
      slideover.classList.add("-translate-y-full");
      // Wait for transition to complete before hiding
      setTimeout(() => {
        slideover.classList.add("hidden");
      }, 300); // This duration must match your CSS transition time
    }
  }

  // This is the key part:
  // Attach the toggleSlideover function to the button's "click" event
  if (slideoverButton) {
    slideoverButton.addEventListener("click", toggleSlideover);
  }

  const button = document.getElementById("button-hover-p");
  const msg = document.getElementById("modal-res-pop");

  button.addEventListener("click", () => {
    msg.classList.toggle("hidden");
  });
});
