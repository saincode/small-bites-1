/**
 * Online Dentist Appointment - Custom JavaScript
 * Form validation and interactive features
 */

// ============================================
// Form Validation & Submission
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Get the appointment form
    const appointmentForm = document.getElementById('appointmentForm');
    const successMessage = document.getElementById('successMessage');

    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(event) {
            event.preventDefault();

            // Check if form is valid
            if (!appointmentForm.checkValidity()) {
                event.stopPropagation();
                appointmentForm.classList.add('was-validated');
            } else {
                // Form is valid - handle submission
                handleFormSubmission();
            }
        });

        // Remove validation style when user starts typing
        const formInputs = appointmentForm.querySelectorAll('.form-control, .form-select');
        formInputs.forEach(input => {
            input.addEventListener('input', function() {
                if (this.classList.contains('is-invalid')) {
                    this.classList.remove('is-invalid');
                }
            });
        });

        // Set minimum date to today
        const dateInput = document.getElementById('appointmentDate');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }
    }
});

/**
 * Handle form submission
 */
function handleFormSubmission() {
    const appointmentForm = document.getElementById('appointmentForm');
    const successMessage = document.getElementById('successMessage');

    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        appointmentDate: document.getElementById('appointmentDate').value,
        appointmentTime: document.getElementById('appointmentTime').value,
        concern: document.getElementById('concern').value
    };

    // Log form data (in real application, send to server)
    console.log('Appointment Data:', formData);

    // Show success message
    successMessage.classList.remove('d-none');
    appointmentForm.classList.add('d-none');

    // Reset form after 2 seconds
    setTimeout(() => {
        appointmentForm.reset();
        appointmentForm.classList.remove('was-validated');
        appointmentForm.classList.remove('d-none');
        successMessage.classList.add('d-none');

        // Scroll to form
        appointmentForm.scrollIntoView({ behavior: 'smooth' });
    }, 3000);
}

// ============================================
// Phone Number Formatting
// ============================================

const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');

        if (value.length > 10) {
            value = value.slice(0, 10);
        }

        // Format as: XXXX XXX XXX
        if (value.length > 0) {
            if (value.length <= 4) {
                e.target.value = value;
            } else if (value.length <= 7) {
                e.target.value = value.slice(0, 4) + ' ' + value.slice(4);
            } else {
                e.target.value = value.slice(0, 4) + ' ' + value.slice(4, 7) + ' ' + value.slice(7);
            }
        }
    });
}

// ============================================
// Email Validation
// ============================================

const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', function() {
        const email = this.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email && !emailRegex.test(email)) {
            this.classList.add('is-invalid');
        } else {
            this.classList.remove('is-invalid');
        }
    });
}

// ============================================
// Smooth Scroll Navigation
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        // Only handle if it's not a toggle button (navbar)
        if (href !== '#' && !this.hasAttribute('data-bs-toggle')) {
            e.preventDefault();

            const targetElement = document.querySelector(href);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Close navbar if open (mobile)
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const navbarToggler = document.querySelector('.navbar-toggler');
                    navbarToggler.click();
                }
            }
        }
    });
});

// ============================================
// Active Navigation Link on Scroll
// ============================================

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.navbar-nav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// Add Loading State to Submit Button
// ============================================

const submitButton = document.querySelector('#appointmentForm button[type="submit"]');
if (submitButton) {
    const originalText = submitButton.innerHTML;

    submitButton.addEventListener('click', function() {
        if (document.getElementById('appointmentForm').checkValidity()) {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            this.disabled = true;

            // Simulate processing
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 1500);
        }
    });
}

// ============================================
// Mobile Menu Close on Link Click
// ============================================

const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const navbarCollapse = document.querySelector('.navbar-collapse');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
            document.querySelector('.navbar-toggler').click();
        }
    });
});

// ============================================
// Utility Functions
// ============================================

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone number (10 digits)
 */
function isValidPhone(phone) {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

/**
 * Format date to readable format
 */
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

/**
 * Show notification
 */
function showNotification(message, type = 'info') {
    const alertClass = `alert-${type}`;
    const alertElement = document.createElement('div');
    alertElement.className = `alert ${alertClass} alert-dismissible fade show`;
    alertElement.setAttribute('role', 'alert');
    alertElement.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    const container = document.querySelector('.container');
    if (container) {
        container.insertBefore(alertElement, container.firstChild);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            alertElement.remove();
        }, 5000);
    }
}

// ============================================
// Intersection Observer for Fade-in Animation
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.feature-card, .service-card, .contact-card').forEach(element => {
    observer.observe(element);
});

// ============================================
// Dark Mode Toggle (Optional)
// ============================================

// Uncomment to enable dark mode toggle functionality
/*
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Check for saved dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}
*/

// ============================================
// Console Logs for Development
// ============================================

console.log('%cOnline Dentist Appointment Portal', 'color: #007bff; font-size: 16px; font-weight: bold;');
console.log('All systems ready. Happy coding!');
