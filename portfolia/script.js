function showMessage() {
  alert("Thanks for your interest! Let's connect 🚀");
}
function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if(name === "" || email === "") {
    alert("Please fill all fields!");
  } else {
    alert("Message sent successfully 🚀");
  }
}
function toggleDark() {
  document.body.classList.toggle("dark-mode");
}
