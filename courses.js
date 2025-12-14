// Course data structure
const coursesData = [
  {
    category: "production",
    level: "beginner",
    duration: "medium",
    type: "formation",
    title: "Professional Video Production",
    description:
      "Master the fundamentals of video production from pre-production planning to final delivery. Learn camera operation, lighting techniques, audio recording, and professional workflow management.",
    weeks: "12 weeks",
    price: "$599",
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=600",
    badge: "popular",
  },
  {
    category: "editing",
    level: "intermediate",
    duration: "medium",
    type: "formation",
    title: "Advanced Video Editing with Premiere Pro",
    description:
      "Learn advanced editing techniques and workflows with Adobe Premiere Pro. Master timeline editing, effects, transitions, and professional post-production techniques.",
    weeks: "10 weeks",
    price: "$499",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600",
    badge: "new",
  },
  {
    category: "photography",
    level: "beginner",
    duration: "short",
    type: "periodical",
    title: "Digital Photography Fundamentals",
    description:
      "Start your photography journey with essential techniques and camera skills. Learn composition, exposure, and basic post-processing.",
    weeks: "4 weeks",
    price: "$299",
    image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=600",
    badge: "",
  },
  {
    category: "animation",
    level: "intermediate",
    duration: "long",
    type: "formation",
    title: "Motion Graphics & Animation",
    description:
      "Create stunning motion graphics and animations using After Effects. Learn keyframing, expressions, and advanced animation techniques.",
    weeks: "16 weeks",
    price: "$699",
    image: "https://images.unsplash.com/photo-1551731409-43eb3e517a1a?w=600",
    badge: "popular",
  },
  {
    category: "audio",
    level: "beginner",
    duration: "medium",
    type: "periodical",
    title: "Sound Design & Audio Production",
    description:
      "Master audio recording, mixing, and sound design for various media. Learn Pro Tools, sound editing, and audio post-production.",
    weeks: "8 weeks",
    price: "$449",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600",
    badge: "",
  },
  {
    category: "documentary",
    level: "advanced",
    duration: "long",
    type: "formation",
    title: "Documentary Filmmaking Masterclass",
    description:
      "Tell compelling stories through documentary production and storytelling. Learn research, interviewing, and documentary editing techniques.",
    weeks: "20 weeks",
    price: "$799",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600",
    badge: "",
  },
  {
    category: "editing",
    level: "advanced",
    duration: "medium",
    type: "periodical",
    title: "Professional Color Grading",
    description:
      "Advanced color grading techniques using DaVinci Resolve. Master color correction, grading workflows, and cinema-quality looks.",
    weeks: "8 weeks",
    price: "$549",
    image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600",
    badge: "new",
  },
  {
    category: "production",
    level: "intermediate",
    duration: "short",
    type: "formation",
    title: "Cinematography Essentials",
    description:
      "Learn camera operation, lighting, and composition for cinematic visuals. Master professional cinematography techniques.",
    weeks: "6 weeks",
    price: "$529",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    badge: "popular",
  },
  {
    category: "photography",
    level: "advanced",
    duration: "medium",
    type: "periodical",
    title: "Portrait & Studio Photography",
    description:
      "Master portrait photography techniques and studio lighting setups. Learn professional portrait and commercial photography.",
    weeks: "10 weeks",
    price: "$649",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600",
    badge: "",
  },
];

// Get DOM elements
const gridView = document.getElementById("gridView");
const listView = document.getElementById("listView");
const gridViewBtn = document.getElementById("gridViewBtn");
const listViewBtn = document.getElementById("listViewBtn");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const levelFilter = document.getElementById("levelFilter");
const durationFilter = document.getElementById("durationFilter");
const typeFilter = document.getElementById("typeFilter");
const sortSelect = document.getElementById("sortSelect");
const resultsCount = document.getElementById("resultsCount");

// View toggle functionality
gridViewBtn.addEventListener("click", () => {
  gridView.classList.remove("hidden");
  listView.classList.add("hidden");
  gridViewBtn.classList.add("active");
  listViewBtn.classList.remove("active");
});

listViewBtn.addEventListener("click", () => {
  gridView.classList.add("hidden");
  listView.classList.remove("hidden");
  listViewBtn.classList.add("active");
  gridViewBtn.classList.remove("active");
  renderListView();
});

