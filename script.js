// Change Navbar style on scroll
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.transition-nav');
    if (window.scrollY > 100) {
        nav.classList.add('nav-scrolled');
    } else {
        nav.classList.remove('nav-scrolled');
    }
});

// Simple Category Filter logic (Visual only for now)
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        // You would later add logic here to filter PHP/JSON data
    });
});