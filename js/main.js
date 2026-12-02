// =====================================================
// HERO SLIDER
// =====================================================

(function() {
    'use strict';

    function initHeroSlider() {
        const slider = document.querySelector('.hero-slider');
        if (!slider) return;

        const slides = slider.querySelectorAll('.hero-slide');
        const indicators = document.querySelectorAll('.hero-indicators .indicator');
        const prevBtn = document.querySelector('.hero-prev');
        const nextBtn = document.querySelector('.hero-next');

        let currentIndex = 0;
        let slideInterval;
        const SLIDE_DURATION = 5000;

        function initSlider() {
            if (slides.length > 0) {
                slides[0].classList.add('active');
                if (indicators[0]) indicators[0].classList.add('active');
            }
            startAutoSlide();
        }

        function goToSlide(index) {
            if (index >= slides.length) index = 0;
            if (index < 0) index = slides.length - 1;

            slides.forEach(slide => slide.classList.remove('active'));
            indicators.forEach(ind => ind.classList.remove('active'));

            slides[index].classList.add('active');
            if (indicators[index]) indicators[index].classList.add('active');

            currentIndex = index;
            resetAutoSlide();
        }

        function nextSlide() {
            goToSlide(currentIndex + 1);
        }

        function prevSlide() {
            goToSlide(currentIndex - 1);
        }

        function startAutoSlide() {
            slideInterval = setInterval(nextSlide, SLIDE_DURATION);
        }

        function resetAutoSlide() {
            clearInterval(slideInterval);
            startAutoSlide();
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => goToSlide(index));
        });

        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.addEventListener('mouseenter', () => clearInterval(slideInterval));
            heroSection.addEventListener('mouseleave', startAutoSlide);
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') prevSlide();
            if (e.key === 'ArrowRight') nextSlide();
        });

        let touchStartX = 0;
        let touchEndX = 0;

        heroSection?.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        heroSection?.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) nextSlide();
                else prevSlide();
            }
        }

        initSlider();
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeroSlider);
    } else {
        initHeroSlider();
    }
})();


// =====================================================
// MOBILE MENU
// =====================================================

(function() {
    'use strict';

    function initMobileMenu() {
        const mobileMenuBtn = document.querySelector('.mobile-menu-button');
        const mainNav = document.querySelector('.main-navigation');

        if (mobileMenuBtn && mainNav) {
            mobileMenuBtn.addEventListener('click', () => {
                const isOpen = mainNav.classList.toggle('active');
                mobileMenuBtn.setAttribute('aria-expanded', isOpen);
                mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Đóng menu' : 'Mở menu');
            });

            // Submenu toggle for mobile
            const submenuToggles = mainNav.querySelectorAll('.submenu-toggle');
            submenuToggles.forEach(toggle => {
                toggle.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
                    const parentItem = toggle.closest('.has-submenu');

                    // Close all other submenus
                    submenuToggles.forEach(t => {
                        t.setAttribute('aria-expanded', 'false');
                        t.closest('.has-submenu').classList.remove('submenu-open');
                    });

                    // Toggle current submenu
                    if (!isExpanded) {
                        toggle.setAttribute('aria-expanded', 'true');
                        parentItem.classList.add('submenu-open');
                    } else {
                        toggle.setAttribute('aria-expanded', 'false');
                        parentItem.classList.remove('submenu-open');
                    };
                });
            });

            mainNav.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    mainNav.classList.remove('active');
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    mobileMenuBtn.setAttribute('aria-label', 'Mở menu');

                    // Close all submenus
                    submenuToggles.forEach(t => {
                        t.setAttribute('aria-expanded', 'false');
                        t.closest('.has-submenu').classList.remove('submenu-open');
                    });
                });
            });

            document.addEventListener('click', (e) => {
                if (!mainNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                    mainNav.classList.remove('active');
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    mobileMenuBtn.setAttribute('aria-label', 'Mở menu');

                    // Close all submenus
                    submenuToggles.forEach(t => {
                        t.setAttribute('aria-expanded', 'false');
                        t.closest('.has-submenu').classList.remove('submenu-open');
                    });
                }
            });
        }
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMobileMenu);
    } else {
        initMobileMenu();
    }
})();


