document.addEventListener('DOMContentLoaded', () => {
    // 1. Floating Hearts Logic
    const heartsContainer = document.getElementById('hearts-container');
    const heartSymbols = ['❤️', '💖', '🤍', '✨', '🌸'];

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        
        // Random position
        heart.style.left = Math.random() * 100 + 'vw';
        
        // Random size
        const size = (Math.random() * 1 + 0.5) + 'rem';
        heart.style.fontSize = size;
        
        // Random animation duration
        const duration = (Math.random() * 3 + 4) + 's';
        heart.style.animationDuration = duration;
        
        heartsContainer.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, parseFloat(duration) * 1000);
    }

    // Spawn hearts every 500ms
    setInterval(createHeart, 600);

    // 2. Smooth Scroll for CTA Button
    const ctaButton = document.getElementById('cta-button');
    ctaButton.addEventListener('click', () => {
        document.getElementById('reasons').scrollIntoView({ behavior: 'smooth' });
    });

    // 3. Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's the typewriter section, start the typing
                if (entry.target.id === 'typewriter' && !entry.target.dataset.started) {
                    startTypewriter();
                    entry.target.dataset.started = "true";
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
    observer.observe(document.getElementById('typewriter'));

    // 4. Typewriter Effect Logic
    const typewriterText = "Aku nggak tahu sejak kapan tepatnya, tapi pelan-pelan kamu jadi orang yang paling sering aku pikirin. Dari chat sederhana, tawa kecil, sampai momen random… semuanya terasa berarti buat aku.";
    const typewriterElement = document.getElementById('typewriter');
    let i = 0;

    function startTypewriter() {
        if (i < typewriterText.length) {
            typewriterElement.innerHTML += typewriterText.charAt(i);
            i++;
            setTimeout(startTypewriter, 50); // Typing speed
        }
    }

    // 5. Popup Logic
    const popupOverlay = document.getElementById('popup-overlay');
    const popupMessage = document.getElementById('popup-message');
    const closePopupButton = document.getElementById('close-popup');
    const btnYes = document.getElementById('btn-yes');
    const btnWait = document.getElementById('btn-wait');

    function showPopup(message) {
        popupMessage.innerText = message;
        popupOverlay.classList.add('active');
    }

    btnYes.addEventListener('click', () => {
        showPopup("Yeay! Makasih Fia 🤍 Kamu bikin aku bahagia banget.");
    });

    btnWait.addEventListener('click', () => {
        showPopup("Nggak apa-apa, aku akan tetap nunggu 😊");
    });

    closePopupButton.addEventListener('click', () => {
        popupOverlay.classList.remove('active');
    });

    // Close on overlay click
    popupOverlay.addEventListener('click', (e) => {
        if (e.target === popupOverlay) {
            popupOverlay.classList.remove('active');
        }
    });
});