// Render list view
function renderListView() {
  const visibleCards = Array.from(
    gridView.querySelectorAll(".course-card-grid")
  ).filter((card) => {
    return card.style.display !== "none";
  });

  listView.innerHTML = "";

  visibleCards.forEach((card) => {
    const data = coursesData.find(
      (c) => c.title === card.querySelector(".course-title").textContent
    );
    if (!data) return;

    const badgeHTML = data.badge
      ? `<span class="course-badge ${
          data.badge === "popular" ? "popular" : ""
        }">${data.badge === "popular" ? "Popular" : "New"}</span>`
      : "";
    const categoryType =
      data.category.charAt(0).toUpperCase() +
      data.category.slice(1) +
      " • " +
      (data.type.charAt(0).toUpperCase() + data.type.slice(1));

    const listCard = document.createElement("div");
    listCard.className = "course-card-list";
    listCard.innerHTML = `
                  <div class="course-image">
                      <img src="${data.image}" alt="${data.title}">
                      ${badgeHTML}
                  </div>
                  <div class="course-content">
                      <div class="course-category">${categoryType}</div>
                      <h3 class="course-title">${data.title}</h3>
                      <p class="course-description">${data.description}</p>
                      <div class="course-meta">
                          <span><i class="fas fa-clock"></i> ${
                            data.weeks
                          }</span>
                          <span><i class="fas fa-signal"></i> ${
                            data.level.charAt(0).toUpperCase() +
                            data.level.slice(1)
                          }</span>
                      </div>
                      <div class="course-footer">
                          <div class="course-price">${data.price}</div>
                          <a href="./course-detail.html" class="course-btn">Enroll Now</a>
                      </div>
                  </div>
              `;
    listView.appendChild(listCard);
  });
}

// Filter functionality
function filterCourses() {
  const searchTerm = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const level = levelFilter.value;
  const duration = durationFilter.value;
  const type = typeFilter.value;

  const cards = gridView.querySelectorAll(".course-card-grid");
  let visibleCount = 0;

  cards.forEach((card) => {
    const cardCategory = card.dataset.category;
    const cardLevel = card.dataset.level;
    const cardDuration = card.dataset.duration;
    const cardType = card.dataset.type;
    const title = card.querySelector(".course-title").textContent.toLowerCase();
    const description = card
      .querySelector(".course-description")
      .textContent.toLowerCase();

    const matchesSearch =
      title.includes(searchTerm) || description.includes(searchTerm);
    const matchesCategory = category === "all" || cardCategory === category;
    const matchesLevel = level === "all" || cardLevel === level;
    const matchesDuration = duration === "all" || cardDuration === duration;
    const matchesType = type === "all" || cardType === type;

    if (
      matchesSearch &&
      matchesCategory &&
      matchesLevel &&
      matchesDuration &&
      matchesType
    ) {
      card.style.display = "";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  resultsCount.textContent = visibleCount;

  // Update list view if it's active
  if (!listView.classList.contains("hidden")) {
    renderListView();
  }
}

// Sort functionality
function sortCourses() {
  const sortBy = sortSelect.value;
  const cards = Array.from(gridView.querySelectorAll(".course-card-grid"));

  cards.sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        const priceA = parseInt(
          a.querySelector(".course-price").textContent.replace(",", "")
        );
        const priceB = parseInt(
          b.querySelector(".course-price").textContent.replace(",", "")
        );
        return priceA - priceB;
      case "price-high":
        const priceA2 = parseInt(
          a.querySelector(".course-price").textContent.replace(",", "")
        );
        const priceB2 = parseInt(
          b.querySelector(".course-price").textContent.replace(",", "")
        );
        return priceB2 - priceA2;
      case "duration":
        const durationA = parseInt(
          a.querySelector(".course-meta span").textContent
        );
        const durationB = parseInt(
          b.querySelector(".course-meta span").textContent
        );
        return durationA - durationB;
      case "popular":
        const hasPopularA = a.querySelector(".course-badge.popular") ? 1 : 0;
        const hasPopularB = b.querySelector(".course-badge.popular") ? 1 : 0;
        return hasPopularB - hasPopularA;
      case "newest":
        const hasNewA = a.querySelector(".course-badge:not(.popular)") ? 1 : 0;
        const hasNewB = b.querySelector(".course-badge:not(.popular)") ? 1 : 0;
        return hasNewB - hasNewA;
      default:
        return 0;
    }
  });

  cards.forEach((card) => gridView.appendChild(card));

  if (!listView.classList.contains("hidden")) {
    renderListView();
  }
}

// Event listeners
searchInput.addEventListener("input", filterCourses);
categoryFilter.addEventListener("change", filterCourses);
levelFilter.addEventListener("change", filterCourses);
durationFilter.addEventListener("change", filterCourses);
typeFilter.addEventListener("change", filterCourses);
sortSelect.addEventListener("change", sortCourses);

// Initial count
resultsCount.textContent =
  gridView.querySelectorAll(".course-card-grid").length;
