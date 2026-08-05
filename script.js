const destinations = [
  {
    name: "Sidi Bou Said",
    location: "Tunis Governorate",
    description: "A cliffside village of white walls, blue doors, jasmine terraces, and sweeping views across the Gulf of Tunis.",
    image: "https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?auto=format&fit=crop&w=1200&h=900&q=85",
    coordinates: [36.8687, 10.3417],
    type: "coast"
  },
  {
    name: "Carthage",
    location: "Tunis Governorate",
    description: "Walk through the remains of a legendary Phoenician and Roman city overlooking the Mediterranean.",
    image: "https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?auto=format&fit=crop&w=1000&q=85",
    coordinates: [36.8528, 10.3233],
    type: "heritage"
  },
  {
    name: "El Jem Amphitheatre",
    location: "Mahdia Governorate",
    description: "One of the world's grandest Roman amphitheatres, rising with cinematic drama from the plains of central Tunisia.",
    image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1000&q=85",
    coordinates: [35.2964, 10.7069],
    type: "heritage"
  },
  {
    name: "Sahara Desert",
    location: "Kebili & Tataouine",
    description: "Golden dunes, troglodyte villages, palm oases, and a night sky that seems to stretch forever.",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85",
    coordinates: [32.934, 9.064],
    type: "nature"
  },
  {
    name: "Djerba Island",
    location: "Medenine Governorate",
    description: "An island escape shaped by sandy beaches, whitewashed villages, artisan workshops, and centuries of coexistence.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85",
    coordinates: [33.8076, 10.8451],
    type: "coast"
  },
  {
    name: "Kairouan",
    location: "Kairouan Governorate",
    description: "A spiritual and architectural landmark celebrated for its Great Mosque, medina, carpets, and traditional sweets.",
    image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1200&h=900&q=85",
    coordinates: [35.6781, 10.0963],
    type: "heritage"
  },
  {
    name: "Tozeur",
    location: "Tozeur Governorate",
    description: "A lush oasis city with geometric brickwork, date palms, desert canyons, and gateways to surreal salt flats.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
    coordinates: [33.9197, 8.1335],
    type: "nature"
  },
  {
    name: "Bizerte",
    location: "Bizerte Governorate",
    description: "A northern port where a colorful old harbor, historic kasbah, green hills, and wild beaches meet.",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85",
    coordinates: [37.2746, 9.8739],
    type: "coast"
  },
  {
    name: "Hammamet",
    location: "Nabeul Governorate",
    description: "A garden resort known for citrus groves, a sea-facing medina, golden beaches, and relaxed coastal elegance.",
    image: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?auto=format&fit=crop&w=1000&q=85",
    coordinates: [36.4001, 10.6168],
    type: "coast"
  },
  {
    name: "Dougga",
    location: "Béja Governorate",
    description: "A remarkably complete Roman city set among rolling northern hills, with temples, baths, and a hilltop theatre.",
    image: "https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?auto=format&fit=crop&w=1000&h=1100&q=85",
    coordinates: [36.423, 9.2203],
    type: "heritage"
  }
];

