// ========================================
// عصير النجوم - Juice Bar Website JavaScript
// ========================================

// ========== Menu Data ==========
const menuData = [

    // ===== عصائر طازجة =====
    {
        id: 'J1',
        name: 'عصير برتقال طازج',
        category: 'fresh',
        categoryName: 'طازج',
        description: 'برتقال طازج معصور أمامك، غني بفيتامين C',
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&h=400&fit=crop',
        sizes: [
            { label: 'صغير',  short: 'S',  price: 8  },
            { label: 'وسط',   short: 'M',  price: 12 },
            { label: 'كبير',  short: 'L',  price: 16 }
        ]
    },
    {
        id: 'J2',
        name: 'عصير مانجو',
        category: 'fresh',
        categoryName: 'طازج',
        description: 'مانجو طازجة ناضجة مع لمسة ليمون منعشة',
        image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500&h=400&fit=crop',
        sizes: [
            { label: 'صغير', short: 'S', price: 10 },
            { label: 'وسط',  short: 'M', price: 15 },
            { label: 'كبير', short: 'L', price: 20 }
        ]
    },
    {
        id: 'J3',
        name: 'عصير فراولة',
        category: 'fresh',
        categoryName: 'طازج',
        description: 'فراولة حمراء طازجة مع قليل من السكر والثلج',
        image: 'https://images.unsplash.com/photo-1553530666-ba11a90a3abe?w=500&h=400&fit=crop',
        sizes: [
            { label: 'صغير', short: 'S', price: 10 },
            { label: 'وسط',  short: 'M', price: 15 },
            { label: 'كبير', short: 'L', price: 20 }
        ]
    },
    {
        id: 'J4',
        name: 'عصير ليمون نعناع',
        category: 'fresh',
        categoryName: 'طازج',
        description: 'ليمون طازج مع نعناع أخضر، منعش ومنعشة',
        image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=500&h=400&fit=crop',
        sizes: [
            { label: 'صغير', short: 'S', price: 8  },
            { label: 'وسط',  short: 'M', price: 12 },
            { label: 'كبير', short: 'L', price: 16 }
        ]
    },
    {
        id: 'J5',
        name: 'عصير رمان',
        category: 'fresh',
        categoryName: 'طازج',
        description: 'رمان طبيعي غني بمضادات الأكسدة',
        image: 'https://images.unsplash.com/photo-1553530666-ba11a90a3abe?w=500&h=400&fit=crop',
        sizes: [
            { label: 'صغير', short: 'S', price: 12 },
            { label: 'وسط',  short: 'M', price: 18 },
            { label: 'كبير', short: 'L', price: 24 }
        ]
    },

    // ===== عصائر مشكلة =====
    {
        id: 'M1',
        name: 'مشكل الفواكه',
        category: 'mixed',
        categoryName: 'مشكل',
        description: 'خلطة من أطيب الفواكه الطازجة - برتقال، مانجو، جوافة',
        image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=500&h=400&fit=crop',
        sizes: [
            { label: 'وسط',  short: 'M',  price: 18 },
            { label: 'كبير', short: 'L',  price: 25 }
        ]
    },
    {
        id: 'M2',
        name: 'خلطة الطاقة',
        category: 'mixed',
        categoryName: 'مشكل',
        description: 'موز، مانجو، عسل، وحليب - طاقة طبيعية لكل يومك',
        image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=500&h=400&fit=crop',
        sizes: [
            { label: 'وسط',  short: 'M',  price: 20 },
            { label: 'كبير', short: 'L',  price: 28 }
        ]
    },
    {
        id: 'M3',
        name: 'سموذي الخضار والفواكه',
        category: 'mixed',
        categoryName: 'مشكل',
        description: 'سبانخ، تفاح، زنجبيل، ليمون - صحة وطعم في كوب واحد',
        image: 'https://images.unsplash.com/photo-1638176066544-48769f72a9a9?w=500&h=400&fit=crop',
        sizes: [
            { label: 'وسط',  short: 'M',  price: 22 },
            { label: 'كبير', short: 'L',  price: 30 }
        ]
    },

    // ===== سموذي وشيك =====
    {
        id: 'K1',
        name: 'شيك موز',
        category: 'shakes',
        categoryName: 'شيك',
        description: 'موز طازج مع حليب بارد وعسل طبيعي - كريمي ولذيذ',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&h=400&fit=crop',
        sizes: [
            { label: 'وسط',  short: 'M',  price: 18 },
            { label: 'كبير', short: 'L',  price: 24 }
        ]
    },
    {
        id: 'K2',
        name: 'شيك شوكولاتة',
        category: 'shakes',
        categoryName: 'شيك',
        description: 'شوكولاتة غنية مع حليب طازج وآيس كريم',
        image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500&h=400&fit=crop',
        sizes: [
            { label: 'وسط',  short: 'M',  price: 20 },
            { label: 'كبير', short: 'L',  price: 28 }
        ]
    },
    {
        id: 'K3',
        name: 'شيك فراولة وكريمة',
        category: 'shakes',
        categoryName: 'شيك',
        description: 'فراولة طازجة مع حليب وكريمة - حلو ومنعش',
        image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=500&h=400&fit=crop',
        sizes: [
            { label: 'وسط',  short: 'M',  price: 20 },
            { label: 'كبير', short: 'L',  price: 28 }
        ]
    },

    // ===== مشروبات ساخنة =====
    {
        id: 'H1',
        name: 'قهوة عربية',
        category: 'hot',
        categoryName: 'ساخن',
        description: 'قهوة عربية أصيلة بالهيل والزعفران',
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=400&fit=crop',
        sizes: [
            { label: 'صغير', short: 'S', price: 8  },
            { label: 'كبير', short: 'L', price: 12 }
        ]
    },
    {
        id: 'H2',
        name: 'شاي بالنعناع',
        category: 'hot',
        categoryName: 'ساخن',
        description: 'شاي أحمر مع نعناع طازج ومنعش',
        image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=500&h=400&fit=crop',
        sizes: [
            { label: 'كوب', short: 'M', price: 6 }
        ]
    },

    // ===== مشروبات باردة =====
    {
        id: 'C1',
        name: 'موهيتو ليمون',
        category: 'cold',
        categoryName: 'بارد',
        description: 'ليمون وصودا ونعناع وثلج - منعش ومنعشة',
        image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&h=400&fit=crop',
        sizes: [
            { label: 'وسط',  short: 'M',  price: 15 },
            { label: 'كبير', short: 'L',  price: 20 }
        ]
    },
    {
        id: 'C2',
        name: 'موهيتو فراولة',
        category: 'cold',
        categoryName: 'بارد',
        description: 'فراولة وصودا وليمون وثلج - ألوان وطعم رائع',
        image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&h=400&fit=crop',
        sizes: [
            { label: 'وسط',  short: 'M',  price: 18 },
            { label: 'كبير', short: 'L',  price: 24 }
        ]
    },
    {
        id: 'C3',
        name: 'لبن رائب',
        category: 'cold',
        categoryName: 'بارد',
        description: 'لبن طبيعي بارد ومنعش',
        image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&h=400&fit=crop',
        sizes: [
            { label: 'صغير', short: 'S', price: 6 },
            { label: 'كبير', short: 'L', price: 10 }
        ]
    }
];

