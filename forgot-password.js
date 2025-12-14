function handleForgotPassword(e) {
  e.preventDefault();
  document.getElementById("forgotForm").style.display = "none";
  document.getElementById("successMessage").classList.add("active");
}