// =====================================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// =====================================================

(function() {
    'use strict';

    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSmoothScroll);
    } else {
        initSmoothScroll();
    }
})();


// =====================================================
// PROJECTS PAGE FUNCTIONALITY
// =====================================================

(function() {
    'use strict';

    function initProjectsPage() {
        // Only run on projects page
        if (!document.getElementById('projectsGrid')) return;

        const projectsGrid = document.getElementById('projectsGrid');
        const projectCards = projectsGrid.querySelectorAll('.project-card');
        const filterTabs = document.querySelectorAll('.filter-tab');
        const searchInput = document.getElementById('projectSearch');
        const loadMoreBtn = document.getElementById('loadMoreProjects');

        // Counter animation for stats
        function animateCounters() {
            const counters = document.querySelectorAll('.stat-number[data-count]');
            counters.forEach(counter => {
                const target = parseInt(counter.dataset.count);
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current).toLocaleString('vi-VN');
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toLocaleString('vi-VN');
                    }
                };

                // Start when in viewport
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            updateCounter();
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.5 });

                observer.observe(counter);
            });
        }

        // Filter by category tabs
        filterTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                filterTabs.forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
                filterProjects();
            });
        });

        // Search functionality
        if (searchInput) {
            let searchTimeout;
            searchInput.addEventListener('input', () => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(filterProjects, 200);
            });
        }

        function filterProjects() {
            const activeFilter = document.querySelector('.filter-tab.active')?.dataset.filter || 'all';
            const searchTerm = searchInput?.value.toLowerCase().trim() || '';

            let visibleCount = 0;

            projectCards.forEach(card => {
                const category = card.dataset.category;
                const title = card.querySelector('.project-title a')?.textContent.toLowerCase() || '';
                const location = card.querySelector('.project-location')?.textContent.toLowerCase() || '';
                const description = card.querySelector('.project-description')?.textContent.toLowerCase() || '';

                let show = true;

                // Category filter
                if (activeFilter !== 'all' && category !== activeFilter) {
                    show = false;
                }

                // Search filter
                if (searchTerm && !title.includes(searchTerm) && !location.includes(searchTerm) && !description.includes(searchTerm)) {
                    show = false;
                }

                if (show) {
                    card.style.display = 'block';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            // Update load more button visibility
            if (loadMoreBtn) {
                loadMoreBtn.style.display = visibleCount === projectCards.length ? 'none' : 'inline-flex';
            }
        }

        // Load more functionality (demo)
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                loadMoreBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang tải...';
                loadMoreBtn.disabled = true;

                setTimeout(() => {
                    // In real implementation, fetch more projects via AJAX
                    loadMoreBtn.innerHTML = '<i class="fa-solid fa-check"></i> Đã tải hết';
                    setTimeout(() => {
                        loadMoreBtn.style.display = 'none';
                    }, 2000);
                }, 1000);
            });
        }

        // Initialize
        animateCounters();
        filterProjects();
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initProjectsPage);
    } else {
        initProjectsPage();
    }
})();


// =====================================================
// KNOWLEDGE PAGE FUNCTIONALITY
// =====================================================

(function() {
    'use strict';

    function initKnowledgePage() {
        // Only run on knowledge page
        if (!document.getElementById('knowledgeGrid')) return;

        const knowledgeGrid = document.getElementById('knowledgeGrid');
        const articleCards = knowledgeGrid.querySelectorAll('.knowledge-article');
        const filterTabs = document.querySelectorAll('.knowledge-tab');

        // Filter by category tabs
        filterTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                filterTabs.forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');

                const activeFilter = tab.dataset.category || 'all';

                articleCards.forEach(card => {
                    const category = card.dataset.category;

                    if (activeFilter === 'all' || category === activeFilter) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initKnowledgePage);
    } else {
        initKnowledgePage();
    }
})();