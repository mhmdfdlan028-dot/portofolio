// ===== DATA BUKU DUMMY =====
const books = [
    {
        id: 1,
        title: "Pemrograman Web dengan PHP",
        author: "Andi Wijaya",
        year: 2024,
        status: "Tersedia",
        image: "assets/images/buku1.jpg"
    },
    {
        id: 2,
        title: "Data Science untuk Pemula",
        author: "Siti Rahma",
        year: 2023,
        status: "Dipinjam",
        image: "assets/images/buku2.jpg"
    },
    {
        id: 3,
        title: "Desain UI/UX Modern",
        author: "Budi Santoso",
        year: 2024,
        status: "Tersedia",
        image: "assets/images/buku3.jpg"
    },
    {
        id: 4,
        title: "Machine Learning Dasar",
        author: "Dewi Lestari",
        year: 2023,
        status: "Tersedia",
        image: "assets/images/buku4.jpg"
    },
    {
        id: 5,
        title: "Cloud Computing 101",
        author: "Rizky Fadillah",
        year: 2024,
        status: "Dipinjam",
        image: "assets/images/buku5.jpg"
    },
    {
        id: 6,
        title: "Digital Marketing Strategy",
        author: "Maya Sari",
        year: 2023,
        status: "Tersedia",
        image: "assets/images/buku6.jpg"
    },
    {
        id: 7,
        title: "Cyber Security Essentials",
        author: "Eko Prasetyo",
        year: 2024,
        status: "Tersedia",
        image: "assets/images/buku7.jpg"
    },
    {
        id: 8,
        title: "Mobile App Development",
        author: "Rina Anggraeni",
        year: 2023,
        status: "Dipinjam",
        image: "assets/images/buku8.jpg"
    }
];

// ===== RENDER BUKU DI HALAMAN BERANDA =====
function renderNewBooks() {
    const grid = document.getElementById('newBooksGrid');
    if (!grid) return;
    
    // Tampilkan 4 buku terbaru
    const latestBooks = books.slice(0, 4);
    
    grid.innerHTML = latestBooks.map(book => `
        <div class="book-card" onclick="detailBook(${book.id})">
            <img src="${book.image}" alt="${book.title}" onerror="this.src='https://via.placeholder.com/300x220/2c3e50/ffffff?text=${encodeURIComponent(book.title)}'">
            <div class="book-info">
                <h4>${book.title}</h4>
                <p class="author">${book.author}</p>
                <p class="year">${book.year}</p>
                <span class="book-status ${book.status === 'Tersedia' ? 'status-tersedia' : 'status-dipinjam'}">
                    ${book.status}
                </span>
            </div>
        </div>
    `).join('');
}

// ===== DETAIL BUKU (SEMENTARA) =====
function detailBook(id) {
    const book = books.find(b => b.id === id);
    if (book) {
        alert(`📖 ${book.title}\n✍️ ${book.author}\n📅 ${book.year}\n📌 Status: ${book.status}`);
    }
}

// ===== HAMBURGER MENU =====
function toggleMenu() {
    const menu = document.querySelector('.nav-menu');
    if (menu) {
        menu.classList.toggle('active');
    }
}

// ===== SCROLL ANIMASI =====
function animateOnScroll() {
    const cards = document.querySelectorAll('.book-card, .service-card, .stat-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
    renderNewBooks();
    animateOnScroll();
    
    // Event hamburger
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }
});