
// Create floating elements for background
const floatingElements = document.getElementById('floatingElements');
const colors = ['rgba(255, 204, 230, 0.6)', 'rgba(255, 179, 217, 0.6)', 'rgba(255, 128, 191, 0.6)', 'rgba(255, 77, 166, 0.6)'];

// Create floating circles
for (let i = 0; i < 15; i++) {
    const element = document.createElement('div');
    element.classList.add('floating-element');
    
    // Random properties
    const size = Math.random() * 80 + 20;
    const left = Math.random() * 100;
    const animationDuration = Math.random() * 30 + 20;
    const animationDelay = Math.random() * 5;
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    element.style.width = `${size}px`;
    element.style.height = `${size}px`;
    element.style.left = `${left}%`;
    element.style.animationDuration = `${animationDuration}s`;
    element.style.animationDelay = `${animationDelay}s`;
    element.style.backgroundColor = color;
    
    floatingElements.appendChild(element);
}

// Create cotton candy shapes
for (let i = 0; i < 10; i++) {
    const candy = document.createElement('div');
    candy.classList.add('cotton-candy');
    
    // Random properties
    const left = Math.random() * 100;
    const animationDuration = Math.random() * 25 + 25;
    const animationDelay = Math.random() * 10;
    const size = Math.random() * 20 + 30;
    
    candy.style.width = `${size}px`;
    candy.style.height = `${size * 1.5}px`;
    candy.style.left = `${left}%`;
    candy.style.animationDuration = `${animationDuration}s`;
    candy.style.animationDelay = `${animationDelay}s`;
    
    floatingElements.appendChild(candy);
}

// Add scroll animation
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    section.style.opacity = 0;
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(section);
});

// Load profile image
const profileImage = document.getElementById('profileImage');

// Try to load the profile image
const img = new Image();
img.src = 'profile.jpg'; // Change this filename if needed

img.onload = function() {
    // If image loads successfully, replace the icon with the image
    profileImage.innerHTML = '';
    profileImage.appendChild(img);
};

img.onerror = function() {
    // If image fails to load, keep the default icon
    console.log('Profile image not found. Using default icon.');
};