const triggers = document.querySelectorAll('[data-menu]');

    function closeMenus() {
        document.querySelectorAll('.menu').forEach(menu => {
            menu.classList.remove('open');
        });

        triggers.forEach(t => {
            t.setAttribute('aria-expanded', 'false');
        });
    }

    triggers.forEach(trigger => {
        trigger.addEventListener('click', event => {
            event.preventDefault();
            event.stopPropagation();

            const menu = document.getElementById(trigger.dataset.menu);
            const wasOpen = menu.classList.contains('open');

            closeMenus();

            if (!wasOpen) {
                menu.classList.add('open');
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });

    document.addEventListener('click', event => {
        if (!event.target.closest('.menu') || event.target.closest('a')) {
            closeMenus();
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeMenus();
        }
    });

    const tabs = document.querySelectorAll('.tabs a');
    const cards = document.querySelectorAll('.card');
    const searchInput = document.getElementById('search');

    let filter = 'all';

    function updateCards() {
        const words = searchInput.value.trim().toLowerCase();

        cards.forEach(card => {
            const matchesTab = filter === 'all' || card.dataset.tags.split(' ').includes(filter);
            const matchesSearch = card.textContent.toLowerCase().includes(words);

            card.classList.toggle('hidden', !(matchesTab && matchesSearch));
        });
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', event => {
            event.preventDefault();

            tabs.forEach(t => {
                t.classList.remove('active');
            });

            tab.classList.add('active');

            filter = tab.dataset.filter;

            updateCards();
        });
    });

    searchInput.addEventListener('input', updateCards);

    document.getElementById('searchForm').addEventListener('submit', event => {
        event.preventDefault();
    });