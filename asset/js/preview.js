const course = JSON.parse(localStorage.getItem("preview-course"));

function setText(id, text) {
    document.getElementById(id).textContent = text;
}

function count(number, word) {
    return number + " " + word + (number === 1 ? "" : "s");
}

function copyTemplate(id) {
    return document.getElementById(id).content.firstElementChild.cloneNode(true);
}

function showCourse() {
    const allItems = course.sections.flatMap(function (section) {
        return section.items;
    });
    const videos = allItems.filter(function (item) { return !item.lab; }).length;
    const labs = allItems.length - videos;
    const names = course.sections.map(function (section) { return section.title; });

    setText("title", course.title);
    setText("crumb", course.title);
    setText("category", course.category);
    setText("description", "A " + course.category.toLowerCase() + " course covering " + names.join(", ") + ".");
    setText("rating", course.rating);
    setText("rating-count", course.rating === "New" ? "(0 ratings)" : "");
    setText("author", course.author);
    setText("price", "$" + course.price.toFixed(2));

    // only show a discount when the price is lower than the old price
    if (course.price < 129.99) {
        setText("discount", Math.round((1 - course.price / 129.99) * 100) + "% off");
    } else {
        document.getElementById("old-price").hidden = true;
        document.getElementById("discount").hidden = true;
    }

    const hasSandbox = course.sandbox || labs > 0;
    document.getElementById("badge").hidden = !hasSandbox;
    document.getElementById("peer-row").hidden = !hasSandbox;
    document.getElementById("lab-row").hidden = labs === 0;
    setText("video-count", count(videos, "on-demand video lecture"));
    setText("lab-count", count(labs, "interactive live sandbox lab"));
    setText("summary", count(course.sections.length, "section") + " · " + count(videos, "lecture") + " · " + count(labs, "lab"));

    // what you'll learn comes from the lesson titles
    const topics = allItems.length ? allItems.map(function (item) { return item.title; }) : names;
    topics.slice(0, 4).forEach(function (topic) {
        const li = document.createElement("li");
        li.textContent = "✓ " + topic;
        document.getElementById("learn").appendChild(li);
    });

    let number = 1;
    course.sections.forEach(function (section, i) {
        const box = copyTemplate("section-template");
        box.open = i === 0;
        box.querySelector(".name").textContent = "Section " + (i + 1) + ": " + section.title;
        box.querySelector(".count").textContent = count(section.items.length, "item");

        section.items.forEach(function (item) {
            const row = copyTemplate(item.lab ? "lab-template" : "video-template");
            row.querySelector("span").textContent = number + ". " + item.title;
            box.querySelector("ul").appendChild(row);
            number++;
        });
        document.getElementById("curriculum").appendChild(box);
    });
}

document.getElementById("add-cart").addEventListener("click", function () {
    setText("cart-count", 3);
    this.textContent = "Added to Cart";
    this.disabled = true;
});

if (course) {
    showCourse();
} else {
    setText("title", "Open this page with Preview as Student in the course builder.");
}