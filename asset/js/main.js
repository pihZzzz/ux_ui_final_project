const tabs = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.course-panel');

const container = document.querySelector('#course-container');

const dataFolder = new URL('../../data/', document.currentScript.src);

tabs.forEach((tab) => {
    tab.addEventListener('click', async () => {
    const target = tab.dataset.category;

        tabs.forEach((btn) => {
            const isActive = btn === tab;
            btn.classList.toggle('border-purple-600', isActive);
            btn.classList.toggle('text-purple-700', isActive);
            btn.classList.toggle('border-transparent', !isActive);
        });

        const response = await fetch(new URL(`${target}.html`, dataFolder));
        if (!response.ok) {
            container.textContent = `Could not load courses. ${response.status}: ${response.url}`;
            return;
        }

        const html = await response.text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const panel = doc.querySelector('.course-panel');
        // Cards are inserted into marketplaces at different folder depths.
        panel.querySelectorAll('img[src]').forEach(image => {
            image.src = new URL(image.getAttribute('src'), response.url).href;
        });

        panel.classList.remove('hidden');
        panel.classList.add('grid');
        container.replaceChildren(panel);
    });
});

document.querySelector('.tab-btn[data-category="development"]').click();

const continueButtons = document.querySelectorAll(".my-learning button");

continueButtons.forEach(button => {
    button.addEventListener("click", () => {
        window.location.href = "myLearning.html";
    });
});