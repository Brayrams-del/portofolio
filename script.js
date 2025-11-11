// Animation simple pour le menu
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Animation d'accueil
    const header = document.querySelector('header h1');
    header.style.opacity = 0;
    setTimeout(() => {
        header.style.transition = 'opacity 2s';
        header.style.opacity = 1;
    }, 500);
});