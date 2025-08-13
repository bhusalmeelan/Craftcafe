// Contact form validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const formMsg = document.getElementById("formMsg");

  if (name.value && email.value && message.value) {
    formMsg.style.color = "green";
    formMsg.textContent = "Message sent successfully!";
  } else {
    formMsg.style.color = "red";
    formMsg.textContent = "Please fill out all fields.";
  }
});

// Image modal for gallery
function openModal(img) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modal-img");
  modalImg.src = img.src;
  modal.style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}
