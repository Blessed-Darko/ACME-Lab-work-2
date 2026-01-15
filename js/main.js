/**
 * ACME Labs - Main JavaScript File
 * Handles interactivity, navigation, search, and dark mode
 */

(function() {
    'use strict';

    // ========================================
    // Mobile Menu Toggle
    // ========================================
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });
    }

    // ========================================
    // Dark Mode Toggle
    // ========================================
    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    const html = document.documentElement;

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', currentTheme);
    updateDarkModeIcon(currentTheme);

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateDarkModeIcon(newTheme);
        });
    }

    function updateDarkModeIcon(theme) {
        if (darkModeToggle) {
            darkModeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    // ========================================
    // Smooth Scrolling
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#' || href === '#!') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // Tool Search and Filter (Tools Page)
    // ========================================
    const toolSearch = document.getElementById('tool-search');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const toolsContainer = document.getElementById('tools-container');
    const toolCards = toolsContainer ? toolsContainer.querySelectorAll('.tool-card') : [];

    // Search functionality
    if (toolSearch && toolCards.length > 0) {
        toolSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            filterTools(searchTerm, null);
        });
    }

    // Filter by category
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const category = button.dataset.category;
                const searchTerm = toolSearch ? toolSearch.value.toLowerCase().trim() : '';
                filterTools(searchTerm, category);
            });
        });
    }

    function filterTools(searchTerm, category) {
        if (!toolsContainer) return;

        const cards = toolsContainer.querySelectorAll('.tool-card');
        let visibleCount = 0;

        cards.forEach(card => {
            const cardText = card.textContent.toLowerCase();
            const cardCategory = card.dataset.category;
            
            const matchesSearch = !searchTerm || cardText.includes(searchTerm);
            const matchesCategory = !category || category === 'all' || cardCategory === category;

            if (matchesSearch && matchesCategory) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Show message if no results
        let noResultsMsg = toolsContainer.querySelector('.no-results');
        if (visibleCount === 0) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.className = 'no-results';
                noResultsMsg.style.cssText = 'grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-secondary);';
                noResultsMsg.textContent = 'No tools found matching your criteria.';
                toolsContainer.appendChild(noResultsMsg);
            }
        } else if (noResultsMsg) {
            noResultsMsg.remove();
        }
    }

    // ========================================
    // Expand/Collapse Experiment Details (Labs Page)
    // ========================================
    const expandButtons = document.querySelectorAll('.expand-btn');

    expandButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.dataset.target;
            const details = document.getElementById(targetId);

            if (details) {
                const isActive = details.classList.contains('active');
                
                // Close all other details
                document.querySelectorAll('.experiment-details').forEach(detail => {
                    if (detail !== details) {
                        detail.classList.remove('active');
                        const btn = detail.previousElementSibling;
                        if (btn && btn.classList.contains('expand-btn')) {
                            btn.textContent = 'Learn More ↓';
                        }
                    }
                });

                // Toggle current details
                if (isActive) {
                    details.classList.remove('active');
                    button.textContent = 'Learn More ↓';
                } else {
                    details.classList.add('active');
                    button.textContent = 'Show Less ↑';
                }
            }
        });
    });

    // ========================================
    // Resource Navigation (Resources Page)
    // ========================================
    const resourceNavLinks = document.querySelectorAll('.resources-nav .nav-link');

    resourceNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');

            // Update active link
            resourceNavLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Scroll to section
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Highlight active section on scroll
    const resourceArticles = document.querySelectorAll('.resource-article');
    const observerOptions = {
        root: null,
        rootMargin: '-100px 0px -66%',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                resourceNavLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    resourceArticles.forEach(article => {
        observer.observe(article);
    });

    // ========================================
    // Contact Form Handling
    // ========================================
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');

            // Simple validation
            if (!name || !email || !message) {
                showFormMessage('Please fill in all fields.', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Simulate form submission (since no backend)
            showFormMessage('Thank you for your message! We\'ll get back to you soon.', 'success');
            contactForm.reset();

            // In a real application, you would send the data to a server here
            console.log('Form submission:', { name, email, message });
        });
    }

    function showFormMessage(text, type) {
        if (formMessage) {
            formMessage.textContent = text;
            formMessage.className = `form-message ${type}`;
            formMessage.style.display = 'block';

            // Scroll to message
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            // Hide after 5 seconds for success messages
            if (type === 'success') {
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }
        }
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // ========================================
    // Initialize on Load
    // ========================================
    document.addEventListener('DOMContentLoaded', () => {
        console.log('ACME Labs website loaded successfully!');
    });

})();


