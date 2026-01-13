/**
 * Modern Vanilla JavaScript for Online Examination System
 * Advanced ES6+ features with modern patterns
 */

class ExamSystemApp {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.setupComponents();
        this.setupPerformanceOptimizations();
    }

    init() {
        // Initialize application state
        this.state = {
            isMobileMenuOpen: false,
            currentTheme: 'light',
            notifications: [],
            isLoading: false
        };

        // Performance monitoring
        this.performance = {
            startTime: performance.now(),
            metrics: new Map()
        };

        // Initialize modern features
        this.initializeTheme();
        this.initializeNotifications();
        this.initializeAnimations();
    }

    setupEventListeners() {
        // Mobile menu functionality
        this.setupMobileMenu();
        
        // Enhanced form validation
        this.setupAdvancedFormValidation();
        
        // Interactive components
        this.setupInteractiveComponents();
        
        // Keyboard shortcuts
        this.setupKeyboardShortcuts();
        
        // Performance monitoring
        this.setupPerformanceMonitoring();
    }

    setupMobileMenu() {
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('mobileOverlay');

        if (mobileMenuToggle && sidebar && overlay) {
            // Toggle menu with animation
            mobileMenuToggle.addEventListener('click', () => {
                this.toggleMobileMenu(sidebar, overlay, mobileMenuToggle);
            });

            // Close menu on overlay click
            overlay.addEventListener('click', () => {
                this.closeMobileMenu(sidebar, overlay, mobileMenuToggle);
            });

            // Close menu on nav item click (mobile only)
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(item => {
                item.addEventListener('click', () => {
                    if (window.innerWidth <= 1024) {
                        this.closeMobileMenu(sidebar, overlay, mobileMenuToggle);
                    }
                });
            });

            // Handle window resize
            this.setupResizeHandler(sidebar, overlay, mobileMenuToggle);
        }
    }

    toggleMobileMenu(sidebar, overlay, toggle) {
        const isOpen = sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        this.state.isMobileMenuOpen = isOpen;
        
        // Animate icon
        const icon = toggle.querySelector('i');
        if (isOpen) {
            icon.classList.replace('fa-bars', 'fa-times');
            document.body.style.overflow = 'hidden';
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
            document.body.style.overflow = '';
        }

        // Add haptic feedback (if supported)
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
    }

    closeMobileMenu(sidebar, overlay, toggle) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        this.state.isMobileMenuOpen = false;
        
        const icon = toggle.querySelector('i');
        icon.classList.replace('fa-times', 'fa-bars');
        document.body.style.overflow = '';
    }

    setupResizeHandler(sidebar, overlay, toggle) {
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                if (window.innerWidth > 1024 && this.state.isMobileMenuOpen) {
                    this.closeMobileMenu(sidebar, overlay, toggle);
                }
            }, 250);
        });
    }

    setupAdvancedFormValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            // Real-time validation
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                input.addEventListener('blur', () => this.validateField(input));
                input.addEventListener('input', () => this.clearFieldError(input));
            });

            // Form submission
            form.addEventListener('submit', (e) => this.handleFormSubmit(e, form));
        });
    }

    validateField(field) {
        const isValid = this.checkFieldValidity(field);
        const errorMessage = this.getErrorMessage(field);
        
        this.showFieldValidation(field, isValid, errorMessage);
        return isValid;
    }

    checkFieldValidity(field) {
        if (field.hasAttribute('required') && !field.value.trim()) {
            return false;
        }
        
        if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(field.value);
        }
        
        if (field.pattern) {
            const pattern = new RegExp(field.pattern);
            return pattern.test(field.value);
        }
        
        if (field.type === 'number' && field.min && field.max) {
            const num = parseFloat(field.value);
            return num >= parseFloat(field.min) && num <= parseFloat(field.max);
        }
        
        return true;
    }

    getErrorMessage(field) {
        if (field.hasAttribute('required') && !field.value.trim()) {
            return 'This field is required';
        }
        
        if (field.type === 'email') {
            return 'Please enter a valid email address';
        }
        
        if (field.pattern) {
            return 'Please match the required format';
        }
        
        return 'Please enter a valid value';
    }

    showFieldValidation(field, isValid, errorMessage) {
        const parent = field.closest('.form-group') || field.parentElement;
        let errorElement = parent.querySelector('.field-error');
        
        if (!isValid) {
            field.classList.add('error');
            if (!errorElement) {
                errorElement = document.createElement('div');
                errorElement.className = 'field-error';
                errorElement.style.cssText = `
                    color: var(--color-danger);
                    font-size: 0.875rem;
                    margin-top: 0.25rem;
                    display: block;
                `;
                parent.appendChild(errorElement);
            }
            errorElement.textContent = errorMessage;
        } else {
            field.classList.remove('error');
            if (errorElement) {
                errorElement.remove();
            }
        }
    }

    clearFieldError(field) {
        if (field.classList.contains('error')) {
            this.validateField(field);
        }
    }

    handleFormSubmit(e, form) {
        const inputs = form.querySelectorAll('input, textarea, select');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            e.preventDefault();
            this.showNotification('Please correct the errors in the form', 'error');
            
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        } else {
            // If valid, show loading state on submit button
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                this.setButtonLoading(submitBtn, true);
                
                // Fallback: Re-enable after 10 seconds if page doesn't reload
                setTimeout(() => {
                    if (submitBtn.dataset.isLoading === 'true') {
                        this.setButtonLoading(submitBtn, false);
                    }
                }, 10000);
            }
        }
    }

    setupInteractiveComponents() {
        // Enhanced delete confirmations
        this.setupDeleteConfirmations();
        
        // Auto-hide notifications
        this.setupAutoHideNotifications();
        
        // Advanced button interactions
        this.setupAdvancedButtonInteractions();
        
        // Loading states
        this.setupLoadingStates();
        
        // Tooltips
        this.setupTooltips();
        
        // Button ripple effects
        this.setupRippleEffects();
        
        // Button animations
        this.setupButtonAnimations();
    }

    setupDeleteConfirmations() {
        const deleteButtons = document.querySelectorAll('[data-confirm-delete]');
        
        deleteButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const message = button.dataset.confirmDelete || 'Are you sure you want to delete this item?';
                
                if (!this.showCustomConfirm(message)) {
                    e.preventDefault();
                }
            });
        });
    }

    showCustomConfirm(message) {
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'confirm-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            backdrop-filter: blur(4px);
        `;
        
        const dialog = document.createElement('div');
        dialog.style.cssText = `
            background: white;
            padding: 2rem;
            border-radius: 1rem;
            max-width: 400px;
            width: 90%;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        `;
        
        dialog.innerHTML = `
            <h3 style="margin: 0 0 1rem 0; color: var(--text-primary);">Confirm Delete</h3>
            <p style="margin: 0 0 1.5rem 0; color: var(--text-secondary);">${message}</p>
            <div style="display: flex; gap: 1rem; justify-content: flex-end;">
                <button class="btn btn-secondary confirm-cancel">Cancel</button>
                <button class="btn btn-danger confirm-delete">Delete</button>
            </div>
        `;
        
        modal.appendChild(dialog);
        document.body.appendChild(modal);
        
        return new Promise((resolve) => {
            const cancel = dialog.querySelector('.confirm-cancel');
            const confirm = dialog.querySelector('.confirm-delete');
            
            cancel.addEventListener('click', () => {
                modal.remove();
                resolve(false);
            });
            
            confirm.addEventListener('click', () => {
                modal.remove();
                resolve(true);
            });
            
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.remove();
                    resolve(false);
                }
            });
        });
    }

    setupAutoHideNotifications() {
        const alerts = document.querySelectorAll('.alert');
        
        alerts.forEach((alert, index) => {
            setTimeout(() => {
                this.fadeOut(alert);
            }, 5000 + (index * 500));
        });
    }

    fadeOut(element) {
        element.style.transition = 'opacity 0.5s, transform 0.5s';
        element.style.opacity = '0';
        element.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            element.remove();
        }, 500);
    }

    setupLoadingStates() {
        // Loading states are now handled in handleFormSubmit to ensure
        // the form submission process isn't interrupted by disabling the button
    }

    setupTooltips() {
        const tooltipElements = document.querySelectorAll('[data-tooltip]');
        
        tooltipElements.forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                this.showTooltip(e.target);
            });
            
            element.addEventListener('mouseleave', () => {
                this.hideTooltip();
            });
        });
    }

    showTooltip(element) {
        const text = element.dataset.tooltip;
        if (!text) return;
        
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = text;
        tooltip.style.cssText = `
            position: absolute;
            background: var(--bg-sidebar);
            color: white;
            padding: 0.5rem 0.75rem;
            border-radius: 0.375rem;
            font-size: 0.875rem;
            z-index: 9999;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.2s;
        `;
        
        document.body.appendChild(tooltip);
        
        const rect = element.getBoundingClientRect();
        tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
        
        setTimeout(() => {
            tooltip.style.opacity = '1';
        }, 10);
        
        this.currentTooltip = tooltip;
    }

    hideTooltip() {
        if (this.currentTooltip) {
            this.currentTooltip.style.opacity = '0';
            setTimeout(() => {
                this.currentTooltip.remove();
            }, 200);
            this.currentTooltip = null;
        }
    }

    setupAdvancedButtonInteractions() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            // Enhanced hover effects
            button.addEventListener('mouseenter', () => {
                this.addHoverEffect(button);
            });
            
            button.addEventListener('mouseleave', () => {
                this.removeHoverEffect(button);
            });
            
            // Enhanced click effects
            button.addEventListener('click', (e) => {
                this.addClickEffect(button, e);
            });
            
            // Focus effects
            button.addEventListener('focus', () => {
                this.addFocusEffect(button);
            });
            
            button.addEventListener('blur', () => {
                this.removeFocusEffect(button);
            });
            
            // Button state management
            this.setupButtonStates(button);
        });
    }

    addHoverEffect(button) {
        if (button.disabled) return;
        
        // Add subtle glow effect
        button.style.boxShadow = button.style.boxShadow + ', 0 0 20px rgba(99, 102, 241, 0.3)';
        
        // Add subtle scale animation
        button.style.transform = button.style.transform.replace('scale(1)', '') + ' scale(1.02)';
    }

    removeHoverEffect(button) {
        if (button.disabled) return;
        
        // Remove glow effect
        const originalShadow = button.style.boxShadow.replace(', 0 0 20px rgba(99, 102, 241, 0.3)', '');
        button.style.boxShadow = originalShadow;
        
        // Remove scale animation
        button.style.transform = button.style.transform.replace('scale(1.02)', '').trim() || 'scale(1)';
    }

    addClickEffect(button, event) {
        if (button.disabled) return;
        
        // Create ripple effect
        this.createRipple(button, event);
        
        // Add pulse animation
        button.style.animation = 'pulse 0.3s ease-out';
        
        setTimeout(() => {
            button.style.animation = '';
        }, 300);
    }

    addFocusEffect(button) {
        if (button.disabled) return;
        
        // Enhanced focus ring
        button.style.outline = 'none';
        button.style.boxShadow = button.style.boxShadow + ', 0 0 0 4px rgba(99, 102, 241, 0.2)';
    }

    removeFocusEffect(button) {
        // Remove focus ring
        const originalShadow = button.style.boxShadow.replace(', 0 0 0 4px rgba(99, 102, 241, 0.2)', '');
        button.style.boxShadow = originalShadow;
    }

    setupButtonStates(button) {
        // Track button state
        button.dataset.originalText = button.textContent;
        button.dataset.isLoading = 'false';
        
        // Add keyboard support
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.addClickEffect(button, e);
                setTimeout(() => button.click(), 100);
            }
        });
    }

    setupRippleEffects() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.createRipple(button, e);
            });
        });
    }

    createRipple(button, event) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
        `;
        
        // Add ripple styles if not already added
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes ripple-animation {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
                @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(0.95); }
                    100% { transform: scale(1); }
                }
                .ripple {
                    overflow: hidden;
                }
            `;
            document.head.appendChild(style);
        }
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    setupButtonAnimations() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach((button, index) => {
            // Staggered entrance animation
            setTimeout(() => {
                button.style.opacity = '0';
                button.style.transform = 'translateY(20px)';
                button.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                
                setTimeout(() => {
                    button.style.opacity = '1';
                    button.style.transform = 'translateY(0)';
                }, 50);
            }, index * 100);
            
            // Add hover sound effect (if supported)
            button.addEventListener('mouseenter', () => {
                this.playHoverSound();
            });
            
            // Add click sound effect (if supported)
            button.addEventListener('click', () => {
                this.playClickSound();
            });
        });
    }

    playHoverSound() {
        // Create subtle hover sound using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (e) {
            // Audio not supported, silently fail
        }
    }

    playClickSound() {
        // Create subtle click sound using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 600;
            oscillator.type = 'sine';
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.05);
        } catch (e) {
            // Audio not supported, silently fail
        }
    }

    // Enhanced button loading state
    setButtonLoading(button, isLoading) {
        if (isLoading) {
            button.disabled = true;
            button.dataset.isLoading = 'true';
            button.classList.add('btn-loading');
            
            // Add loading spinner
            const spinner = document.createElement('i');
            spinner.className = 'fas fa-spinner fa-spin';
            spinner.style.marginRight = '8px';
            
            // Store original content
            if (!button.dataset.originalContent) {
                button.dataset.originalContent = button.innerHTML;
            }
            
            // Update button content
            button.innerHTML = '';
            button.appendChild(spinner);
            button.appendChild(document.createTextNode('Loading...'));
            
            // Add loading animation
            button.style.animation = 'pulse 1s infinite';
        } else {
            button.disabled = false;
            button.dataset.isLoading = 'false';
            button.classList.remove('btn-loading');
            
            // Restore original content
            if (button.dataset.originalContent) {
                button.innerHTML = button.dataset.originalContent;
            }
            
            // Remove loading animation
            button.style.animation = '';
            
            // Add success feedback
            this.addSuccessFeedback(button);
        }
    }

    addSuccessFeedback(button) {
        // Add green flash for success
        const originalBackground = button.style.background;
        button.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        button.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            button.style.background = originalBackground;
            button.style.transform = 'scale(1)';
        }, 300);
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K for search (if implemented)
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                // Focus search input if exists
                const searchInput = document.querySelector('input[type="search"], input[placeholder*="search"]');
                if (searchInput) {
                    searchInput.focus();
                }
            }
            
            // Escape to close mobile menu
            if (e.key === 'Escape' && this.state.isMobileMenuOpen) {
                const sidebar = document.querySelector('.sidebar');
                const overlay = document.getElementById('mobileOverlay');
                const toggle = document.getElementById('mobileMenuToggle');
                this.closeMobileMenu(sidebar, overlay, toggle);
            }
        });
    }

    setupPerformanceOptimizations() {
        // Lazy loading for images
        this.setupLazyLoading();
        
        // Intersection Observer for animations
        this.setupIntersectionObserver();
        
        // Debounce resize events
        this.setupDebounce();
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }

    setupIntersectionObserver() {
        const animatedElements = document.querySelectorAll('[data-animate]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(el => observer.observe(el));
    }

    setupDebounce() {
        let timeoutId;
        const originalResize = window.onresize;
        
        window.onresize = () => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                if (originalResize) originalResize();
            }, 250);
        };
    }

    initializeTheme() {
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme') || 'light';
        this.state.currentTheme = savedTheme;
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    initializeNotifications() {
        // Request notification permission
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }

    initializeAnimations() {
        // Add smooth scrolling
        document.documentElement.style.scrollBehavior = 'smooth';
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 1rem;
            right: 1rem;
            background: var(--color-${type});
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: var(--shadow-lg);
            z-index: 9999;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    setupPerformanceMonitoring() {
        // Monitor page load performance
        window.addEventListener('load', () => {
            const loadTime = performance.now() - this.performance.startTime;
            console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
        });
    }

    // Utility methods
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Modern AJAX utility
class APIClient {
    constructor(baseURL = '') {
        this.baseURL = baseURL;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
                ...options.headers
            },
            ...options
        };

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    get(endpoint) {
        return this.request(endpoint);
    }

    post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    delete(endpoint) {
        return this.request(endpoint, {
            method: 'DELETE'
        });
    }
}

// Initialize the application
const app = new ExamSystemApp();
const api = new APIClient();

// Export for global access
window.ExamSystemApp = ExamSystemApp;
window.app = app;
window.api = api;

// Legacy support
function makeRequest(url, method, data, callback) {
    const options = { method };
    if (data) {
        options.body = JSON.stringify(data);
    }
    
    api.request(url, options)
        .then(response => {
            if (callback) callback(response);
        })
        .catch(error => {
            console.error('Request failed:', error);
        });
}
