function showSection(section) {
  document
    .querySelectorAll(".profile-main > .profile-card")
    .forEach((el) => (el.style.display = "none"));
  document
    .querySelectorAll(".nav-menu a")
    .forEach((el) => el.classList.remove("active"));

  const sectionMap = {
    courses: "coursesSection",
    certificates: "certificatesSection",
    settings: "settingsSection",
    security: "securitySection",
  };

  document.getElementById(sectionMap[section]).style.display = "block";
  event.target.classList.add("active");
}
