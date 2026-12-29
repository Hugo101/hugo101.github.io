function modeToggle() {
  var element = document.body;
  element.classList.toggle("dark-mode");

  var modeIcon = document.getElementById("modeIcon");
  if (element.classList.contains("dark-mode")) {
    modeIcon.src = "icons/sun.svg";
    // Store dark mode preference in local storage
    localStorage.setItem("darkMode", "enabled");
  } else {
    modeIcon.src = "icons/moon-stars.svg";
    // Remove dark mode preference from local storage
    localStorage.removeItem("darkMode");
  }
}

// Function to check dark mode preference on page load
function checkDarkModePreference() {
  var darkModePreference = localStorage.getItem("darkMode");
  var element = document.body;
  var modeIcon = document.getElementById("modeIcon");

  if (darkModePreference === "enabled") {
    element.classList.add("dark-mode");
    modeIcon.src = "icons/sun.svg";
  } else {
    element.classList.remove("dark-mode");
    modeIcon.src = "icons/moon-stars.svg";
  }
}

// Check dark mode preference on page load
document.addEventListener("DOMContentLoaded", checkDarkModePreference);
