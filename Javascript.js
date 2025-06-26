document.addEventListener("DOMContentLoaded", () => {
  // Get the elements by their new IDs
  const searchContainer = document.getElementById("search-container");
  const searchIcon = document.getElementById("search-icon");
  const searchInput = document.getElementById("voice-search");
  // --- Show the input when the icon is clicked ---
  searchIcon.addEventListener("click", (event) => {
    // Prevent the link from navigating
    event.preventDefault();

    // Add the 'search-open' class to the container
    searchContainer.classList.add("search-open");

    // Focus the input field so the user can start typing
    searchInput.focus();
  });

  // --- Hide the input when clicking outside of it ---
  document.addEventListener("click", (event) => {
    // Check if the click was outside the search container
    if (!searchContainer.contains(event.target)) {
      // If it was, remove the 'search-open' class
      searchContainer.classList.remove("search-open");
    }
  });
});

// document.addEventListener("DOMContentLoaded", () => {
//   const hoverButtonP = document.getElementById("button-hover-p");
//   const hoverButtonS = document.getElementById("button-hover-s");
//   const hoverButtonR = document.getElementById("button-hover-r");
//   const modalPop = document.getElementById("modal-pop");
//   const navbarHover = document.getElementById("navbar-hover");

//   // All elements that should show/keep the modal visible
//   const modalTriggers = [hoverButtonP, hoverButtonS, hoverButtonR, modalPop];
//   const allKeepers = [...modalTriggers, navbarHover];

//   // Track mouse position
//   let isMouseOverKeeper = false;

//   // Show modal when entering any trigger
//   modalTriggers.forEach((el) => {
//     el.addEventListener("mouseenter", () => {
//       modalPop.classList.remove("invisible");
//       isMouseOverKeeper = true;
//     });
//   });

//   // Handle navbar hover separately
//   navbarHover.addEventListener("mouseenter", () => {
//     if (modalPop.classList.contains("hidden")) {
//       // Don't show if modal wasn't already visible
//       isMouseOverKeeper = false;
//     } else {
//       // Keep visible if modal was already shown
//       isMouseOverKeeper = true;
//     }
//   });

//   // Hide modal only when leaving all keepers
//   allKeepers.forEach((el) => {
//     el.addEventListener("mouseleave", (e) => {
//       setTimeout(() => {
//         if (!isMouseOverAnyKeeper()) {
//           modalPop.classList.add("hidden");
//           isMouseOverKeeper = false;
//         }
//       }, 50); // Small delay for mouse to settle
//     });
//   });

//   // Check if mouse is over any keeper element
//   function isMouseOverAnyKeeper() {
//     return allKeepers.some((el) => el.matches(":hover"));
//   }

document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const hoverButtonP = document.getElementById("button-hover-p");
  const hoverButtonS = document.getElementById("button-hover-s");
  const hoverButtonR = document.getElementById("button-hover-r");
  const modalPop = document.getElementById("modal-pop");
  const navbarHover = document.getElementById("navbar-hover");

  // Event handler functions
  function handleMouseEnter() {
    modalPop.classList.remove("hidden");
    isMouseOverKeeper = true;
  }

  function handleMouseLeave() {
    setTimeout(() => {
      if (!isMouseOverAnyKeeper()) {
        modalPop.classList.add("hidden");
        isMouseOverKeeper = false;
      }
    }, 50);
  }

  function handleNavbarEnter() {
    if (modalPop.classList.contains("hidden")) {
      isMouseOverKeeper = false;
    } else {
      isMouseOverKeeper = true;
    }
  }

  function isMouseOverAnyKeeper() {
    return allKeepers.some((el) => el.matches(":hover"));
  }

  // State variables
  let isMouseOverKeeper = false;
  let allKeepers = [];
  let modalTriggers = [];

  // Main function to setup/cleanup hover interactions
  function handleResponsiveBehavior() {
    if (window.innerWidth > 1250) {
      // DESKTOP (>1249px)
      // Initialize elements
      modalTriggers = [
        hoverButtonP,
        hoverButtonS,
        hoverButtonR,
        modalPop,
      ].filter(Boolean);
      allKeepers = [...modalTriggers, navbarHover].filter(Boolean);

      // Add event listeners
      modalTriggers.forEach((el) =>
        el.addEventListener("mouseenter", handleMouseEnter),
      );
      allKeepers.forEach((el) =>
        el.addEventListener("mouseleave", handleMouseLeave),
      );
      navbarHover?.addEventListener("mouseenter", handleNavbarEnter);

      console.log("Desktop hover handlers activated");
    } else {
      // MOBILE (<=1249px)
      // Remove all hover event listeners
      modalTriggers.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
      navbarHover?.removeEventListener("mouseenter", handleNavbarEnter);

      // Ensure modal is hidden on mobile
      modalPop?.classList.add("hidden");

      console.log("Mobile view - hover handlers removed");
    }
  }

  // Initial setup
  handleResponsiveBehavior();

  // Update on window resize
  window.addEventListener("resize", handleResponsiveBehavior);
});

$(window).scroll(function () {
  if ($(this).scrollTop() > 10) {
    $("#sticky-navbar").addClass(
      " shadow-xl transition duration-300 ease-in-out",
    );
  } else {
    $("#sticky-navbar").removeClass("shadow-xl");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.getElementById("toggle-wrapper");
  const burger = document.getElementById("burgers-toggle");
  const cross = document.getElementById("cross-toggle");
  const menu = document.getElementById("navbar-menu");

  // Single click handler for both icons
  wrapper.addEventListener("click", function (e) {
    e.preventDefault();

    // Toggle visibility of icons
    burger.classList.toggle("invisible");
    cross.classList.toggle("invisible");

    // --- MODIFIED CODE START ---

    // Toggle opacity and visibility (this remains the same)
    menu.classList.toggle("invisible");

    // NEW: Toggle the vertical position for the slide effect
    // instead of the scale effect.
    // menu.classList.toggle("scale-0"); // The "closed" upward position
    menu.classList.toggle("scale-100"); // The "open" normal position
    menu.classList.toggle("opacity-100");

    // --- MODIFIED CODE END ----
  });

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("button-hover-p");
    const msg = document.getElementById("modal-res-pop");

    button.addEventListener("click", () => {
      msg.classList.toggle("hidden");
    });
  });
});
