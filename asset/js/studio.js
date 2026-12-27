const dashboard = document.getElementById("dashboard");
const builder = document.getElementById("builder");
const modal = document.getElementById("modal");
const courseForm = document.getElementById("course-form");
const sections = document.getElementById("sections");
const publishButton = document.getElementById("publish");
const toast = document.getElementById("toast");
const courseList = document.querySelector(".card-block");
const builderTitle = document.getElementById("builder-title");
const statusBadge = document.getElementById("status");

// keep a copy of a draft card to make new ones
const draftCard = courseList.lastElementChild.cloneNode(true);

// curriculum of each course, stored by its card
const curriculums = new Map();
let currentCard = null;

// category, price and sandbox from the create form
const courseInfo = new Map();

function copyTemplate(id) {
    return document.getElementById(id).content.firstElementChild.cloneNode(true);
}

// renumber sections and lessons after adding or deleting
function updateNumbers() {
    let lesson = 1;
    sections.querySelectorAll(".section-card").forEach(function (section, i) {
        const items = section.querySelectorAll(".item");
        section.querySelector(".section-number").textContent = "Section " + (i + 1) + ": ";
        section.querySelector(".item-count").textContent = items.length + " items";
        items.forEach(function (item) {
            const title = item.querySelector(".item-title");
            title.textContent = lesson + ". " + title.textContent.replace(/^\d+\.\s*/, "");
            lesson++;
        });
    });
}

function addSection() {
    sections.appendChild(copyTemplate("section-template"));
    updateNumbers();
}

document.getElementById("open-modal").addEventListener("click", function () {
    courseForm.reset();
    modal.hidden = false;
    document.getElementById("title").focus();
});

document.querySelectorAll(".close-modal").forEach(function (button) {
    button.addEventListener("click", function () {
        modal.hidden = true;
    });
});

function setStatus(card, status) {
    const badge = card.querySelector("span");
    badge.textContent = status;
    badge.className = (status === "Draft" ? "bg-orange-200" : "bg-teal-200") + " px-2 rounded-lg";
}

function showPublishButton(status) {
    const inReview = status === "Pending Review";
    publishButton.textContent = inReview ? "In Review Queue" : "Publish Course";
    publishButton.disabled = inReview;
    statusBadge.textContent = status;
}

// save what is in the builder back to the course
function saveCourse() {
    if (!currentCard) return;
    const title = builderTitle.value.trim();
    if (title) currentCard.querySelector("h1").textContent = title;
    curriculums.set(currentCard, sections.innerHTML);
}

function openBuilder(card) {
    currentCard = card;
    builderTitle.value = card.querySelector("h1").textContent.trim();
    showPublishButton(card.querySelector("span").textContent.trim());

    sections.innerHTML = curriculums.get(card) || "";
    if (!curriculums.has(card)) addSection();

    toast.hidden = true;
    dashboard.hidden = true;
    builder.hidden = false;
    window.scrollTo(0, 0);
}

function showDashboard() {
    saveCourse();
    currentCard = null;
    toast.hidden = true;
    builder.hidden = true;
    dashboard.hidden = false;
    window.scrollTo(0, 0);
}

courseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const card = draftCard.cloneNode(true);
    card.querySelector("h1").textContent = document.getElementById("title").value;
    card.querySelectorAll("span")[1].textContent = "Just now";
    courseList.prepend(card);
    document.getElementById("course-count").textContent = courseList.children.length + " courses total";

    courseInfo.set(card, {
        category: document.getElementById("category").value,
        price: Number(document.getElementById("price").value),
        sandbox: document.getElementById("sandbox").checked
    });

    modal.hidden = true;
    openBuilder(card);
});

document.getElementById("courses-link").addEventListener("click", function (event) {
    event.preventDefault(); // don't reload, or new courses are lost
    showDashboard();
});

// Edit / Manage Curriculum buttons
courseList.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (button) openBuilder(button.closest(".card"));
});

document.getElementById("add-section").addEventListener("click", addSection);

// one listener for all buttons inside sections, including new ones
sections.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;

    const items = button.closest(".section-card").querySelector(".items");

    if (button.classList.contains("add-video")) {
        items.appendChild(copyTemplate("video-template"));
    } else if (button.classList.contains("add-sandbox")) {
        items.appendChild(copyTemplate("sandbox-template"));
    } else if (button.classList.contains("delete-item")) {
        button.closest(".item").remove();
    } else if (button.classList.contains("edit-item")) {
        const title = button.closest(".item").querySelector(".item-title");
        title.contentEditable = "true";
        title.focus();
    }
    updateNumbers();
});

publishButton.addEventListener("click", function () {
    const title = builderTitle.value;
    setStatus(currentCard, "Pending Review");
    showPublishButton("Pending Review");
    saveCourse();
    document.getElementById("toast-text").textContent = 'Submitted "' + title + '" for review';
    toast.hidden = false;
});

document.getElementById("close-toast").addEventListener("click", function () {
    toast.hidden = true;
});

document.getElementById("pricing-form").addEventListener("submit", function (event) {
    event.preventDefault();
    document.getElementById("toast-text").textContent = "Curriculum and pricing tier saved.";
    toast.hidden = false;
});

document.getElementById("preview").addEventListener("click", function () {
    // the original courses have no form input, so they use these defaults
    const info = courseInfo.get(currentCard) || { category: "Development", price: 49.99, sandbox: false };
    const rating = currentCard.querySelector(".text-amber-700 h1");

    const course = {
        ...info,
        title: builderTitle.value,
        rating: rating ? rating.textContent : "New",
        author: document.querySelector("nav .name h1.text-md").textContent,
        sections: [...sections.querySelectorAll(".section-card")].map(function (section) {
            return {
                title: section.querySelector("[contenteditable]").textContent,
                items: [...section.querySelectorAll(".item")].map(function (item) {
                    return {
                        title: item.querySelector(".item-title").textContent.replace(/^\d+\.\s*/, ""),
                        lab: item.querySelector("p").textContent.includes("Sandbox")
                    };
                })
            };
        })
    };

    localStorage.setItem("preview-course", JSON.stringify(course));
    window.open("preview.html", "_blank"); // new tab keeps your builder changes
});

// a course sent from the Create New Course button on the performance page
const newCourse = JSON.parse(sessionStorage.getItem("new-course"));
if (newCourse) {
    sessionStorage.removeItem("new-course");
    document.getElementById("title").value = newCourse.title;
    document.getElementById("category").value = newCourse.category;
    document.getElementById("price").value = newCourse.price;
    document.getElementById("sandbox").checked = newCourse.sandbox;
    courseForm.requestSubmit();
}