// Mobile menu functionality
function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    const hamburger = document.querySelector('.hamburger');
    
    if (mobileNav.classList.contains('active')) {
        mobileNav.classList.remove('active');
        hamburger.style.transform = 'rotate(0deg)';
    } else {
        mobileNav.classList.add('active');
        hamburger.style.transform = 'rotate(45deg)';
    }
}

// Close mobile menu when clicking on a link
document.addEventListener('DOMContentLoaded', function() {
    const mobileLinks = document.querySelectorAll('.nav-mobile .nav-link');
    const mobileNav = document.getElementById('mobileNav');
    const hamburger = document.querySelector('.hamburger');
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            if (hamburger) {
                hamburger.style.transform = 'rotate(0deg)';
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const header = document.querySelector('.header');
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        
        if (!header.contains(event.target) && mobileNav.classList.contains('active')) {
            mobileNav.classList.remove('active');
            if (hamburger) {
                hamburger.style.transform = 'rotate(0deg)';
            }
        }
    });
    
    // Add smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add fade-in animation to elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements that should fade in
    const elementsToObserve = document.querySelectorAll('.feature-card, .service-card, .testimonial-card, .value-card, .team-card, .step-item');
    elementsToObserve.forEach(element => {
        observer.observe(element);
    });
});

// Utility function to handle form submissions
function showSuccessMessage() {
    // This function can be used by other scripts to show success messages
    const successMessage = document.getElementById('successMessage');
    const contactContent = document.querySelector('.contact-content');
    
    if (successMessage && contactContent) {
        contactContent.style.display = 'none';
        successMessage.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Add loading states to buttons
function addButtonLoading(button) {
    const originalText = button.textContent;
    button.textContent = 'Sending...';
    button.disabled = true;
    button.style.opacity = '0.7';
    
    return function removeLoading() {
        button.textContent = originalText;
        button.disabled = false;
        button.style.opacity = '1';
    };
}

// Utility function for form validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    // Basic phone validation - accepts various formats
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    return cleanPhone.length >= 10 && phoneRegex.test(cleanPhone);
}

// Add visual feedback for form validation
function showFieldError(field, message) {
    field.classList.add('error');
    
    // Remove existing error messages
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add new error message
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    field.parentNode.appendChild(errorElement);
}

function clearFieldError(field) {
    field.classList.remove('error');
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// Console log for debugging
console.log('Make Supervise website loaded successfully!');