// ========== Initialize AOS ==========
AOS.init({ duration: 1000, once: true, offset: 100 });

// ========== Navbar Scroll Effect ==========
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNav');
    // On desktop always keep scrolled (dark), on mobile toggle
    if (window.innerWidth >= 992) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.toggle('scrolled', window.scrollY > 100);
    }
});

// Also set on resize
window.addEventListener('resize', function() {
    const navbar = document.getElementById('mainNav');
    if (window.innerWidth >= 992) {
        navbar.classList.add('scrolled');
    }
});

// ========== Active Navigation Link ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        if (window.pageYOffset >= section.offsetTop - 200) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) link.classList.add('active');
    });
});

// ========== Smooth Scrolling ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({ top: target.offsetTop - document.querySelector('.navbar').offsetHeight, behavior: 'smooth' });
            const nc = document.querySelector('.navbar-collapse');
            if (nc.classList.contains('show')) nc.classList.remove('show');
        }
    });
});

// ========== Render Menu Items ==========
function renderMenuItems(items) {
    const menuGrid  = document.getElementById('menuGrid');
    const noResults = document.getElementById('noResults');
    menuGrid.innerHTML = '';

    if (items.length === 0) { noResults.style.display = 'block'; return; }
    noResults.style.display = 'none';

    items.forEach((item, index) => {
        const el = document.createElement('div');
        el.className = 'menu-item';
        el.setAttribute('data-aos', 'fade-up');
        el.setAttribute('data-aos-delay', (index % 6) * 100);

        const sizeCells = item.sizes.map((s, i) =>
            `<div class="size-cell" title="${s.label}">
                <span class="sc-short">${s.short || s.label}</span>
                <span class="sc-price">${s.price}<span class="sc-unit">﷼</span></span>
             </div>`
        ).join('');

        el.innerHTML = `
            <div class="menu-item-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="menu-item-category">${item.categoryName}</span>
            </div>
            <div class="menu-item-content">
                <h4 class="menu-item-title">${item.name}</h4>
                <div class="sizes-grid">${sizeCells}</div>
            </div>`;

        menuGrid.appendChild(el);
    });

    AOS.refresh();
}