const governorates = [
  { name: "Ariana", capital: "Ariana", population: "576,000", attractions: "Ennahli Park, Borj Louzir, Raoued coast" },
  { name: "Béja", capital: "Béja", population: "303,000", attractions: "Dougga, Testour, Béja medina" },
  { name: "Ben Arous", capital: "Ben Arous", population: "713,000", attractions: "Boukornine National Park, Radès, Mornag vineyards" },
  { name: "Bizerte", capital: "Bizerte", population: "568,000", attractions: "Old Port, Ichkeul National Park, Cap Angela" },
  { name: "Gabès", capital: "Gabès", population: "375,000", attractions: "Gabès oasis, Matmata, Chenini oasis" },
  { name: "Gafsa", capital: "Gafsa", population: "338,000", attractions: "Roman pools, Orbata mountains, Métlaoui" },
  { name: "Jendouba", capital: "Jendouba", population: "402,000", attractions: "Aïn Draham, Tabarka, Bulla Regia" },
  { name: "Kairouan", capital: "Kairouan", population: "571,000", attractions: "Great Mosque, Medina, Aghlabid Basins" },
  { name: "Kasserine", capital: "Kasserine", population: "469,000", attractions: "Sbeitla, Mount Chambi, Haïdra" },
  { name: "Kebili", capital: "Kebili", population: "157,000", attractions: "Douz, Grand Erg Oriental, Ksar Ghilane" },
  { name: "Kef", capital: "El Kef", population: "243,000", attractions: "Kasbah of El Kef, Jugurtha Tableland, Makthar" },
  { name: "Mahdia", capital: "Mahdia", population: "411,000", attractions: "El Jem, Mahdia medina, Cap Africa" },
  { name: "Manouba", capital: "Manouba", population: "418,000", attractions: "Kobbet El Nhas, Oued Ellil, Tebourba" },
  { name: "Medenine", capital: "Medenine", population: "480,000", attractions: "Djerba, Zarzis, Ksar Medenine" },
  { name: "Monastir", capital: "Monastir", population: "548,000", attractions: "Ribat of Monastir, Bourguiba Mausoleum, marina" },
  { name: "Nabeul", capital: "Nabeul", population: "788,000", attractions: "Hammamet, Kelibia, Kerkouane" },
  { name: "Sfax", capital: "Sfax", population: "955,000", attractions: "Sfax medina, Kerkennah Islands, Dar Jellouli" },
  { name: "Sidi Bouzid", capital: "Sidi Bouzid", population: "430,000", attractions: "Bouhedma National Park, Menzel Bouzaiane" },
  { name: "Siliana", capital: "Siliana", population: "224,000", attractions: "Makthar, Zama, Kesra village" },
  { name: "Sousse", capital: "Sousse", population: "674,000", attractions: "Sousse medina, Port El Kantaoui, Ribat" },
  { name: "Tataouine", capital: "Tataouine", population: "149,000", attractions: "Chenini, Ksar Ouled Soltane, Douiret" },
  { name: "Tozeur", capital: "Tozeur", population: "108,000", attractions: "Chott el Djerid, Chebika, Ong Jemel" },
  { name: "Tunis", capital: "Tunis", population: "1,056,000", attractions: "Medina of Tunis, Carthage, Sidi Bou Said" },
  { name: "Zaghouan", capital: "Zaghouan", population: "177,000", attractions: "Temple of Water, Roman aqueduct, Djebel Zaghouan" }
];

const destinationGrid = document.getElementById("destinations-grid");
const governoratesGrid = document.getElementById("governorates-grid");
const governorateSearch = document.getElementById("governorate-search");
const governorateCount = document.getElementById("governorate-count");
const header = document.getElementById("site-header");
const backToTop = document.getElementById("back-to-top");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const themeToggle = document.getElementById("theme-toggle");

function renderDestinations() {
  destinationGrid.innerHTML = destinations.map((destination, index) => `
    <article class="destination-card reveal" tabindex="0" aria-label="${destination.name}, ${destination.location}">
      <img src="${destination.image}" alt="Travel view representing ${destination.name}" loading="lazy">
      <span class="destination-index">${String(index + 1).padStart(2, "0")}</span>
      <div class="destination-content">
        <p class="location"><i class="fa-solid fa-location-dot"></i>${destination.location}</p>
        <h3>${destination.name}</h3>
        <p class="description">${destination.description}</p>
      </div>
    </article>
  `).join("");
}

function renderGovernorates(items) {
  governorateCount.textContent = `${items.length} ${items.length === 1 ? "region" : "regions"}`;

  if (!items.length) {
    governoratesGrid.innerHTML = `<div class="empty-state"><i class="fa-regular fa-compass"></i>No governorates match that search. Try another place or attraction.</div>`;
    return;
  }

  governoratesGrid.innerHTML = items.map((governorate) => {
    const originalIndex = governorates.findIndex((item) => item.name === governorate.name) + 1;
    return `
      <article class="governorate-card reveal visible">
        <div class="governorate-top">
          <div><span class="governorate-number">${String(originalIndex).padStart(2, "0")}</span><h3>${governorate.name}</h3></div>
          <i class="fa-regular fa-compass" aria-hidden="true"></i>
        </div>
        <p class="capital"><i class="fa-solid fa-location-dot"></i> Capital: ${governorate.capital}</p>
        <dl>
          <div><dt>Population</dt><dd>Approx. ${governorate.population}</dd></div>
          <div><dt>Highlights</dt><dd>${governorate.attractions}</dd></div>
        </dl>
      </article>
    `;
  }).join("");
}

