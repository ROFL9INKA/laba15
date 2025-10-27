// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const modals = document.querySelectorAll('.modal');

// Slider variables
let currentSlideIndex = 0;
const totalSlides = 5;
let slideInterval;

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeModals();
    initializeForms();
    initializeAnimations();
    initializeSlider();
});

// Navigation functionality
function initializeNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            updateActiveNavLink(this);
        });
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const sectionTop = section.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

function updateActiveNavLink(activeLink) {
    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

// Modal functionality
function initializeModals() {
    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                closeModal(activeModal.id);
            }
        }
    });
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Modal functions
function showLoginModal() {
    showModal('loginModal');
}

function showRegisterModal() {
    showModal('registerModal');
}

function showProblemModal() {
    showModal('problemModal');
}

function showReviewModal() {
    showModal('reviewModal');
}

// Form functionality
function initializeForms() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Problem form
    const problemForm = document.getElementById('problemForm');
    if (problemForm) {
        problemForm.addEventListener('submit', handleProblemSubmission);
    }

    // Review form
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', handleReviewSubmission);
    }
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simulate login process
    showNotification('Вход выполнен успешно!', 'success');
    closeModal('loginModal');
    
    // Clear form
    e.target.reset();
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const phone = document.getElementById('registerPhone').value;
    
    // Simulate registration process
    showNotification('Регистрация прошла успешно!', 'success');
    closeModal('registerModal');
    
    // Clear form
    e.target.reset();
}

function handleProblemSubmission(e) {
    e.preventDefault();
    const category = document.getElementById('problemCategory').value;
    const description = document.getElementById('problemDescription').value;
    const urgency = document.getElementById('problemUrgency').value;
    
    // Simulate problem submission
    showNotification('Ваша заявка отправлена! Мы свяжемся с вами в ближайшее время.', 'success');
    closeModal('problemModal');
    
    // Clear form
    e.target.reset();
}

function handleReviewSubmission(e) {
    e.preventDefault();
    const name = document.getElementById('reviewName').value;
    const rating = document.querySelector('input[name="rating"]:checked').value;
    const text = document.getElementById('reviewText').value;
    
    // Simulate review submission
    showNotification('Спасибо за ваш отзыв!', 'success');
    closeModal('reviewModal');
    
    // Clear form
    e.target.reset();
}

// Service functions
function showServiceDetails(serviceType) {
    let message = '';
    switch(serviceType) {
        case 'standard':
            message = 'Стандартный пакет включает базовые консультации и помощь в простых юридических вопросах.';
            break;
        case 'premium':
            message = 'Премиум пакет включает полный спектр услуг с регистрацией и системой отзывов.';
            break;
        case 'about':
            message = 'Мы - команда профессиональных юристов с многолетним опытом работы.';
            break;
    }
    showNotification(message, 'info');
}

// Specialist functions
function callSpecialist(phoneNumber) {
    if (confirm(`Вы хотите позвонить по номеру ${phoneNumber}?`)) {
        // In a real app, this would initiate a phone call
        showNotification(`Звонок на номер ${phoneNumber}`, 'info');
    }
}

function orderCall(specialistId) {
    showNotification('Заявка на звонок отправлена! Специалист свяжется с вами в течение 30 минут.', 'success');
}

// Office functions
function showOfficeDetails(officeType) {
    let message = '';
    if (officeType === 'main') {
        message = 'Главный офис: г. Минск, пр. Независимости, 95. Работаем с 9:00 до 18:00.';
    } else {
        message = 'Филиал: г. Гомель, ул. Советская, 42. Работаем с 9:00 до 18:00.';
    }
    showNotification(message, 'info');
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

function getNotificationColor(type) {
    switch(type) {
        case 'success': return '#10b981';
        case 'error': return '#ef4444';
        case 'warning': return '#f59e0b';
        default: return '#3b82f6';
    }
}

// Animation functionality
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.service-card, .specialist-card, .review-card, .office-card');
    animatedElements.forEach(el => observer.observe(el));
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#fff';
        header.style.backdropFilter = 'none';
    }
});

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0.25rem;
        border-radius: 4px;
        transition: background-color 0.3s ease;
    }
    
    .notification-close:hover {
        background: rgba(255, 255, 255, 0.2);
    }
`;
document.head.appendChild(style);

// Slider functionality
function initializeSlider() {
    const reviewCards = document.querySelectorAll('.review-card');
    const dots = document.querySelectorAll('.dot');
    
    // Set initial state
    updateSlider();
    
    // Auto-slide every 5 seconds
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
    
    // Pause auto-slide on hover
    const sliderContainer = document.querySelector('.reviews-slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        sliderContainer.addEventListener('mouseleave', () => {
            slideInterval = setInterval(() => {
                changeSlide(1);
            }, 5000);
        });
    }
}

function changeSlide(direction) {
    const reviewCards = document.querySelectorAll('.review-card');
    const dots = document.querySelectorAll('.dot');
    
    // Remove active class from current slide
    reviewCards[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    // Calculate new index
    currentSlideIndex += direction;
    
    // Handle wrap-around
    if (currentSlideIndex >= totalSlides) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = totalSlides - 1;
    }
    
    // Add active class to new slide
    reviewCards[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
    
    // Update button states
    updateSliderButtons();
}

function currentSlide(slideNumber) {
    const reviewCards = document.querySelectorAll('.review-card');
    const dots = document.querySelectorAll('.dot');
    
    // Remove active class from current slide
    reviewCards[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    // Set new index
    currentSlideIndex = slideNumber - 1;
    
    // Add active class to new slide
    reviewCards[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
    
    // Update button states
    updateSliderButtons();
    
    // Reset auto-slide timer
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}

function updateSlider() {
    const reviewCards = document.querySelectorAll('.review-card');
    const dots = document.querySelectorAll('.dot');
    
    // Set all slides to inactive
    reviewCards.forEach(card => {
        card.classList.remove('active');
    });
    
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Set current slide to active
    reviewCards[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
    
    updateSliderButtons();
}

function updateSliderButtons() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    // Enable/disable buttons based on current slide
    if (prevBtn) {
        prevBtn.disabled = false; // Always enabled for circular navigation
    }
    
    if (nextBtn) {
        nextBtn.disabled = false; // Always enabled for circular navigation
    }
}

// Utility functions
function formatPhoneNumber(phone) {
    return phone.replace(/(\d{3})(\d{3})(\d{2})(\d{2})/, '+$1 $2 $3 $4');
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return re.test(phone);
}

// Export functions for global access
window.showLoginModal = showLoginModal;
window.showRegisterModal = showRegisterModal;
window.showProblemModal = showProblemModal;
window.showReviewModal = showReviewModal;
window.closeModal = closeModal;
window.showServiceDetails = showServiceDetails;
window.callSpecialist = callSpecialist;
window.orderCall = orderCall;
window.showOfficeDetails = showOfficeDetails;
window.changeSlide = changeSlide;
window.currentSlide = currentSlide;