// ========== Speed Dial ==========
function toggleSpeedDial() {
    document.getElementById('speedDial').classList.toggle('open');
}

document.addEventListener('click', function(e) {
    const dial = document.getElementById('speedDial');
    if (dial && !dial.contains(e.target)) {
        dial.classList.remove('open');
    }
});

// ========== Filter & Search ==========
let currentFilter = 'all';

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        currentFilter = this.getAttribute('data-filter');
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        applyFilterAndSearch();

        const menuSection = document.getElementById('menu');
        if (menuSection) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const top = menuSection.getBoundingClientRect().top + window.pageYOffset - navHeight - 10;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

document.getElementById('menuSearch').addEventListener('input', applyFilterAndSearch);

function applyFilterAndSearch() {
    const term = document.getElementById('menuSearch').value.toLowerCase();
    let filtered = currentFilter === 'all' ? menuData : menuData.filter(i => i.category === currentFilter);
    if (term) filtered = filtered.filter(i => i.name.toLowerCase().includes(term) || i.description.toLowerCase().includes(term));
    renderMenuItems(filtered);
}

// ========== Back to Top ==========
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => backToTopBtn.classList.toggle('show', window.pageYOffset > 300));
backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ========== Init ==========
document.addEventListener('DOMContentLoaded', function() {
    renderMenuItems(menuData);
    new bootstrap.Carousel(document.getElementById('heroCarousel'), { interval: 5000, pause: 'hover' });
});

// ========== Lazy Load ==========
if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    document.querySelectorAll('img[loading="lazy"]').forEach(img => obs.observe(img));
}

console.log('%c🍹 مرحباً بك في عصير النجوم! 🍹', 'color: #2ea84f; font-size: 20px; font-weight: bold;');

// ========== Fix Filter Sticky Top ==========
function fixFilterStickyTop() {
    const navbar = document.getElementById('mainNav');
    const filterSection = document.querySelector('.menu-filter-section');
    if (navbar && filterSection) {
        const navHeight = navbar.offsetHeight;
        filterSection.style.top = navHeight + 'px';
    }
}
window.addEventListener('load', fixFilterStickyTop);
window.addEventListener('resize', fixFilterStickyTop);
