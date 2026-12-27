const destinations = {
    student: 'student/stu-marketplace.html',
    instructor: 'pages/instructor/studio.html',
    admin: 'pages/admin/console.html'
};

if (new URLSearchParams(location.search).has('registered')) {
    document.querySelector('section p').textContent = 'Account created. Log in to continue.';
}

handleSubmit(async (email, password, key, account) => {
    let role;
    if (email === adminEmail && password === 'DemoAdmin123') {
        role = 'admin';
    } else if (account && ['student', 'instructor'].includes(account.role)
        && await passwordHash(password, account.salt) === account.hash) {
        role = account.role;
    } else {
        return 'Incorrect email or password.';
    }
    sessionStorage.setItem('edusphere.session', JSON.stringify({ email, role }));
    location.assign(destinations[role]);
});
