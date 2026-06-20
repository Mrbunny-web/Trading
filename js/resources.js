/* =====================================================
   TrackMyTrader
   resources.js
   Part 1
   ===================================================== */

document.addEventListener("DOMContentLoaded", initializeResources);

let resources = [];
let filteredResources = [];

const RESOURCE_STORAGE_KEY =
    "trackmytrader-favorites";

/* =====================================================
   Initialize
   ===================================================== */

function initializeResources() {

    resources = getDefaultResources();

    filteredResources = [...resources];

    renderResources();

    initializeSearch();

    initializeFilters();

}

/* =====================================================
   Default Resource Data
   ===================================================== */

function getDefaultResources() {

    if (typeof RESOURCES_DATA !== "undefined") {

        return JSON.parse(JSON.stringify(RESOURCES_DATA));

    }

    return [];

}

/* =====================================================
   Render Resources
===================================================== */

function renderResources() {

    const container =
        document.getElementById(
            "resourceGrid"
        );

    if (!container)
        return;

    container.innerHTML = "";

    filteredResources.forEach(resource => {

        container.appendChild(

            createResourceCard(
                resource
            )

        );

    });

}

/* =====================================================
   Resource Card
===================================================== */

function createResourceCard(resource) {

    const card =
        document.createElement("div");

    card.className =
        "resource-card";

    if (resource.completed)
        card.classList.add("completed");

    card.innerHTML = `

        <div class="resource-top">

            <span class="resource-category">

                ${resource.category}

            </span>

            <button
                class="favorite-btn"
            >

                ${resource.favorite
            ? "⭐"
            : "☆"
        }

            </button>

        </div>

        <h3>

            ${resource.title}

        </h3>

        <p>

            ${resource.type}
            •
            ${resource.duration}

        </p>

        <span class="difficulty">

            ${resource.difficulty}

        </span>

        <div class="resource-actions">

            <button
                class="primary-btn open-btn"
            >
                Open
            </button>

            <button
                class="secondary-btn complete-btn"
            >

                ${resource.completed
            ? "Completed"
            : "Mark Complete"
        }

            </button>

        </div>

    `;

    card.querySelector(".favorite-btn")
        .addEventListener(
            "click",
            () => toggleFavorite(resource.id)
        );

    card.querySelector(".complete-btn")
        .addEventListener(
            "click",
            () => completeResource(resource.id)
        );

    card.querySelector(".open-btn")
        .addEventListener(
            "click",
            () => openResource(resource)
        );

    return card;

}/* =====================================================
   Search Resources
===================================================== */

function initializeSearch() {

    const searchInput =
        document.getElementById(
            "resourceSearch"
        );

    if (!searchInput)
        return;

    searchInput.addEventListener(
        "input",
        event => {

            const keyword =
                event.target.value
                    .toLowerCase()
                    .trim();

            filteredResources =
                resources.filter(resource =>

                    resource.title
                        .toLowerCase()
                        .includes(keyword) ||

                    resource.category
                        .toLowerCase()
                        .includes(keyword) ||

                    resource.type
                        .toLowerCase()
                        .includes(keyword)

                );

            renderResources();

        }
    );

}

/* =====================================================
   Category Filters
===================================================== */

function initializeFilters() {

    const buttons =
        document.querySelectorAll(
            ".resource-filter"
        );

    buttons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                buttons.forEach(btn =>
                    btn.classList.remove("active")
                );

                button.classList.add("active");

                const category =
                    button.dataset.category;

                filterResources(category);

            }
        );

    });

}

function filterResources(category) {

    if (
        category === "all"
    ) {

        filteredResources =
            [...resources];

    } else {

        filteredResources =
            resources.filter(resource =>

                resource.category
                    .toLowerCase() ===
                category.toLowerCase()

            );

    }

    renderResources();

}

/* =====================================================
   Favorite Resources
===================================================== */

function toggleFavorite(id) {

    const resource =
        resources.find(item =>
            item.id === id
        );

    if (!resource)
        return;

    resource.favorite =
        !resource.favorite;

    saveFavorites();

    renderResources();

}

/* =====================================================
   Complete Resource
===================================================== */

function completeResource(id) {

    const resource =
        resources.find(item =>
            item.id === id
        );

    if (!resource)
        return;

    resource.completed = true;

    renderResources();

    showResourceToast(
        resource.title
    );

}

/* =====================================================
   Open Resource
===================================================== */

function openResource(resource) {

    if (
        resource.link &&
        resource.link !== "#"
    ) {

        window.open(
            resource.link,
            "_blank"
        );

    } else {

        alert(
            `"${resource.title}" will be available soon.`
        );

    }

}

