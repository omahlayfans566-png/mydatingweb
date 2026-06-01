/**
 * Carousel Data - 10 Couples with Images and Feedback
 */
const coupleData = [
    {
        id: 1,
        names: "Chinedu & Ayo",
        location: "Lagos, Nigeria",
        image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600",
        feedback: "MatchNaija brought us together and we couldn't be happier! The platform is so genuine and trustworthy.",
        rating: "⭐⭐⭐⭐⭐"
    },
    {
        id: 2,
        names: "Tunde & Folake",
        location: "Abuja, Nigeria",
        image: "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=600",
        feedback: "We met on MatchNaija 2 years ago and got married last year. Best decision ever!",
        rating: "⭐⭐⭐⭐⭐"
    },
    {
        id: 3,
        names: "Chioma & Emeka",
        location: "Port Harcourt, Nigeria",
        image: "https://images.pexels.com/photos-3807516/pexels-photo-3807516.jpeg?auto=compress&cs=tinysrgb&w=600",
        feedback: "The matches were so accurate. We found exactly what we were looking for here.",
        rating: "⭐⭐⭐⭐⭐"
    },
    {
        id: 4,
        names: "Zainab & Ibrahim",
        location: "Kano, Nigeria",
        image: "https://images.pexels.com/photos/3721448/pexels-photo-3721448.jpeg?auto=compress&cs=tinysrgb&w=600",
        feedback: "Finally found someone who understands me. MatchNaija is truly a blessing!",
        rating: "⭐⭐⭐⭐⭐"
    },
    {
        id: 5,
        names: "Blessing & Michael",
        location: "Ibadan, Nigeria",
        image: "https://images.pexels.com/photos/2116094/pexels-photo-2116094.jpeg?auto=compress&cs=tinysrgb&w=600",
        feedback: "Safe, secure, and full of real people. MatchNaija exceeded all our expectations!",
        rating: "⭐⭐⭐⭐⭐"
    },
    {
        id: 6,
        names: "Ngozi & David",
        location: "Enugu, Nigeria",
        image: "https://images.pexels.com/photos/3932505/pexels-photo-3932505.jpeg?auto=compress&cs=tinysrgb&w=600",
        feedback: "The verified profiles make all the difference. We felt safe from day one.",
        rating: "⭐⭐⭐⭐⭐"
    },
    {
        id: 7,
        names: "Toyin & Seun",
        location: "Abeokuta, Nigeria",
        image: "https://images.pexels.com/photos/3960519/pexels-photo-3960519.jpeg?auto=compress&cs=tinysrgb&w=600",
        feedback: "Real conversations led to real connections. We're getting married in June!",
        rating: "⭐⭐⭐⭐⭐"
    },
    {
        id: 8,
        names: "Ada & Kingsley",
        location: "Calabar, Nigeria",
        image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=600",
        feedback: "The user interface is so intuitive. Finding my soulmate was easier than expected!",
        rating: "⭐⭐⭐⭐⭐"
    },
    {
        id: 9,
        names: "Obi & Anita",
        location: "Benin City, Nigeria",
        image: "https://images.pexels.com/photos/3589974/pexels-photo-3589974.jpeg?auto=compress&cs=tinysrgb&w=600",
        feedback: "MatchNaija matched us perfectly. We've never been happier!",
        rating: "⭐⭐⭐⭐⭐"
    },
    {
        id: 10,
        names: "Ufuoma & Paul",
        location: "Warri, Nigeria",
        image: "https://images.pexels.com/photos/1539269/pexels-photo-1539269.jpeg?auto=compress&cs=tinysrgb&w=600",
        feedback: "Best dating app in Nigeria! Finally met someone who values the same things.",
        rating: "⭐⭐⭐⭐⭐"
    }
];

let currentSlide = 0;
let autoPlayInterval;

/**
 * Initialize Carousel
 */
function initCarousel() {
    renderCarousel();
    renderIndicators();
    startAutoPlay();
}

/**
 * Render Carousel Items
 */
function renderCarousel() {
    const track = document.getElementById('carouselTrack');
    track.innerHTML = '';

    coupleData.forEach((couple, index) => {
        const item = document.createElement('div');
        item.className = 'carousel-item';
        item.innerHTML = `
            <div class="carousel-card">
                <img src="${couple.image}" alt="${couple.names}" class="couple-image" onerror="this.src='https://via.placeholder.com/500x300?text=${couple.names}'">
                <div class="carousel-content">
                    <p class="couple-names">💑 ${couple.names}</p>
                    <p class="couple-location">📍 ${couple.location}</p>
                    <p class="couple-feedback">"${couple.feedback}"</p>
                    <div class="feedback-rating">${couple.rating}</div>
                </div>
            </div>
        `;
        track.appendChild(item);
    });

    updateCarouselPosition();
}

/**
 * Render Indicator Dots
 */
function renderIndicators() {
    const indicators = document.getElementById('carouselIndicators');
    indicators.innerHTML = '';

    coupleData.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `indicator ${index === currentSlide ? 'active' : ''}`;
        dot.onclick = () => goToSlide(index);
        indicators.appendChild(dot);
    });
}

/**
 * Update Carousel Position
 */
function updateCarouselPosition() {
    const track = document.getElementById('carouselTrack');
    const offset = -currentSlide * 100;
    track.style.transform = `translateX(${offset}%)`;
}

/**
 * Go to Specific Slide
 */
function goToSlide(index) {
    if (index >= 0 && index < coupleData.length) {
        currentSlide = index;
        updateCarouselPosition();
        renderIndicators();
        resetAutoPlay();
    }
}

/**
 * Next Slide
 */
function nextSlide() {
    const nextIndex = (currentSlide + 1) % coupleData.length;
    goToSlide(nextIndex);
}

/**
 * Previous Slide
 */
function previousSlide() {
    const prevIndex = (currentSlide - 1 + coupleData.length) % coupleData.length;
    goToSlide(prevIndex);
}

/**
 * Start Auto Play
 */
function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        nextSlide();
    }, 6000); // Change slide every 6 seconds
}

/**
 * Reset Auto Play
 */
function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
}

/**
 * Pause Auto Play on Mouse Hover
 */
function pauseAutoPlay() {
    clearInterval(autoPlayInterval);
}

/**
 * Resume Auto Play on Mouse Leave
 */
function resumeAutoPlay() {
    startAutoPlay();
}

/**
 * Keyboard Navigation
 */
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') previousSlide();
    if (e.key === 'ArrowRight') nextSlide();
});

/**
 * Touch/Swipe Support
 */
let touchStartX = 0;
let touchEndX = 0;

const carouselWrapper = document.querySelector('.carousel-wrapper');

if (carouselWrapper) {
    carouselWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        pauseAutoPlay();
    });

    carouselWrapper.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        resumeAutoPlay();
    });
}

/**
 * Handle Swipe
 */
function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (diff > swipeThreshold) {
        nextSlide(); // Swiped left
    } else if (diff < -swipeThreshold) {
        previousSlide(); // Swiped right
    }
}

/**
 * Pause/Resume on Container Hover
 */
const carouselContainer = document.querySelector('.carousel-container');
if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', pauseAutoPlay);
    carouselContainer.addEventListener('mouseleave', resumeAutoPlay);
}

/**
 * Initialize on Page Load
 */
window.addEventListener('DOMContentLoaded', initCarousel);
