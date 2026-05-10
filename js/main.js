document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Change icon based on state
            if (navLinks.classList.contains('active')) {
                mobileBtn.innerHTML = '✕';
            } else {
                mobileBtn.innerHTML = '☰';
            }
        });
    }

    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Scroll Animations
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // Make cards clickable
    const newsCards = document.querySelectorAll('.news-card');
    newsCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            // Prevent duplicate clicks if the user clicked directly on the anchor
            if (e.target.closest('a')) return;
            
            // Find the link inside the card and navigate
            const link = card.querySelector('.card-title a');
            if (link) {
                window.location.href = link.href;
            } else {
                window.location.href = 'article.html';
            }
        });
    });

    // Make hero section clickable
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.cursor = 'pointer';
        hero.addEventListener('click', () => {
            window.location.href = 'article.html';
        });
    }

    // --- NEW COOL FEATURES ---
    
    // 1. Currency Ticker Injection
    const tickerHTML = `
        <div class="currency-ticker">
            <span>USD: 3.25 <span class="up">▲</span></span>
            <span>EUR: 3.51 <span class="down">▼</span></span>
            <span>RUB: 3.48 <span class="up">▲</span></span>
            <span>PLN: 0.81 <span class="up">▲</span></span>
            <span style="color: var(--accent-color); margin-left: auto;">Курсы НБ РБ на сегодня</span>
        </div>
    `;
    document.body.insertAdjacentHTML('afterbegin', tickerHTML);
    document.body.classList.add('has-ticker');

    // 2. Scroll Progress Bar
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    document.body.appendChild(progressBar);

    // 3. Back to Top Button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'back-to-top';
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.title = 'Наверх';
    document.body.appendChild(backToTopBtn);

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Update Progress Bar and Back to Top visibility on scroll
    window.addEventListener('scroll', () => {
        // Progress bar logic
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';

        // Back to top button logic
        if (winScroll > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // --- EVEN MORE COOL FEATURES ---

    // 4. Theme Toggle
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        // Check local storage for theme
        const savedTheme = localStorage.getItem('theme') || 'dark';
        document.body.setAttribute('data-theme', savedTheme);
        themeBtn.innerHTML = savedTheme === 'dark' ? '☀️' : '🌙';

        themeBtn.addEventListener('click', () => {
            const currentTheme = document.body.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeBtn.innerHTML = newTheme === 'dark' ? '☀️' : '🌙';
        });
    }

    // 5. Modals Logic
    const modals = {
        search: document.getElementById('search-modal'),
        bookmarks: document.getElementById('bookmarks-modal'),
        newsletter: document.getElementById('newsletter-modal')
    };

    const btns = {
        search: document.getElementById('search-btn'),
        bookmarks: document.getElementById('bookmarks-btn')
    };

    const closeBtns = {
        search: document.getElementById('close-search'),
        bookmarks: document.getElementById('close-bookmarks'),
        newsletter: document.getElementById('close-newsletter')
    };

    // Open modals
    if (btns.search && modals.search) btns.search.addEventListener('click', () => modals.search.classList.add('active'));
    if (btns.bookmarks && modals.bookmarks) btns.bookmarks.addEventListener('click', () => modals.bookmarks.classList.add('active'));

    // Close modals
    Object.keys(closeBtns).forEach(key => {
        if (closeBtns[key] && modals[key]) {
            closeBtns[key].addEventListener('click', () => modals[key].classList.remove('active'));
        }
    });

    // Close on outside click
    window.addEventListener('click', (e) => {
        Object.values(modals).forEach(modal => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // 6. Fake Newsletter Popup on load (after 5 seconds)
    if (modals.newsletter && !localStorage.getItem('newsletter_shown')) {
        setTimeout(() => {
            modals.newsletter.classList.add('active');
            localStorage.setItem('newsletter_shown', 'true');
        }, 5000);
    }

    const subscribeBtn = document.getElementById('subscribe-btn');
    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', () => {
            const input = document.getElementById('newsletter-email');
            if (input && input.value.includes('@')) {
                subscribeBtn.innerHTML = 'Успешно!';
                subscribeBtn.style.backgroundColor = '#10b981';
                setTimeout(() => modals.newsletter.classList.remove('active'), 2000);
            } else {
                alert('Пожалуйста, введите корректный email.');
            }
        });
    }

    // 7. Simulated Weather Widget in Header
    const weatherHTML = `
        <div class="weather-widget" style="display:flex; align-items:center; gap:5px; font-size:0.9rem; color:var(--text-secondary);">
            <span>Минск:</span>
            <span>+18°C ☀️</span>
        </div>
    `;
    const navLinksContainer = document.querySelector('.nav-links');
    if (navLinksContainer) {
        navLinksContainer.insertAdjacentHTML('beforeend', weatherHTML);
    }

    // --- FINAL STAGE: Preloader, Search, and Bookmarks ---
    
    // 8. Preloader
    const preloaderHTML = `
        <div id="preloader">
            <div class="loader"></div>
        </div>
    `;
    document.body.insertAdjacentHTML('afterbegin', preloaderHTML);
    const preloader = document.getElementById('preloader');
    
    // Simulate loading time for effect, or hide on load
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (preloader) preloader.classList.add('hidden');
        }, 500);
    });
    // Fallback if load event already fired
    setTimeout(() => {
        if (preloader && !preloader.classList.contains('hidden')) {
            preloader.classList.add('hidden');
        }
    }, 1500);

    // 9. Bookmarks Functionality
    let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
    
    function renderBookmarks() {
        const bookmarksList = document.getElementById('bookmarks-list');
        if (!bookmarksList) return;
        
        if (bookmarks.length === 0) {
            bookmarksList.innerHTML = '<p>У вас пока нет сохраненных статей.</p>';
            return;
        }
        
        bookmarksList.innerHTML = '';
        bookmarks.forEach((bm, index) => {
            const itemHTML = `
                <div class="bookmark-item">
                    <img src="${bm.img}" alt="${bm.tag}">
                    <div class="bookmark-item-content">
                        <h4 class="bookmark-item-title"><a href="${bm.link}">${bm.title}</a></h4>
                        <button class="remove-bookmark-btn" data-id="${bm.id}">Удалить из сохраненного</button>
                    </div>
                </div>
            `;
            bookmarksList.insertAdjacentHTML('beforeend', itemHTML);
        });
        
        // Add remove event listeners
        document.querySelectorAll('.remove-bookmark-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                bookmarks = bookmarks.filter(b => b.id !== id);
                localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
                renderBookmarks();
                updateBookmarkButtons();
            });
        });
    }
    
    function updateBookmarkButtons() {
        document.querySelectorAll('.bookmark-card-btn').forEach(btn => {
            const id = btn.getAttribute('data-id');
            if (bookmarks.some(b => b.id === id)) {
                btn.classList.add('saved');
                btn.innerHTML = '★';
                btn.title = 'Удалить из сохраненного';
            } else {
                btn.classList.remove('saved');
                btn.innerHTML = '🔖';
                btn.title = 'Сохранить';
            }
        });
    }

    // Inject bookmark buttons into cards
    document.querySelectorAll('.news-card').forEach((card, index) => {
        const id = 'card-' + index + '-' + window.location.pathname;
        const imgWrapper = card.querySelector('.card-img-wrapper');
        
        if (imgWrapper && !card.querySelector('.bookmark-card-btn')) {
            const btn = document.createElement('button');
            btn.className = 'bookmark-card-btn';
            btn.setAttribute('data-id', id);
            
            // Stop propagation so clicking bookmark doesn't open the card
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                
                const title = card.querySelector('.card-title')?.textContent.trim() || 'Без названия';
                const link = card.querySelector('.card-title a')?.href || '#';
                const img = card.querySelector('.card-img')?.src || '';
                const tag = card.querySelector('.card-tag')?.textContent || 'Новость';
                
                if (bookmarks.some(b => b.id === id)) {
                    // Remove
                    bookmarks = bookmarks.filter(b => b.id !== id);
                } else {
                    // Add
                    bookmarks.push({ id, title, link, img, tag });
                }
                
                localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
                updateBookmarkButtons();
                renderBookmarks();
            });
            
            imgWrapper.appendChild(btn);
        }
    });
    
    // Initial render
    updateBookmarkButtons();
    renderBookmarks();

    // 10. Local Search Functionality
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.querySelector('#search-modal .modal-btn');
    const searchResults = document.getElementById('search-results');
    
    function performSearch() {
        if (!searchInput || !searchResults) return;
        
        const query = searchInput.value.trim().toLowerCase();
        searchResults.innerHTML = '';
        
        if (query.length < 2) {
            searchResults.innerHTML = '<p>Введите хотя бы 2 символа для поиска.</p>';
            return;
        }
        
        // Search in local page cards
        const allCards = document.querySelectorAll('.news-card');
        const results = [];
        
        allCards.forEach(card => {
            const title = card.querySelector('.card-title')?.textContent || '';
            const excerpt = card.querySelector('.card-excerpt')?.textContent || '';
            const link = card.querySelector('.card-title a')?.href || '#';
            
            if (title.toLowerCase().includes(query) || excerpt.toLowerCase().includes(query)) {
                results.push({ title, excerpt, link });
            }
        });
        
        if (results.length === 0) {
            searchResults.innerHTML = '<p>По вашему запросу ничего не найдено.</p>';
        } else {
            results.forEach(res => {
                const itemHTML = `
                    <div class="search-result-item">
                        <h4 class="search-result-title"><a href="${res.link}">${res.title}</a></h4>
                        <p class="search-result-excerpt">${res.excerpt}</p>
                    </div>
                `;
                searchResults.insertAdjacentHTML('beforeend', itemHTML);
            });
        }
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

});

