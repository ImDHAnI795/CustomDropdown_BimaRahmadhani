const dropdownBtn = document.getElementById("dropdownBtn");

const dropdownMenu = document.getElementById("dropdownMenu");

const selectedText = document.getElementById("selectedText");

const resultText = document.getElementById("resultText");

const searchInput = document.getElementById("searchInput");

const options = document.querySelectorAll(".option");

dropdownBtn.addEventListener("click", () => {
    dropdownMenu.classList.toggle("active");
});

options.forEach((option) => {
    option.addEventListener("click", () => {
        document
            .querySelectorAll(".option")
            .forEach((item) => item.classList.remove("selected"));

        option.classList.add("selected");

        selectedText.textContent = option.textContent;

        resultText.textContent = option.textContent;

        dropdownMenu.classList.remove("active");
    });
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".dropdown")) {
        dropdownMenu.classList.remove("active");
    }
});

searchInput.addEventListener("keyup", () => {
    const searchValue = searchInput.value.toLowerCase();

    document.querySelectorAll(".option").forEach((option) => {
        const text = option.textContent.toLowerCase();

        option.style.display = text.includes(searchValue) ? "block" : "none";
    });
});

let currentIndex = -1;

document.addEventListener("keydown", (event) => {
    const visibleOptions = [...document.querySelectorAll(".option")].filter(
        (item) => item.style.display !== "none",
    );

    if (!dropdownMenu.classList.contains("active")) return;

    if (event.key === "ArrowDown") {
        currentIndex++;

        if (currentIndex >= visibleOptions.length) {
            currentIndex = 0;
        }

        highlightOption(visibleOptions);
    }

    if (event.key === "ArrowUp") {
        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = visibleOptions.length - 1;
        }

        highlightOption(visibleOptions);
    }

    if (event.key === "Enter") {
        if (visibleOptions[currentIndex]) {
            visibleOptions[currentIndex].click();
        }
    }
});

function highlightOption(visibleOptions) {
    visibleOptions.forEach((item) => item.classList.remove("selected"));

    if (visibleOptions[currentIndex]) {
        visibleOptions[currentIndex].classList.add("selected");
    }
}
