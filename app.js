
// =================================
// FRENZO - MAIN JAVASCRIPT
// =================================

console.log("Frenzo App Started!");

// App configuration
const Frenzo = {
  name: "Frenzo",
  version: "1.0.0",
  tagline: "Connect Beyond Boundaries"
};

// App initialization
document.addEventListener("DOMContentLoaded", () => {
  console.log("Frenzo is ready!");

  showWelcome();
});

// Welcome screen
function showWelcome() {
  const app = document.getElementById("app");

  if (!app) return;

  app.innerHTML = `
    <h2>Welcome to Frenzo 💙</h2>
    <p>Connect • Share • Grow</p>
    <p style="margin-top:15px;">
      Your social world starts here.
    </p>
  `;
}
