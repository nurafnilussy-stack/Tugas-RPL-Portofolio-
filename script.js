const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Cek tema di simpanan lokal
const savedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', savedTheme);
if (savedTheme === 'dark') themeToggle.checked = true;

themeToggle.addEventListener('change', () => {
    const newTheme = themeToggle.checked ? 'dark' : 'light';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// Animasi Skill Bar Saat Scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fills = entry.target.querySelectorAll('.fill');
            fills.forEach(fill => {
                fill.style.width = fill.getAttribute('style').split(':')[1];
            });
        }
    });
}, { threshold: 0.5 });

const skillsSection = document.querySelector('#skills');
if(skillsSection) observer.observe(skillsSection);