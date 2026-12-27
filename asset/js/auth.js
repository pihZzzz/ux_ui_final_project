// Browser-only demo. Role redirects cannot enforce access to static HTML.
const adminEmail = 'admin@edusphere.test';
const form = document.querySelector('form');
const fields = form.elements;
const passwordInputs = form.querySelectorAll('input[type=password]');

fields.show.addEventListener('change', () => {
    for (const input of passwordInputs) {
        input.type = fields.show.checked ? 'text' : 'password';
    }
});

async function passwordHash(password, salt) {
    const bytes = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', bytes.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({
        name: 'PBKDF2', hash: 'SHA-256', salt: bytes.encode(salt), iterations: 600000
    }, key, 256);
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
}

function handleSubmit(action) {
    const message = form.querySelector('[role=alert]');
    const button = form.querySelector('button');
    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (button.disabled) return;
        button.disabled = true;
        message.textContent = '';
        try {
            const email = fields.email.value.trim().toLowerCase();
            const key = 'edusphere.account.' + email;
            const account = JSON.parse(localStorage.getItem(key));
            const error = await action(email, fields.password.value, key, account);
            if (error) message.textContent = error;
        } catch {
            message.textContent = 'Use localhost or HTTPS and enable browser storage to continue.';
        } finally {
            button.disabled = false;
        }
    });
}
