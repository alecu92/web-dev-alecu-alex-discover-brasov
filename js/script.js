
const attractions = [

    {
        id: "council-square",
        name: "Council Square",
        category: "history",
        image: "council-square.jpg",
        description: "The historic heart of Brasov.",
        details: "Explore colourful buildings, traditional restaurants, cafes and the historic Council House."
    },

    {
        id: "black-church",
        name: "Black Church",
        category: "history",
        image: "black-church.jpg",
        description: "Discover magnificent Gothic architecture.",
        details: "Explore one of Romania's most impressive Gothic churches and its fascinating cultural heritage."
    },

    {
        id: "tampa-mountain",
        name: "Tâmpa Mountain",
        category: "nature",
        image: "tampa-mountain.jpg",
        description: "Enjoy spectacular panoramic views.",
        details: "Discover beautiful hiking trails, forest landscapes and panoramic views over Brasov."
    },

    {
        id: "rope-street",
        name: "Rope Street",
        category: "history",
        image: "rope-street.jpg",
        description: "Explore a famously narrow historic street.",
        details: "Walk through Strada Sforii and discover one of the city's most distinctive landmarks."
    },

    {
        id: "catherine-gate",
        name: "Catherine's Gate",
        category: "history",
        image: "catherine-gate.jpg",
        description: "Discover a historic medieval gateway.",
        details: "Admire the beautiful towers and learn about Brasov's historic defensive architecture."
    },

    {
        id: "first-romanian-school",
        name: "First Romanian School",
        category: "culture",
        image: "first-romanian-school.jpg",
        description: "Explore Romanian educational heritage.",
        details: "Discover historic books, manuscripts and Romanian educational traditions."
    },

    {
        id: "white-tower",
        name: "White Tower",
        category: "history",
        image: "white-tower.jpg",
        description: "Discover Brasov's historic defensive tower.",
        details: "Enjoy impressive views of the old town and explore the city's medieval fortifications."
    },

    {
        id: "titulescu-park",
        name: "Titulescu Park",
        category: "nature",
        image: "titulescu-park.jpg",
        description: "Relax in a peaceful city park.",
        details: "Enjoy beautiful gardens, green spaces and relaxing walking paths."
    },

    {
        id: "poiana-brasov",
        name: "Poiana Brașov",
        category: "nature",
        image: "poiana-brasov.jpg",
        description: "Experience a beautiful mountain resort.",
        details: "Enjoy skiing, hiking, mountain landscapes and outdoor activities throughout the year."
    }

];

function createCard(place) {

    const card = document.createElement("article");
    card.className = "attraction-card";
    card.id = place.id;

    const image = document.createElement("img");
    image.src = "../media/images/" + place.image;
    image.alt = place.name;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.className = "card-content";

    const category = document.createElement("span");
    category.className = "category-label";
    category.textContent = place.category;

    const title = document.createElement("h3");
    title.textContent = place.name;

    const description = document.createElement("p");
    description.textContent = place.description;

    const details = document.createElement("details");

    const summary = document.createElement("summary");
    summary.textContent = "Read more";

    const information = document.createElement("p");
    information.textContent = place.details;

    details.append(summary, information);

    content.append(
        category,
        title,
        description,
        details
    );

    content.append(createFavouriteButton(place));

    card.append(image, content);

    return card;
}

function normaliseText(text) {
    return text.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function renderAttractions() {

    const list = document.getElementById("attractions-list");

    if (!list) return;

    const search = normaliseText(
        document.getElementById("search").value
    );

    const category =
        document.getElementById("category").value;

    const filtered = attractions.filter(place => {

        const matchesSearch = normaliseText(
            place.name + " " + place.description
        ).includes(search);

        const matchesCategory =
            category === "all" ||
            place.category === category;

        return matchesSearch && matchesCategory;
    });

    list.replaceChildren();

    document.getElementById("results-count").textContent =
        filtered.length + " attractions found";

    if (filtered.length === 0) {

        const message = document.createElement("p");
        message.textContent = "No attractions found.";

        list.appendChild(message);
        return;
    }

    filtered.forEach(place => {
        list.appendChild(createCard(place));
    });
}

// Activate search and filtering

const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");

if (searchInput) {
    searchInput.addEventListener("input", renderAttractions);
}

if (categorySelect) {
    categorySelect.addEventListener("change", renderAttractions);
}

let favourites = [];

try {

    const saved = JSON.parse(
        localStorage.getItem("brasov-favourites") || "[]"
    );

    if (Array.isArray(saved)) {
        favourites = saved;
    }

} catch (error) {

    favourites = [];

}

// Save favourites to browser storage

function saveFavourites() {

    localStorage.setItem(
        "brasov-favourites",
        JSON.stringify(favourites)
    );

    updateFavouriteCount();

}

// Update the navigation counter

function updateFavouriteCount() {

    const counter = document.getElementById("fav-count");

    if (counter) {
        counter.textContent = favourites.length;
    }

}

function createFavouriteButton(place) {

    const button = document.createElement("button");

    button.className = "btn favourite-btn";
    button.type = "button";

    function updateButton() {

        const selected = favourites.includes(place.id);

        button.textContent = selected
            ? "Remove Favourite"
            : "Add to Favourites";

        button.classList.toggle("saved", selected);

        button.setAttribute(
            "aria-pressed",
            String(selected)
        );

    }

    updateButton();

    button.addEventListener("click", function() {

        if (favourites.includes(place.id)) {

            favourites = favourites.filter(
                id => id !== place.id
            );

        } else {

            favourites.push(place.id);

        }

        saveFavourites();
        updateButton();
        renderFavourites();

    });

    return button;

}

function renderFavourites() {

    const list = document.getElementById("favourites-list");

    if (!list) return;

    list.replaceChildren();

    const selected = attractions.filter(place =>
        favourites.includes(place.id)
    );

    document.getElementById("favourites-status").textContent =
        selected.length + " saved attractions";

    if (selected.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "You haven't saved any attractions yet.";

        list.appendChild(message);

        return;

    }

    selected.forEach(place => {

        list.appendChild(createCard(place));

    });

}

updateFavouriteCount();
renderAttractions();
renderFavourites();

// Open attractions from homepage links

if (window.location.hash) {

    const target = document.getElementById(
        window.location.hash.substring(1)
    );

    if (target) {
        target.scrollIntoView();
    }

}

// ======================================
// CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    const formStatus =
        document.getElementById("form-status");

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const subject =
            document.getElementById("subject").value;

        const message =
            document.getElementById("message").value.trim();

        // Check full name

        if (name.length < 2) {

            formStatus.textContent =
                "Please enter your full name.";

            formStatus.className = "error";

            return;
        }

        // Check email address

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            formStatus.textContent =
                "Please enter a valid email address.";

            formStatus.className = "error";

            return;
        }

        // Check subject

        if (subject === "") {

            formStatus.textContent =
                "Please select a subject.";

            formStatus.className = "error";

            return;
        }

        // Check message length

        if (message.length < 10) {

            formStatus.textContent =
                "Please enter at least 10 characters.";

            formStatus.className = "error";

            return;
        }

        // Clear form after successful validation

        contactForm.reset();

        // Display confirmation

        formStatus.textContent =
            "Thank you, " + name +
            "! Your form has been validated successfully. " +
            "No email has been sent.";

        formStatus.className = "success";

    });

    // Clear feedback when the form is reset

    contactForm.addEventListener("reset", function() {

        formStatus.textContent = "";

        formStatus.className = "";

    });

}
