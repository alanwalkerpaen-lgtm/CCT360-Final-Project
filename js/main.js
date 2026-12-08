
const savedPhotos = new Set(
    JSON.parse(localStorage.getItem("savedPhotos") || "[]")
);

const themeButton = document.getElementById("theme-toggle");
const savedCount = document.getElementById("saved-count");
const photoList = document.getElementById("photo-list");

/* Update the website theme */
function updateTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);

    themeButton.textContent =
        theme === "dark" ? "Light mode" : "Dark mode";

    themeButton.setAttribute(
        "aria-pressed",
        String(theme === "dark")
    );

    localStorage.setItem("theme", theme);
}

/* Switch between light and dark mode */
function toggleTheme() {
    const currentTheme =
        document.documentElement.getAttribute("data-bs-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    updateTheme(newTheme);
}

updateTheme(localStorage.getItem("theme") || "light");

themeButton.addEventListener("click", toggleTheme);


/* Update the saved photo counter */
function updateSavedCount() {
    savedCount.textContent = savedPhotos.size;

    localStorage.setItem(
        "savedPhotos",
        JSON.stringify([...savedPhotos])
    );
}


/* Update the appearance of a save button */
function updateSaveButton(button, id) {
    const isSaved = savedPhotos.has(id);

    button.textContent = isSaved ? "Saved" : "Save";
    button.classList.toggle("saved", isSaved);

    button.setAttribute(
        "aria-pressed",
        String(isSaved)
    );
}


/* Save or remove a photograph */
function toggleSave(id, button) {
    if (savedPhotos.has(id)) {
        savedPhotos.delete(id);
    } else {
        savedPhotos.add(id);
    }

    updateSaveButton(button, id);
    updateSavedCount();
}


/* Create photo cards from the data array */
function renderPhotos() {
    if (!photoList) {
        return;
    }

    photoList.innerHTML = "";

    photos.forEach((photo) => {
        const column = document.createElement("div");

        column.className = "col-12 md:col-6 lg:col-4";

        column.innerHTML = `
            <article class="card photo-card">

                <img class="card-img-top"
                    src="${photo.image}"
                    alt="${photo.alt}">

                <div class="card-body">

                    <p class="card-category">
                        ${photo.category}
                    </p>

                    <h3 class="card-title">
                        ${photo.title}
                    </h3>

                    <p class="card-text">
                        ${photo.description}
                    </p>

                    <div class="card-actions">

                        <a class="btn-solid theme-primary"
                            href="detail.html?id=${photo.id}">
                            Details
                        </a>

                        <button class="btn-outline theme-primary save-button"
                            type="button"
                            aria-pressed="false">
                            Save
                        </button>

                    </div>

                </div>

            </article>
        `;

        const saveButton = column.querySelector(".save-button");

        updateSaveButton(saveButton, photo.id);

        // Handle clicks on the save button.
        saveButton.addEventListener("click", () => {
            toggleSave(photo.id, saveButton);
        });

        photoList.appendChild(column);
    });
}


/* Display information about the selected photograph */
function renderDetail() {
    const detailTitle = document.getElementById("detail-title");

    if (!detailTitle) {
        return;
    }

    const parameters = new URLSearchParams(window.location.search);
    const photoId = Number(parameters.get("id")) || 1;

    const photo =
        photos.find((item) => item.id === photoId) || photos[0];

    document.getElementById("detail-title").textContent =
        photo.title;

    document.getElementById("detail-description").textContent =
        photo.description;

    const detailImage = document.getElementById("detail-image");

    detailImage.src = photo.image;
    detailImage.alt = photo.alt;
    detailImage.hidden = false;

    document.getElementById("detail-caption").textContent =
        photo.title + " — Ha Yoon Kim";

    document.getElementById("detail-overview").textContent =
        photo.description;

    document.getElementById("detail-story").textContent =
        photo.story;

    document.getElementById("detail-category").textContent =
        photo.category;

    document.getElementById("detail-location").textContent =
        photo.setting;

    const saveButton = document.getElementById("detail-save");

    updateSaveButton(saveButton, photo.id);

    // Handle saving from the detail page.
    saveButton.addEventListener("click", () => {
        toggleSave(photo.id, saveButton);
    });
}


/* Show or hide the additional photo story */
function setupReadMore() {
    const readMoreButton = document.getElementById("read-more");
    const extraContent = document.getElementById("extra-content");

    if (!readMoreButton || !extraContent) {
        return;
    }

    // Toggle the visibility of the additional content.
    readMoreButton.addEventListener("click", () => {
        extraContent.hidden = !extraContent.hidden;

        const isExpanded = !extraContent.hidden;

        readMoreButton.textContent =
            isExpanded ? "Show Less" : "Read More";

        readMoreButton.setAttribute(
            "aria-expanded",
            String(isExpanded)
        );
    });
}


/* Update the live message character counter */
function setupCharacterCounter() {
    const message = document.getElementById("message");
    const counter = document.getElementById("character-count");

    if (!message || !counter) {
        return;
    }

    // Count characters whenever the message changes.
    message.addEventListener("input", () => {
        counter.textContent =
            `${message.value.length} / 500 characters`;
    });
}


/* Handle the contact form submission */
function setupContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");

    if (!form || !feedback) {
        return;
    }

    // Display a confirmation without sending data to a server.
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        feedback.textContent =
            "Thank you! Your message has been completed. This is a demo form.";

        form.reset();

        document.getElementById("character-count").textContent =
            "0 / 500 characters";
    });
}


/* Close the mobile navigation drawer */
function setupMobileMenu() {
    const navigation = document.getElementById("navigation");
    const closeButton = document.getElementById("close-menu");

    if (!navigation || !closeButton) {
        return;
    }

    // Close the navigation when the close button is clicked.
    closeButton.addEventListener("click", () => {
        navigation.close();
    });
}


/* Initialize website features */
function initializeWebsite() {
    updateSavedCount();
    renderPhotos();
    renderDetail();
    setupReadMore();
    setupCharacterCounter();
    setupContactForm();
    setupMobileMenu();
}

initializeWebsite();
