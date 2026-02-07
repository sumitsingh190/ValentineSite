// Valentine Website Logic

let currentPage = 1;
const totalPages = 15;

function nextPage() {
    if (currentPage >= totalPages) return;

    const currentSection = document.getElementById(`page-${currentPage}`);
    const nextSection = document.getElementById(`page-${currentPage + 1}`);

    if (currentSection && nextSection) {

        // Fade out current
        currentSection.classList.remove('active');
        currentSection.classList.add('hidden');

        currentPage++;

        // Show next
        nextSection.classList.remove('hidden');
        requestAnimationFrame(() => {
            nextSection.classList.add('active');
        });

        // Trigger a star effect on transition
        createBgStars(10);
    }
}

// Button Logic (No Button runs away - PLAYFUL MOVEMENT)
function moveNoButton() {
    const btn = document.getElementById('no-button');
    if (!btn) return;

    // Get the content box for boundary reference
    const contentBox = btn.closest('.content');
    if (!contentBox) return;

    const boxRect = contentBox.getBoundingClientRect();

    // Get button dimensions
    const btnWidth = btn.offsetWidth || 100;
    const btnHeight = btn.offsetHeight || 40;

    // Calculate safe area within the content box
    const margin = 10;
    const minX = boxRect.left + margin;
    const maxX = boxRect.right - btnWidth - margin;
    const minY = boxRect.top + margin;
    const maxY = boxRect.bottom - btnHeight - margin;

    // Generate random position within content box bounds
    const x = minX + Math.random() * (maxX - minX);
    const y = minY + Math.random() * (maxY - minY);

    // Apply fixed positioning (relative to viewport but constrained to box)
    btn.style.position = 'fixed';
    btn.style.transition = 'left 0.3s ease, top 0.3s ease';
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
    btn.style.zIndex = '100';
}

// Star Burst Effect (Click)
document.addEventListener('click', (e) => {
    createStarBurst(e.clientX, e.clientY);
});

function createStarBurst(x, y) {
    const burstCount = 12;
    for (let i = 0; i < burstCount; i++) {
        const star = document.createElement('div');
        star.classList.add('click-star');
        // Random white or gold
        star.style.backgroundColor = Math.random() > 0.5 ? '#fff' : '#ffd700';
        star.style.left = `${x}px`;
        star.style.top = `${y}px`;

        const angle = (Math.PI * 2 * i) / burstCount;
        const velocity = 40 + Math.random() * 60;
        const tx = Math.cos(angle) * velocity + 'px';
        const ty = Math.sin(angle) * velocity + 'px';

        star.style.setProperty('--tx', tx);
        star.style.setProperty('--ty', ty);

        document.body.appendChild(star);
        setTimeout(() => star.remove(), 1000);
    }
}

// Background Ambient Stars mechanism (adds some drifting stars)
function createBgStars(amount) {
    const bg = document.getElementById('dynamic-background');
    for (let i = 0; i < amount; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;
        star.style.backgroundColor = 'white';
        star.style.borderRadius = '50%';
        star.style.opacity = Math.random();
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite alternate`;

        bg.appendChild(star);

        // Remove after some time to prevent memory leak if we call this often
        // But for ambient ones, we might want them to stay or drift.
        // Let's make these temporary "shooting stars" or "drifting particles"
        setTimeout(() => star.remove(), 10000);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {

    // Reset pages
    for (let i = 2; i <= totalPages; i++) {
        const p = document.getElementById(`page-${i}`);
        if (p) {
            p.classList.remove('active');
            p.classList.add('hidden');
        }
    }

    // Initial ambient stars
    setInterval(() => createBgStars(2), 2000);
});
