// ========================================
// MAIN JAVASCRIPT
// ========================================

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initScrollToTop();
    initDarkMode();
    initCounterAnimation();
    initBookCards();
    initHamburger();
});

// ===== NAVBAR SCROLL =====
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== SCROLL TO TOP =====
function initScrollToTop() {
    const button = document.getElementById('scrollToTop');
    if (!button) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            button.classList.add('show');
        } else {
            button.classList.remove('show');
        }
    });
    
    button.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== DARK MODE =====
function initDarkMode() {
    const toggle = document.getElementById('darkModeToggle');
    if (!toggle) return;
    
    // Cek preferensi yang tersimpan
    const darkMode = localStorage.getItem('darkMode');
    if (darkMode === 'true') {
        document.body.classList.add('dark-mode');
        toggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    toggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'true');
            this.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            localStorage.setItem('darkMode', 'false');
            this.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
}

// ===== COUNTER ANIMATION =====
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    if (!counters.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = Math.ceil(target / 80);
    const duration = 2000;
    const stepTime = duration / 80;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = current.toLocaleString();
    }, stepTime);
}

// ===== BOOK CARDS =====
function initBookCards() {
    const newBooksGrid = document.getElementById('newBooksGrid');
    const popularBooksGrid = document.getElementById('popularBooksGrid');
    
    // Render buku baru (4 terbaru)
    if (newBooksGrid && typeof booksData !== 'undefined') {
        const newBooks = booksData.filter(b => b.isNew).slice(0, 4);
        newBooksGrid.innerHTML = renderBookCards(newBooks);
    }
    
    // Render buku populer (4 terpopuler)
    if (popularBooksGrid && typeof booksData !== 'undefined') {
        const popularBooks = booksData.filter(b => b.isPopular).slice(0, 4);
        popularBooksGrid.innerHTML = renderBookCards(popularBooks);
    }
}

function renderBookCards(books) {
    return books.map(book => `
        <div class="book-card" onclick="window.location.href='buku-detail.html?id=${book.id}'">
            <div class="book-image">
                <img src="${book.image}" alt="${book.title}" 
                     onerror="this.src='https://via.placeholder.com/300x240/2c3e50/ffffff?text=${encodeURIComponent(book.title)}'">
                ${book.isNew ? '<span class="book-badge badge-new">Baru</span>' : ''}
                ${book.isBest ? '<span class="book-badge badge-best">Best Seller</span>' : ''}
                ${book.isPopular ? '<span class="book-badge badge-popular">Populer</span>' : ''}
            </div>
            <div class="book-info">
                <h4>${book.title}</h4>
                <p class="author"><i class="fas fa-user"></i> ${book.author}</p>
                <div class="meta">
                    <span class="year"><i class="fas fa-calendar"></i> ${book.year}</span>
                    <span class="book-status ${book.status === 'Tersedia' ? 'status-tersedia' : 'status-dipinjam'}">
                        ${book.status}
                    </span>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== HAMBURGER MENU =====
function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Tutup menu saat klik link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// ===== FUNGSI GLOBAL =====
function detailBook(id) {
    if (typeof booksData !== 'undefined') {
        const book = booksData.find(b => b.id === id);
        if (book) {
            alert(`📖 ${book.title}\n✍️ ${book.author}\n📅 ${book.year}\n📌 Status: ${book.status}\n⭐ Rating: ${book.rating}`);
        }
    }
}

// ===== FILTER & SEARCH (untuk halaman koleksi) =====
function filterBooks() {
    const searchInput = document.getElementById('searchInput');
    const filterSelect = document.getElementById('filterSelect');
    const grid = document.getElementById('allBooksGrid');
    
    if (!searchInput || !filterSelect || !grid || typeof booksData === 'undefined') return;
    
    const keyword = searchInput.value.toLowerCase();
    const filter = filterSelect.value;
    
    let filtered = booksData;
    
    if (filter !== 'semua') {
        filtered = filtered.filter(book => 
            book.status.toLowerCase() === filter.toLowerCase()
        );
    }
    
    if (keyword) {
        filtered = filtered.filter(book => 
            book.title.toLowerCase().includes(keyword) || 
            book.author.toLowerCase().includes(keyword)
        );
    }
    
    grid.innerHTML = renderBookCards(filtered);
}