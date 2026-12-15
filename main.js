
document.documentElement.classList.add("js-enabled");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const header = document.querySelector(".header");
const characterGrid = document.getElementById("characterGrid");
const seasonTabs = document.getElementById("seasonTabs");
const seasonFeature = document.getElementById("seasonFeature");
const episodeGrid = document.getElementById("episodeGrid");
const merchGrid = document.getElementById("merchGrid");
const randomButton = document.getElementById("randomButton");
const randomResult = document.getElementById("randomResult");
const villageMap = document.getElementById("villageMap");
const toast = document.getElementById("toast");

let previousRandomId = null;
let toastTimeout;

function arabicNumber(number) {
    return Number(number).toLocaleString("ar-EG", {
        useGrouping: false
    });
}

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch {
        return fallback;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch {
        return false;
    }
}

function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "فتح القائمة");
}

function toggleMenu() {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
    "aria-label",
    isOpen ? "إغلاق القائمة" : "فتح القائمة"
);
}

menuToggle.addEventListener("click", toggleMenu);

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("click", event => {
    if (!event.target.closest(".navbar")) {
        closeMenu();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

function handleScroll() {
    header.classList.toggle("scrolled", window.scrollY > 50);

    const sections = document.querySelectorAll("main section[id]");
    let currentSection = "home";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.id;
        }
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );
    });
}

window.addEventListener("scroll", handleScroll, {
    passive: true
});

function selectCharacter(characterId) {
    saveStorage("selectedCharacterId", characterId);
}

function renderCharacters() {
    characterGrid.innerHTML = characters.map((character, index) => `
        <a href="character.html?id=${encodeURIComponent(character.id)}"
           class="character-card reveal"
           data-character-id="${character.id}"
           style="--card-color: ${character.color}">

            <div class="character-image-wrapper">

                <img src="${character.image}"
                     alt="${character.name}"
                     loading="lazy">

                <span class="character-number">
                    ${arabicNumber(index + 1)}
                </span>

            </div>

            <div class="character-info">

                <div>
                    <h3>${character.name}</h3>
                    <p>${character.role}</p>
                </div>

                <span class="character-arrow">↖</span>

            </div>

        </a>
    `).join("");
}

characterGrid.addEventListener("click", event => {
    const card = event.target.closest("[data-character-id]");

    if (card) {
        selectCharacter(card.dataset.characterId);
    }
});

function renderSeasonTabs() {
    seasonTabs.innerHTML = seasons.map(season => `
        <button class="season-tab"
                data-season="${season.number}"
                aria-pressed="false">
            الموسم ${arabicNumber(season.number)}
        </button>
    `).join("");
}

function renderSeason(seasonNumber) {
    const season = seasons.find(item =>
        item.number === seasonNumber
    );

    if (!season) {
        return;
    }

    seasonTabs.querySelectorAll(".season-tab").forEach(tab => {
        const isActive = Number(tab.dataset.season) === seasonNumber;

        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-pressed", String(isActive));
    });

    seasonFeature.innerHTML = `
        <img src="${season.image}"
             alt="الموسم ${arabicNumber(season.number)}"
             loading="lazy">

        <div class="season-details">

            <span class="season-year">
                ${arabicNumber(season.year)}
            </span>

            <h3>
                الموسم ${arabicNumber(season.number)}
            </h3>

            <p>${season.description}</p>

            <span>كوميديا | مسلسل مصري</span>

        </div>
    `;

    renderEpisodes(seasonNumber);
}


function renderEpisodes(seasonNumber) {
    const season = seasons.find(item =>
        item.number === seasonNumber
    );

    if (!season) {
        return;
    }

    episodeGrid.innerHTML = Array.from(
        { length: 5 },
        (_, index) => `
            <button class="episode-card"
                    data-episode="${index + 1}"
                    data-season="${seasonNumber}"
                    aria-pressed="false">

                <div class="episode-thumbnail">
                    <img src="${season.image}"
                         alt=""
                         loading="lazy">

                    <span class="episode-index">
                        ${arabicNumber(index + 1)}
                    </span>
                </div>

                <div class="episode-caption">
                    <strong>
                        الحلقة ${arabicNumber(index + 1)}
                    </strong>

                    <span>
                        الموسم ${arabicNumber(seasonNumber)}
                    </span>
                </div>

            </button>
        `
    ).join("");
}


seasonTabs.addEventListener("click", event => {
    const tab = event.target.closest("[data-season]");

    if (tab) {
        renderSeason(Number(tab.dataset.season));
    }
});

episodeGrid.addEventListener("click", event => {
    const episode = event.target.closest(".episode-card");

    if (!episode) {
        return;
    }

    episodeGrid.querySelectorAll(".episode-card").forEach(card => {
        card.classList.remove("selected");
        card.setAttribute("aria-pressed", "false");
    });

    episode.classList.add("selected");
    episode.setAttribute("aria-pressed", "true");

    showToast(
        `اخترت الحلقة ${arabicNumber(episode.dataset.episode)} من الموسم ${arabicNumber(episode.dataset.season)}`
    );
});

