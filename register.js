handleSubmit(async (email, password, key, account) => {
    if (password !== fields.confirm.value) return 'Passwords do not match.';
    const role = fields.role.value;
    if (!['student', 'instructor'].includes(role)) return 'Choose a valid account type.';
    if (email === adminEmail || account) return 'This email is already registered. Please log in.';

    const salt = crypto.randomUUID();
    const hash = await passwordHash(password, salt);
    localStorage.setItem(key, JSON.stringify({ role, salt, hash }));
    location.assign('login.html?registered=1');
});
