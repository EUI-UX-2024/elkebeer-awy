
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const header = document.querySelector(".header");

const favoriteButton = document.getElementById("favoriteCharacter");
const previousButton = document.getElementById("previousCharacter");
const nextButton = document.getElementById("nextCharacter");
const randomButton = document.getElementById("randomCharacterButton");

const relatedCharacters = document.getElementById("relatedCharacters");
const traitsGrid = document.getElementById("traitsGrid");
const toast = document.getElementById("toast");

let currentIndex = 0;
let toastTimeout;

function arabicNumber(number) {
    return Number(number).toLocaleString("ar-EG", {
        useGrouping: false
    });
}

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);

        return value === null
            ? fallback
            : JSON.parse(value);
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

let favoriteCharacters = readStorage("favoriteCharacters", []);

if (!Array.isArray(favoriteCharacters)) {
    favoriteCharacters = [];
}

function getSelectedCharacter() {
    const params = new URLSearchParams(window.location.search);

    const urlId = params.get("id");

    const storedId = readStorage(
        "selectedCharacterId",
        null
    );

    return characters.find(character =>
        character.id === urlId
    ) || characters.find(character =>
        character.id === storedId
    ) || characters[0];
}

function setText(id, value) {
    document.getElementById(id).textContent = value;
}

function renderCharacter(character) {
    currentIndex = characters.findIndex(item =>
        item.id === character.id
    );

    document.title = `${character.name} | الكبير أوي`;

    document.documentElement.style.setProperty(
        "--character-accent",
        character.color
    );

    document.body.style.setProperty(
        "--character-accent",
        character.color
    );

    setText("breadcrumbName", character.name);

    setText(
        "profileNumber",
        `بطاقة شخصية — ${arabicNumber(currentIndex + 1)}`
    );

    setText("characterName", character.name);
    setText("characterRole", character.role);
    setText("characterActor", character.actor);
    setText("characterBio", character.bio);
    setText("portraitLabel", character.name);

    setText("factsCharacterName", character.name);
    setText("factsDescription", character.bio);

    setText("factName", character.name);
    setText("factActor", character.actor);
    setText("factRole", character.role);

    const image = document.getElementById("characterImage");

    image.src = character.image;
    image.alt = character.name;

    setText(
        "characterCounter",
        `${arabicNumber(currentIndex + 1)} / ${arabicNumber(characters.length)}`
    );

    const tickerText =
        `${character.name} ✦ ${character.role} ✦ من أهل المزاريطة ✦ الكبير أوي ✦ `;

    document.getElementById("profileTicker").innerHTML = `
        <span>${tickerText.repeat(3)}</span>
        <span>${tickerText.repeat(3)}</span>
    `;

    renderTraits(character);
    renderRelatedCharacters(character);
    updateFavoriteButton();

    saveStorage("selectedCharacterId", character.id);
}

function renderTraits(character) {
    traitsGrid.innerHTML = character.traits.map(
        (trait, index) => `
            <article class="trait-card">

                <span class="trait-number">
                    ${arabicNumber(index + 1)}
                </span>

                <span class="trait-symbol"
                      aria-hidden="true">
                    ✦
                </span>

                <h3>${trait}</h3>

            </article>
        `
    ).join("");
}

function renderRelatedCharacters(character) {
    const otherCharacters = characters.filter(item =>
        item.id !== character.id
    ).slice(0, 4);

    relatedCharacters.innerHTML = otherCharacters.map(item => {
        const index = characters.findIndex(character =>
            character.id === item.id
        );

        return `
            <a href="character.html?id=${encodeURIComponent(item.id)}"
               class="character-card"
               data-character-id="${item.id}"
               style="--card-color: ${item.color}">

                <div class="character-image-wrapper">

                    <img src="${item.image}"
                         alt="${item.name}"
                         loading="lazy">

                    <span class="character-number">
                        ${arabicNumber(index + 1)}
                    </span>

                </div>

                <div class="character-info">

                    <div>
                        <h3>${item.name}</h3>
                        <p>${item.role}</p>
                    </div>

                    <span class="character-arrow">↖</span>

                </div>

            </a>
        `;
    }).join("");
}

function openCharacter(characterId) {
    const character = characters.find(item =>
        item.id === characterId
    );

    if (!character) {
        return;
    }

    saveStorage("selectedCharacterId", character.id);

    window.location.href =
        `character.html?id=${encodeURIComponent(character.id)}`;
}

function navigateCharacter(direction) {
    const newIndex = (
        currentIndex + direction + characters.length
    ) % characters.length;

    openCharacter(characters[newIndex].id);
}

previousButton.addEventListener("click", () => {
    navigateCharacter(-1);
});

nextButton.addEventListener("click", () => {
    navigateCharacter(1);
});

relatedCharacters.addEventListener("click", event => {
    const card = event.target.closest("[data-character-id]");

    if (card) {
        saveStorage(
            "selectedCharacterId",
            card.dataset.characterId
        );
    }
});

function showRandomCharacter() {
    const currentCharacter = characters[currentIndex];

    const availableCharacters = characters.filter(character =>
        character.id !== currentCharacter.id
    );

    if (!availableCharacters.length) {
        return;
    }

    const randomIndex = Math.floor(
        Math.random() * availableCharacters.length
    );

    openCharacter(availableCharacters[randomIndex].id);
}

randomButton.addEventListener("click", showRandomCharacter);

function updateFavoriteButton() {
    const character = characters[currentIndex];

    const isFavorite = favoriteCharacters.includes(
        character.id
    );

    favoriteButton.classList.toggle("saved", isFavorite);

    favoriteButton.setAttribute(
        "aria-pressed",
        String(isFavorite)
    );

    favoriteButton.textContent = isFavorite
        ? "♥ شخصيتي المفضلة"
        : "♡ شخصيتي المفضلة";
}

function toggleFavoriteCharacter() {
    const character = characters[currentIndex];

    const isFavorite = favoriteCharacters.includes(
        character.id
    );

    if (isFavorite) {
        favoriteCharacters = favoriteCharacters.filter(id =>
            id !== character.id
        );
    } else {
        favoriteCharacters.push(character.id);
    }

    const persisted = saveStorage(
        "favoriteCharacters",
        favoriteCharacters
    );

    updateFavoriteButton();

    if (!persisted) {
        showToast("تم التحديث مؤقتاً، التخزين غير متاح");
        return;
    }

    showToast(
        isFavorite
            ? "تم حذف الشخصية من المفضلة"
            : "تم حفظ الشخصية في المفضلة"
    );
}

favoriteButton.addEventListener(
    "click",
    toggleFavoriteCharacter
);

function showToast(message) {
    clearTimeout(toastTimeout);

    toast.textContent = message;
    toast.classList.add("visible");

    toastTimeout = setTimeout(() => {
        toast.classList.remove("visible");
    }, 2500);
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

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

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

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});

window.addEventListener("scroll", () => {
    header.classList.toggle(
        "scrolled",
        window.scrollY > 50
    );
}, {
    passive: true
});

function initializePage() {
    const character = getSelectedCharacter();

    renderCharacter(character);
}

initializePage();
