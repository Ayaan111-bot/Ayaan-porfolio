const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

function closeMenu() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const workGrid = document.querySelector("[data-work-grid]");
const workStatus = document.querySelector("[data-work-status]");
const workFilters = document.querySelectorAll("[data-work-filter]");
const workCategories = {
  architecture: "Architecture",
  interiors: "Interiors",
  cafe: "Cafes & food",
  hospitality: "Hospitality",
  wellness: "Wellness",
  other: "Other"
};
let workItems = [];
let activeWorkFilter = "all";

function createWorkCard(item) {
  const card = document.createElement("article");
  card.className = "work-card";

  const media = document.createElement("div");
  media.className = "work-card-media";

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.title;
  image.loading = "lazy";
  media.append(image);

  const type = document.createElement("span");
  type.className = "work-card-type";
  type.textContent = item.type === "reel" ? "Reel" : "Photo";
  media.append(type);

  const copy = document.createElement("div");
  copy.className = "work-card-copy";

  const category = document.createElement("p");
  category.className = "work-card-category";
  category.textContent = workCategories[item.category];
  copy.append(category);

  const title = document.createElement("h3");
  title.textContent = item.title;
  copy.append(title);

  if (item.caption) {
    const caption = document.createElement("p");
    caption.className = "work-card-caption";
    caption.textContent = item.caption;
    copy.append(caption);
  }

  const action = document.createElement("a");
  action.className = "work-card-action";
  action.href = item.type === "reel" ? item.url : item.image;
  action.target = "_blank";
  action.rel = "noopener noreferrer";
  action.textContent = item.type === "reel" ? "Watch reel ↗" : "View photo ↗";
  copy.append(action);

  card.append(media, copy);
  return card;
}

function renderWorkGallery() {
  const visibleItems = workItems.filter((item) =>
    activeWorkFilter === "all" || item.type === activeWorkFilter
  );
  workGrid.replaceChildren(...visibleItems.map(createWorkCard));
  workStatus.hidden = visibleItems.length > 0;
  workStatus.textContent = workItems.length === 0
    ? "Your gallery is ready. Add your first Reel or photo from the creator dashboard."
    : "No work in this category yet.";
}

function validateWorkItems(items) {
  if (!Array.isArray(items)) {
    throw new Error("The work gallery data must be a list.");
  }

  const allowedTypes = new Set(["reel", "photo"]);
  const allowedCategories = new Set(Object.keys(workCategories));

  return items.map((item, index) => {
    const mediaDirectory = new URL("assets/work/", document.baseURI);
    let imageUrl;
    try {
      imageUrl = new URL(item && item.image, document.baseURI);
    } catch {
      throw new Error(`Work item ${index + 1} needs a valid photo or Reel cover.`);
    }

    if (
      !item ||
      typeof item.title !== "string" ||
      item.title.trim() === "" ||
      !allowedTypes.has(item.type) ||
      !allowedCategories.has(item.category) ||
      typeof item.image !== "string" ||
      imageUrl.origin !== mediaDirectory.origin ||
      !imageUrl.pathname.startsWith(mediaDirectory.pathname) ||
      imageUrl.search !== "" ||
      imageUrl.hash !== "" ||
      (item.caption !== undefined && typeof item.caption !== "string")
    ) {
      throw new Error(`Work item ${index + 1} has missing or invalid fields.`);
    }

    if (item.type === "reel") {
      let reelUrl;
      try {
        reelUrl = new URL(item.url);
      } catch {
        throw new Error(`Work item ${index + 1} needs a valid Reel link.`);
      }
      const allowedHosts = new Set([
        "instagram.com",
        "www.instagram.com",
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "youtu.be"
      ]);
      if (reelUrl.protocol !== "https:" || !allowedHosts.has(reelUrl.hostname.toLowerCase())) {
        throw new Error(`Work item ${index + 1} needs a public Instagram or YouTube link.`);
      }
    }

    return item;
  });
}

if (workGrid && workStatus) {
  workFilters.forEach((button) => {
    button.addEventListener("click", () => {
      activeWorkFilter = button.dataset.workFilter;
      workFilters.forEach((filter) => {
        filter.setAttribute("aria-pressed", String(filter === button));
      });
      renderWorkGallery();
    });
  });

  fetch("data/work.json", { cache: "no-cache" })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Gallery request failed with status ${response.status}.`);
      }
      return response.json();
    })
    .then((items) => {
      workItems = validateWorkItems(items);
      renderWorkGallery();
    })
    .catch((error) => {
      console.error("Could not load the work gallery.", error);
      workStatus.textContent = "The work gallery could not load. Please refresh the page.";
    });
}
