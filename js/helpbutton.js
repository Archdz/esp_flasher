  const popup = document.getElementById("helpPopup");
  const btn = document.getElementById("helpBtn");
  const span = document.querySelector(".popup .close");


// Open popup when button is clicked
btn.onclick = () => {
  popup.style.display = "block";
};

// Close when X is clicked
span.onclick = () => {
  popup.style.display = "none";
};

// Close when clicking outside the popup
window.onclick = (event) => {
  if (event.target == popup) {
    popup.style.display = "none";
  }
};