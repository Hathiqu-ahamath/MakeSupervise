// Contact form handling
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Clear any existing errors
    const errorFields = form.querySelectorAll('.error');
    errorFields.forEach(field => clearFieldError(field));
    
    // Validate form
    let hasErrors = false;
    
    // Required field validation
    const requiredFields = ['name', 'email', 'occasionType', 'timeline', 'budget', 'message'];
    requiredFields.forEach(fieldName => {
        const field = form.querySelector(`[name="${fieldName}"]`);
        const value = formData.get(fieldName).trim();
        
        if (!value) {
            showFieldError(field, 'This field is required');
            hasErrors = true;
        }
    });
    
    // Email validation
    const emailField = form.querySelector('[name="email"]');
    const email = formData.get('email').trim();
    if (email && !validateEmail(email)) {
        showFieldError(emailField, 'Please enter a valid email address');
        hasErrors = true;
    }
    
    // Phone validation (optional field)
    const phoneField = form.querySelector('[name="phone"]');
    const phone = formData.get('phone').trim();
    if (phone && !validatePhone(phone)) {
        showFieldError(phoneField, 'Please enter a valid phone number');
        hasErrors = true;
    }
    
    // If there are errors, scroll to first error and return
    if (hasErrors) {
        const firstError = form.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
        return;
    }
    
    // Add loading state
    const removeLoading = addButtonLoading(submitButton);
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Log form data for debugging
        console.log('Form submitted with data:', Object.fromEntries(formData));
        
        // Remove loading state
        removeLoading();
        
        // Show success message
        showSuccessMessage();
        
        // Optional: Reset form
        form.reset();
        
        // In a real application, you would send the data to your server here:
        /*
        fetch('/api/contact', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            removeLoading();
            if (data.success) {
                showSuccessMessage();
                form.reset();
            } else {
                // Handle errors
                alert('There was an error submitting your request. Please try again.');
            }
        })
        .catch(error => {
            removeLoading();
            console.error('Error:', error);
            alert('There was an error submitting your request. Please try again.');
        });
        */
    }, 2000); // Simulate 2 second delay
}

// Add real-time validation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    // Add input listeners for real-time validation
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateSingleField(this);
        });
        
        input.addEventListener('input', function() {
            // Clear error state when user starts typing
            if (this.classList.contains('error')) {
                clearFieldError(this);
            }
        });
    });
});

function validateSingleField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    
    // Clear existing errors
    clearFieldError(field);
    
    // Check if required field is empty
    const requiredFields = ['name', 'email', 'occasionType', 'timeline', 'budget', 'message'];
    if (requiredFields.includes(fieldName) && !value) {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    // Specific field validations
    switch (fieldName) {
        case 'email':
            if (value && !validateEmail(value)) {
                showFieldError(field, 'Please enter a valid email address');
                return false;
            }
            break;
            
        case 'phone':
            if (value && !validatePhone(value)) {
                showFieldError(field, 'Please enter a valid phone number');
                return false;
            }
            break;
            
        case 'message':
            if (value && value.length < 10) {
                showFieldError(field, 'Please provide more details (at least 10 characters)');
                return false;
            }
            break;
    }
    
    return true;
}

// Character counter for message field
document.addEventListener('DOMContentLoaded', function() {
    const messageField = document.getElementById('message');
    if (messageField) {
        const maxLength = 1000;
        
        // Create character counter
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.style.fontSize = '0.75rem';
        counter.style.color = '#6b7280';
        counter.style.textAlign = 'right';
        counter.style.marginTop = '0.25rem';
        
        messageField.parentNode.appendChild(counter);
        
        function updateCounter() {
            const currentLength = messageField.value.length;
            counter.textContent = `${currentLength}/${maxLength} characters`;
            
            if (currentLength > maxLength * 0.9) {
                counter.style.color = '#f59e0b';
            } else {
                counter.style.color = '#6b7280';
            }
        }
        
        messageField.addEventListener('input', updateCounter);
        updateCounter(); // Initial count
    }
});

console.log('Contact form functionality loaded');
