const THEME_STORAGE_KEY = "ametyto-theme";

function applyTheme(theme) {
    const selectedTheme = theme === "light" ? "light" : "dark";

    document.documentElement.dataset.theme = selectedTheme;

    localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);

    const themeButton = document.getElementById("theme-changer");

    if (themeButton) {
        themeButton.setAttribute(
            "aria-pressed",
            String(selectedTheme === "light")
        );
    }
}

const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

applyTheme(savedTheme === "light" ? "light" : "dark");

const themeButton = document.getElementById("theme-changer");

if (themeButton) {
    themeButton.addEventListener("click", () => {
        const currentTheme = document.documentElement.dataset.theme;

        applyTheme(currentTheme === "light" ? "dark" : "light");
    });
}
