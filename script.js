
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', e => {
        e.preventDefault();
        const user = document.getElementById('username').value.trim();
        const pass = document.getElementById('password').value; 

        if (user === '' || pass === '') {
            showAlert('Please fill in both fields.', 'error'); 
            return;
        }

        if (user === 'student' && pass === 'college') {
            showAlert("Login successful!", "info");
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 800);
        } else {
            showAlert('Invalid username or password.', 'error'); 
        }
    });
}

const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', e => {
        e.preventDefault();
        const user = document.getElementById('newUsername').value.trim();
        const pass = document.getElementById('newPassword').value.trim();
        if (user === '' || pass === '') {
            showAlert('Please fill in both fields.', 'error');
            return;
        }
        if(user === 'student' && pass === 'college'){
            showAlert('Username already exists.', 'error');
            setTimeout(() => window.location.href = 'login.html', 2000);
            return;
        }
        showAlert('Account created for ' + user, 'info');
        setTimeout(() => window.location.href = 'login.html', 2000);
    });
}

const footerForm = document.getElementById('footerContactForm');
if (footerForm) {
    footerForm.addEventListener('submit', e => {
        e.preventDefault();
        const emailInput = footerForm.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        if (!email) {
            showAlert('Please enter your email.', 'error');
            return;
        }
        showAlert('Thanks for subscribing! We will contact you at ' + email, 'info');
        footerForm.reset();
    });
}
