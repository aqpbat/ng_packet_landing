// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav-link');

mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    nav.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        nav.classList.remove('active');
    });
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Modal Functionality
const modalOverlay = document.getElementById('modalOverlay');
const callBtn = document.getElementById('callBtn');
const contactBtn = document.getElementById('contactBtn');
const modalClose = document.getElementById('modalClose');
const modalCancel = document.getElementById('modalCancel');

function openModal() {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    // Reset form
    document.getElementById('callForm').reset();
    clearErrors();
}

callBtn?.addEventListener('click', openModal);
contactBtn?.addEventListener('click', openModal);
modalClose?.addEventListener('click', closeModal);
modalCancel?.addEventListener('click', closeModal);

// Close modal when clicking outside
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
    }
});

// Form Validation and Submission
const callForm = document.getElementById('callForm');

function validateName(name) {
    if (!name.trim()) {
        return 'Имя обязательно для заполнения';
    }
    if (name.trim().length < 2) {
        return 'Имя должно содержать минимум 2 символа';
    }
    return '';
}

function validatePhone(phone) {
    if (!phone.trim()) {
        return 'Телефон обязателен для заполнения';
    }
    const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;
    if (!phoneRegex.test(phone.trim())) {
        return 'Введите корректный номер телефона';
    }
    return '';
}

function validateEmail(email) {
    if (email.trim() && email.trim().length > 0) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            return 'Введите корректный email адрес';
        }
    }
    return '';
}

function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.textContent = message;
    }
    const inputElement = document.getElementById(fieldId);
    if (inputElement) {
        inputElement.style.borderColor = '#e74c3c';
    }
}

function clearError(fieldId) {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.textContent = '';
    }
    const inputElement = document.getElementById(fieldId);
    if (inputElement) {
        inputElement.style.borderColor = '';
    }
}

function clearErrors() {
    ['name', 'phone', 'email'].forEach(fieldId => {
        clearError(fieldId);
    });
}

callForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    
    let hasErrors = false;
    
    // Validate name
    const nameError = validateName(name);
    if (nameError) {
        showError('name', nameError);
        hasErrors = true;
    } else {
        clearError('name');
    }
    
    // Validate phone
    const phoneError = validatePhone(phone);
    if (phoneError) {
        showError('phone', phoneError);
        hasErrors = true;
    } else {
        clearError('phone');
    }
    
    // Validate email (optional)
    const emailError = validateEmail(email);
    if (emailError) {
        showError('email', emailError);
        hasErrors = true;
    } else {
        clearError('email');
    }
    
    if (!hasErrors) {
        // Here you would typically send the form data to a server
        console.log('Form submitted:', { name, phone, email });
        
        // Show success message (you can customize this)
        alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
        
        // Close modal and reset form
        closeModal();
    }
});

// Real-time validation
document.getElementById('name').addEventListener('blur', function() {
    const error = validateName(this.value);
    if (error) {
        showError('name', error);
    } else {
        clearError('name');
    }
});

document.getElementById('phone').addEventListener('blur', function() {
    const error = validatePhone(this.value);
    if (error) {
        showError('phone', error);
    } else {
        clearError('phone');
    }
});

document.getElementById('email').addEventListener('blur', function() {
    const error = validateEmail(this.value);
    if (error) {
        showError('email', error);
    } else {
        clearError('email');
    }
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with data-animate attribute
document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
});

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Add animation delay to feature cards
document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
});

