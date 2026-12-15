
const musicPlayer = document.getElementById("musicPlayer");
const introMusic = document.getElementById("introMusic");
const musicToggle = document.getElementById("musicToggle");
const musicStatus = document.getElementById("musicStatus");

introMusic.volume = 0.35;

function saveMusicState() {
    try {
        localStorage.setItem(
            "musicPlaying",
            JSON.stringify(!introMusic.paused)
        );

        localStorage.setItem(
            "musicTime",
            String(introMusic.currentTime)
        );
    } catch {
        return;
    }
}

function updateMusicPlayer() {
    const isPlaying = !introMusic.paused;

    musicPlayer.classList.toggle("playing", isPlaying);

    musicToggle.setAttribute(
        "aria-pressed",
        String(isPlaying)
    );

    musicToggle.setAttribute(
        "aria-label",
        isPlaying
            ? "إيقاف تتر الكبير أوي"
            : "تشغيل تتر الكبير أوي"
    );

    musicStatus.textContent = isPlaying
        ? "جاري التشغيل"
        : "شغّل التتر";
}

async function playMusic() {
    try {
        await introMusic.play();
    } catch {
        updateMusicPlayer();

        musicStatus.textContent =
            "اضغط للتشغيل";
    }
}

function toggleMusic() {
    if (introMusic.paused) {
        playMusic();
    } else {
        introMusic.pause();
    }
}

function restoreMusicState() {
    try {
        const savedTime = Number(
            localStorage.getItem("musicTime")
        ) || 0;

        const wasPlaying =
            localStorage.getItem("musicPlaying") === "true";

        function restorePosition() {
            if (
                Number.isFinite(introMusic.duration) &&
                introMusic.duration > 0
            ) {
                introMusic.currentTime =
                    savedTime % introMusic.duration;
            }
        }

        if (savedTime > 0) {
            if (introMusic.readyState >= 1) {
                restorePosition();
            } else {
                introMusic.addEventListener(
                    "loadedmetadata",
                    restorePosition,
                    { once: true }
                );

                introMusic.load();
            }
        }

        if (wasPlaying) {
            playMusic();
        }
    } catch {
        updateMusicPlayer();
    }
}

musicToggle.addEventListener("click", toggleMusic);

introMusic.addEventListener("play", () => {
    updateMusicPlayer();
    saveMusicState();
});

introMusic.addEventListener("pause", () => {
    updateMusicPlayer();
    saveMusicState();
});

introMusic.addEventListener("error", () => {
    musicPlayer.classList.remove("playing");

    musicToggle.setAttribute("aria-pressed", "false");

    musicStatus.textContent = "الصوت غير متاح";
});

window.addEventListener("pagehide", saveMusicState);

updateMusicPlayer();
restoreMusicState();