/* =====================================================
   Save Favorites
===================================================== */

function saveFavorites() {

    const favorites =
        resources.map(resource => ({

            id:
                resource.id,

            favorite:
                resource.favorite

        }));

    localStorage.setItem(

        RESOURCE_STORAGE_KEY,

        JSON.stringify(
            favorites
        )

    );

}

/* =====================================================
   Load Favorites
===================================================== */

function loadFavorites() {

    const saved =
        localStorage.getItem(
            RESOURCE_STORAGE_KEY
        );

    if (!saved)
        return;

    try {

        const favorites =
            JSON.parse(saved);

        favorites.forEach(item => {

            const resource =
                resources.find(r =>
                    r.id === item.id
                );

            if (resource) {

                resource.favorite =
                    item.favorite;

            }

        });

    } catch (error) {

        console.error(
            "Unable to load favorites.",
            error
        );

    }

}

loadFavorites();/* =====================================================
   Resource Completion Toast
===================================================== */

function showResourceToast(title) {

    const toast =
        document.createElement("div");

    toast.className =
        "toast success";

    toast.innerHTML = `

        <div class="toast-content">

            <h4>📚 Resource Completed</h4>

            <p>${title}</p>

        </div>

    `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {

        toast.classList.add("show");

    });

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 3000);

}

/* =====================================================
   Resource Statistics
===================================================== */

function updateResourceStats() {

    const total =
        document.getElementById("resourceTotal");

    const completed =
        document.getElementById("resourceCompleted");

    const favorites =
        document.getElementById("resourceFavorites");

    if (total)
        total.textContent = resources.length;

    if (completed)
        completed.textContent =
            resources.filter(
                resource => resource.completed
            ).length;

    if (favorites)
        favorites.textContent =
            resources.filter(
                resource => resource.favorite
            ).length;

}

/* =====================================================
   Favorites Only View
===================================================== */

function showFavoritesOnly() {

    filteredResources =
        resources.filter(
            resource => resource.favorite
        );

    renderResources();

}

/* =====================================================
   Sorting
===================================================== */

function sortResources(type) {

    switch (type) {

        case "az":

            filteredResources.sort(
                (a, b) =>
                    a.title.localeCompare(
                        b.title
                    )
            );

            break;

        case "duration":

            filteredResources.sort(
                (a, b) =>

                    parseInt(a.duration) -
                    parseInt(b.duration)

            );

            break;

        case "difficulty":

            const levels = {

                Easy: 1,

                Medium: 2,

                Advanced: 3

            };

            filteredResources.sort(

                (a, b) =>

                    levels[a.difficulty] -
                    levels[b.difficulty]

            );

            break;

    }

    renderResources();

}

/* =====================================================
   Clear Favorites
===================================================== */

function clearFavorites() {

    resources.forEach(resource => {

        resource.favorite = false;

    });

    saveFavorites();

    renderResources();

    updateResourceStats();

}

/* =====================================================
   Refresh Resources
===================================================== */

function refreshResources() {

    renderResources();

    updateResourceStats();

}

/* =====================================================
   Buttons
===================================================== */

const favoriteViewButton =
    document.getElementById(
        "favoritesOnly"
    );

if (favoriteViewButton) {

    favoriteViewButton.addEventListener(
        "click",
        showFavoritesOnly
    );

}

const clearButton =
    document.getElementById(
        "clearFavorites"
    );

if (clearButton) {

    clearButton.addEventListener(
        "click",
        clearFavorites
    );

}

const sortSelect =
    document.getElementById(
        "resourceSort"
    );

if (sortSelect) {

    sortSelect.addEventListener(
        "change",
        event => {

            sortResources(
                event.target.value
            );

        }
    );

}

const resourceQuoteButton =
    document.getElementById(
        "newResourceQuote"
    );

if (resourceQuoteButton) {

    resourceQuoteButton.addEventListener(
        "click",
        () => {

            const allQuotes =
                typeof ALL_QUOTES !== "undefined"
                    ? ALL_QUOTES
                    : motivationQuotes;

            const quote =
                allQuotes[
                    Math.floor(
                        Math.random() *
                            allQuotes.length
                    )
                ];

            const el =
                document.getElementById(
                    "resourceQuote"
                );

            if (el && quote) {

                el.textContent =
                    `"${quote.text}"`;

            }

        }
    );

}

/* =====================================================
   Auto Refresh
===================================================== */

setInterval(() => {

    updateResourceStats();

}, 5000);

/* =====================================================
   Initialize
===================================================== */

window.addEventListener(
    "load",
    () => {

        refreshResources();

    }
);