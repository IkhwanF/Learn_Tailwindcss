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

// JQUERY LINE CODE!

$(window).scroll(function () {
  if ($(this).scrollTop() > 10) {
    $("#sticky-navbar").addClass(
      " shadow-xl transition duration-300 ease-in-out",
    );
  } else {
    $("#sticky-navbar").removeClass("shadow-xl");
  }
});

$(".rotate-respon").click(function () {
  $(this).toggleClass("down");
});

document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.getElementById("toggle-wrapper");
  const burger = document.getElementById("burgers-toggle");
  const cross = document.getElementById("cross-toggle");
  const menu = document.getElementById("navbar-menu");
  const hoverP = document.getElementById("button-hover-p");
  const modalRespop = document.getElementById("modal-res-pop");
  const modalRessol = document.getElementById("modal-res-sol");
  const hoverS = document.getElementById("button-hover-s");
  const modalResource = document.getElementById("modal-res-source");
  const hoverR = document.getElementById("button-hover-r");
  const navbarTop = document.getElementById("myTopnav");
  const allButtons = [hoverS, hoverR, hoverP];
  const allModals = [modalRessol, modalResource, modalRespop];
  const arrowP = document.getElementById("arrow-p");
  const arrowS = document.getElementById("arrow-s");
  const arrowR = document.getElementById("arrow-r");
  const allArrows = [arrowS, arrowR, arrowP];
  const body = document.getElementById("body-id");

  // Single click handler for both icons
  wrapper.addEventListener("click", function (e) {
    e.preventDefault();

    // Toggle visibility of icons
    burger.classList.toggle("invisible");
    cross.classList.toggle("invisible");

    // --- MODIFIED CODE START ---
    body.classList.toggle("overflow-hidden");
    // Toggle opacity and visibility (this remains the same)
    menu.classList.toggle("invisible");

    // NEW: Toggle the vertical position for the slide effect
    // instead of the scale effect.
    // menu.classList.toggle("scale-0"); // The "closed" upward position
    menu.classList.toggle("scale-100"); // The "open" normal position
    menu.classList.toggle("opacity-100");

    // --- MODIFIED CODE END ----
  });
  function resetToDesktopState() {
    // Hide every modal submenu
    allModals.forEach((modal) => {
      modal.classList.add("hidden");
    });
    // Reset the navbar's height
    navbarTop.style.height = null;
  }
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1249) {
      resetToDesktopState();
    }
  });

  // --- The main logic for handling clicks on EACH button ---
  function setupNavButton(button, modal) {
    button.addEventListener("click", () => {
      // First, check for screen size. If too wide, do nothing.
      if (window.innerWidth >= 1249) {
        return;
      }

      // Check if the modal we are about to open was *already* open.
      // We do this BEFORE we close everything.
      const isAlreadyOpen = !modal.classList.contains("hidden");

      // Always reset the state first. This closes any other open menu.
      resetToDesktopState();

      // If the menu we clicked was NOT already open, then open it.
      // This creates a clean "toggle" effect. Clicking an open menu will now just close it.
      if (!isAlreadyOpen) {
        modal.classList.remove("hidden"); // Show the correct modal
        navbarTop.style.height = "88vh"; // Expand the navbar
        // navbarTop.style.width = "88vw";
      } else if (!isAlreadyOpen && window.innerWidth <= 999) {
        modal.classList.remove("hidden");
        // navbarTop.style.height = "100vh";
      }
    });
  }

  // --- Attach the logic to each button/modal pair ---
  setupNavButton(hoverS, modalRessol, arrowS);
  setupNavButton(hoverR, modalResource, arrowR);
  setupNavButton(hoverP, modalRespop, arrowP);
  if (window.innerWidth <= 1249) {
    hoverP.addEventListener("click", () => {
      hoverP.classList.toggle("rotate-respon");
    });
    hoverR.addEventListener("click", () => {
      hoverR.classList.toggle("rotate-respon");
    });
    hoverS.addEventListener("click", () => {
      hoverS.classList.toggle("rotate-respon");
    });
  }
});
