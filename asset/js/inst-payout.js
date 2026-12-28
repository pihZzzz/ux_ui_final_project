const modal = document.getElementById("modal");
const courseForm = document.getElementById("course-form");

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

// pass the form to the studio page, which opens the course builder
courseForm.addEventListener("submit", function (event) {
    event.preventDefault();
    sessionStorage.setItem("new-course", JSON.stringify({
        title: document.getElementById("title").value,
        category: document.getElementById("category").value,
        price: document.getElementById("price").value,
        sandbox: document.getElementById("sandbox").checked
    }));
    window.location.href = "../../pages/instructor/studio.html";
});