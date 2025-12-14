function toggleCurriculum(element) {
  const content = element.nextElementSibling;
  const icon = element.querySelector("i");

  content.classList.toggle("active");

  if (content.classList.contains("active")) {
    icon.style.transform = "rotate(180deg)";
  } else {
    icon.style.transform = "rotate(0deg)";
  }
}
