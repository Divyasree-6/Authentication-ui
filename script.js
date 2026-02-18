// Local Storage Keys
const USERS_KEY = 'users';
const CURRENT_USER_KEY = 'currentUser';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkRememberedUser();
});

// Show Form
function showForm(formType) {
    const forms = document.querySelectorAll('.form-container');
    forms.forEach(form => form.classList.remove('active'));
    
    const formMap = {
        'login': 'loginForm',
        'signup': 'signupForm',
        'forgot': 'forgotForm',
        'success': 'successMessage'
    };
    
    document.getElementById(formMap[formType]).classList.add('active');
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const remember = document.getElementById('rememberMe').checked;
    
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
        if (remember) {
            localStorage.setItem('rememberedEmail', email);
        }
        showAlert('Login successful! Redirecting...', 'success');
        setTimeout(() => {
            window.location.href = '../admin-dashboard/index.html';
        }, 1500);
    } else {
        showAlert('Invalid email or password', 'error');
    }
}

// Handle Signup
function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showAlert('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showAlert('Password must be at least 6 characters', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    
    if (users.find(u => u.email === email)) {
        showAlert('Email already exists', 'error');
        return;
    }
    
    const newUser = { name, email, password, createdAt: new Date().toISOString() };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    document.getElementById('successText').textContent = 'Account created successfully!';
    showForm('success');
}

// Handle Forgot Password
function handleForgot(e) {
    e.preventDefault();
    
    const email = document.getElementById('forgotEmail').value;
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    
    if (users.find(u => u.email === email)) {
        document.getElementById('successText').textContent = 'Password reset link sent to your email!';
        showForm('success');
    } else {
        showAlert('Email not found', 'error');
    }
}

// Show Alert
function showAlert(message, type) {
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) existingAlert.remove();
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    const activeForm = document.querySelector('.form-container.active form');
    if (activeForm) {
        activeForm.insertBefore(alert, activeForm.firstChild);
        setTimeout(() => alert.remove(), 3000);
    }
}

// Check Remembered User
function checkRememberedUser() {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        document.getElementById('loginEmail').value = rememberedEmail;
        document.getElementById('rememberMe').checked = true;
    }
}

// Logout Function
function logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
    window.location.href = '../authentication-ui/index.html';
}