function showRandomCharacter() {
    const availableCharacters = characters.filter(character =>
        character.id !== previousRandomId
    );

    const randomIndex = Math.floor(
        Math.random() * availableCharacters.length
    );

    const character = availableCharacters[randomIndex];

    previousRandomId = character.id;

    randomResult.innerHTML = `
        <img src="${character.image}"
             alt="${character.name}">

        <h3>${character.name}</h3>

        <a href="character.html?id=${encodeURIComponent(character.id)}"
           data-character-id="${character.id}">
            اعرف شخصيتك أكتر ↖
        </a>
    `;

    randomResult.style.backgroundColor = character.color;
    randomResult.style.color = "#29231D";


    randomResult.animate(
        [
            { opacity: 0.3, transform: "scale(0.95)" },
            { opacity: 1, transform: "scale(1)" }
        ],
        {
            duration: 400,
            easing: "ease-out"
        }
    );
}

randomButton.addEventListener("click", showRandomCharacter);

randomResult.addEventListener("click", event => {
    const link = event.target.closest("[data-character-id]");

    if (link) {
        selectCharacter(link.dataset.characterId);
    }
});

const mapAreas = document.querySelectorAll("area[data-location]");

mapAreas.forEach(area => {
    area.dataset.originalCoords = area.coords;

    area.addEventListener("click", event => {
        event.preventDefault();

        const location = locations[area.dataset.location];

        if (!location) {
            return;
        }

        document.getElementById("locationName").textContent =
            location.name;

        document.getElementById("locationDescription").textContent =
            location.description;

        if (window.innerWidth <= 992) {
            document.getElementById("locationInfo").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    });
});

function resizeImageMap() {
    const originalWidth = 1000;
    const originalHeight = 600;

    const scaleX = villageMap.clientWidth / originalWidth;
    const scaleY = villageMap.clientHeight / originalHeight;

    mapAreas.forEach(area => {
        const originalCoords = area.dataset.originalCoords
            .split(",")
            .map(Number);

        const scaledCoords = originalCoords.map((coordinate, index) =>
            Math.round(coordinate * (index % 2 === 0 ? scaleX : scaleY))
        );

        area.coords = scaledCoords.join(",");
    });
}

villageMap.addEventListener("load", resizeImageMap);

window.addEventListener("resize", () => {
    resizeImageMap();

    if (window.innerWidth > 768) {
        closeMenu();
    }
});

let favoriteProducts = readStorage("favoriteProducts", []);

if (!Array.isArray(favoriteProducts)) {
    favoriteProducts = [];
}

function renderProducts() {
    merchGrid.innerHTML = products.map(product => {
        const isSaved = favoriteProducts.includes(product.id);

        return `
            <article class="product-card reveal">

                <div class="product-image">
                    <img src="${product.image}"
                         alt="${product.name}"
                         loading="lazy">
                </div>

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p>
                        ${arabicNumber(product.price)} جنيه
                    </p>

                    <button class="favorite-button ${isSaved ? "saved" : ""}"
                            data-product-id="${product.id}"
                            aria-pressed="${isSaved}">
                        ${isSaved ? "تم الحفظ" : "احفظ في المفضلة"}
                    </button>

                </div>

            </article>
        `;
    }).join("");
}

function toggleFavorite(productId, button) {
    const isSaved = favoriteProducts.includes(productId);

    if (isSaved) {
        favoriteProducts = favoriteProducts.filter(id =>
            id !== productId
        );
    } else {
        favoriteProducts.push(productId);
    }

    const persisted = saveStorage(
        "favoriteProducts",
        favoriteProducts
    );

    button.classList.toggle("saved", !isSaved);
    button.setAttribute("aria-pressed", String(!isSaved));

    button.textContent = isSaved
        ? "احفظ في المفضلة"
        : "تم الحفظ";

    if (!persisted) {
        showToast("تم التحديث مؤقتاً، التخزين غير متاح");
        return;
    }

    showToast(
        isSaved
            ? "تم الحذف من المفضلة"
            : "تم الحفظ في المفضلة"
    );
}

merchGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-product-id]");

    if (button) {
        toggleFavorite(button.dataset.productId, button);
    }
});

function showToast(message) {
    clearTimeout(toastTimeout);

    toast.textContent = message;
    toast.classList.add("visible");

    toastTimeout = setTimeout(() => {
        toast.classList.remove("visible");
    }, 2500);
}

function initializeRevealAnimations() {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
        elements.forEach(element =>
            element.classList.add("visible")
        );

        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    elements.forEach(element => observer.observe(element));
}

function initializePage() {
    renderCharacters();
    renderSeasonTabs();
    renderSeason(1);
    renderProducts();
    initializeRevealAnimations();
    handleScroll();

    if (villageMap.complete) {
        resizeImageMap();
    }
}

initializePage();