function initMap() {
  if (!window.L) return;

  const map = L.map("tunisia-map", {
    scrollWheelZoom: false,
    zoomControl: false
  }).setView([34.3, 9.5], 6);

  L.control.zoom({ position: "topright" }).addTo(map);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  const iconByType = {
    heritage: "fa-landmark",
    coast: "fa-umbrella-beach",
    nature: "fa-mountain-sun"
  };

  destinations.forEach((destination) => {
    const markerIcon = L.divIcon({
      className: "",
      html: `<div class="map-marker"><i class="fa-solid ${iconByType[destination.type]}"></i></div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -34]
    });

    L.marker(destination.coordinates, { icon: markerIcon })
      .addTo(map)
      .bindPopup(`<strong>${destination.name}</strong><span>${destination.location}<br>${destination.description}</span>`);
  });
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal:not(.visible)");
  const observer = new IntersectionObserver((entries, revealObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -50px" });

  elements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 5, 4) * 65}ms`;
    observer.observe(element);
  });
}

function setupNavigation() {
  const links = navLinks.querySelectorAll("a");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("no-scroll", isOpen);
  });

  links.forEach((link) => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  }));

  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-35% 0px -58%", threshold: 0 });

  sections.forEach((section) => sectionObserver.observe(section));
}

function setupTheme() {
  const storedTheme = localStorage.getItem("discover-tunisia-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  setTheme(storedTheme || preferredTheme);

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("discover-tunisia-theme", nextTheme);
  });
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.innerHTML = `<i class="fa-solid ${isDark ? "fa-sun" : "fa-moon"}" aria-hidden="true"></i>`;
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
}

function setupGallery() {
  const galleryItems = [...document.querySelectorAll(".gallery-item")];
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeButton = lightbox.querySelector(".lightbox-close");
  let activeIndex = 0;

  function showImage(index) {
    activeIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeIndex];
    const image = item.querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = item.dataset.title;
  }

  function openLightbox(index) {
    showImage(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    galleryItems[activeIndex].focus();
  }

  galleryItems.forEach((item, index) => item.addEventListener("click", () => openLightbox(index)));
  closeButton.addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showImage(activeIndex - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showImage(activeIndex + 1));
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(activeIndex - 1);
    if (event.key === "ArrowRight") showImage(activeIndex + 1);
  });
}

function setupCounters() {
  const counters = document.querySelectorAll("[data-count]");
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = Number(element.dataset.count);
      const suffix = element.dataset.suffix;
      const decimalPlaces = Number.isInteger(target) ? 0 : 1;
      const duration = 1400;
      const start = performance.now();

      function updateCounter(timestamp) {
        const progress = Math.min((timestamp - start) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const current = target * easedProgress;
        element.textContent = `${current.toLocaleString("en-US", { minimumFractionDigits: decimalPlaces, maximumFractionDigits: decimalPlaces })}${suffix}`;
        if (progress < 1) requestAnimationFrame(updateCounter);
      }

      requestAnimationFrame(updateCounter);
      observer.unobserve(element);
    });
  }, { threshold: 0.7 });

  counters.forEach((counter) => counterObserver.observe(counter));
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const submitButton = form.querySelector(".submit-button");

  form.querySelectorAll("input[required], textarea[required]").forEach((field) => {
    field.addEventListener("input", () => field.closest(".form-field").classList.remove("invalid"));
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    status.className = "form-status";

    let isValid = true;
    form.querySelectorAll("input[required], textarea[required]").forEach((field) => {
      const fieldIsValid = field.checkValidity();
      field.closest(".form-field").classList.toggle("invalid", !fieldIsValid);
      if (!fieldIsValid) isValid = false;
    });

    if (!isValid) {
      status.textContent = "Please check the highlighted fields.";
      status.classList.add("error");
      form.querySelector(".invalid input, .invalid textarea")?.focus();
      return;
    }

    submitButton.classList.add("is-loading");
    submitButton.querySelector("span").textContent = "Sending...";

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      });

      if (!response.ok) throw new Error("Submission failed");

      form.reset();
      status.textContent = "Thank you! Your message has been sent successfully.";
      status.classList.add("success");
    } catch (error) {
      status.textContent = "We could not send your message. Please try again shortly.";
      status.classList.add("error");
    } finally {
      submitButton.classList.remove("is-loading");
      submitButton.querySelector("span").textContent = "Send Message";
    }
  });
}

function handleScroll() {
  const scrolled = window.scrollY > 30;
  header.classList.toggle("scrolled", scrolled);
  backToTop.classList.toggle("visible", window.scrollY > 650);
}

governorateSearch.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLocaleLowerCase();
  const filteredGovernorates = governorates.filter((governorate) =>
    [governorate.name, governorate.capital, governorate.attractions]
      .some((value) => value.toLocaleLowerCase().includes(query))
  );
  renderGovernorates(filteredGovernorates);
});

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", handleScroll, { passive: true });

renderDestinations();
renderGovernorates(governorates);
setupTheme();
setupNavigation();
setupRevealAnimations();
setupGallery();
setupCounters();
setupContactForm();
initMap();
handleScroll();
document.getElementById("current-year").textContent = new Date().getFullYear();