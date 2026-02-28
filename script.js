document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Custom Cursor Logic
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    if (cursor && follower) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Follower with easing
            follower.animate({
                left: `${e.clientX - 17}px`,
                top: `${e.clientY - 17}px`
            }, { duration: 500, fill: "forwards" });
        });
    }

    // 2. Premium Button Magnetic Effect
    const pBtn = document.querySelector('.premium-btn');
    if (pBtn) {
        pBtn.addEventListener('mousemove', (e) => {
            const rect = pBtn.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.4;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.6;
            pBtn.style.transform = `translate(${x}px, ${y}px) translateY(-4px)`;
        });

        pBtn.addEventListener('mouseleave', () => {
            pBtn.style.transform = `translate(0px, 0px)`;
        });
    }

    // 3. Typewriter Engine
    const typewriterText = document.getElementById('typewriter');
    if (typewriterText) {
        const words = ["Posters", "Cinematic Edits.", "Graphic Designs."];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                typewriterText.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typewriterText.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                setTimeout(type, 2000); // Wait at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                setTimeout(type, 500);
            } else {
                setTimeout(type, isDeleting ? 50 : 100);
            }
        }
        type();
    }

    // 4. Scroll Reveal Intersection Observer (Fades in elements)
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
const slider = document.querySelector('.slider-container');
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.classList.add('active');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
    isDown = false;
});

slider.addEventListener('mouseup', () => {
    isDown = false;
});

slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed
    slider.scrollLeft = scrollLeft - walk;
});

    
    

    // 6. Scroll Animation Polish (Parallax Effect for Images)
    window.addEventListener('scroll', () => {
        const images = document.querySelectorAll('.project-media img');
        
        images.forEach(img => {
            const speed = 0.1; // Increased speed for better visibility
            const rect = img.parentElement.getBoundingClientRect(); // Calculate based on container
            const windowHeight = window.innerHeight;
            
            // Only animate if the image container is in the viewport
            if (rect.top < windowHeight && rect.bottom > 0) {
                // Calculate movement based on position in screen
                const shift = (rect.top - windowHeight / 2) * speed;
                img.style.transform = `scale(1.2) translateY(${shift}px)`;
            }
        });
    });
});
document.querySelectorAll('.image-frame, .project-media').forEach(container => {
    container.addEventListener('touchstart', function() {
        this.querySelector('img').classList.add('is-visible');
    });
});


/*Projects*/
const slider = document.getElementById('projectSlider');
const progressBar = document.getElementById('projectProgress');

// 1. Progress Bar Logic
slider.addEventListener('scroll', () => {
    const scrollPercentage = (slider.scrollLeft / (slider.scrollWidth - slider.clientWidth)) * 100;
    progressBar.style.width = scrollPercentage + '%';
});

// 2. Drag to Scroll Logic (for Laptop/PC)
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.classList.add('active');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
    isDown = false;
});

slider.addEventListener('mouseup', () => {
    isDown = false;
});

slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2; 
    slider.scrollLeft = scrollLeft - walk;
});

/*Carsoul*/

const track = document.getElementById('imageTrack');
const section = document.querySelector('.horizontal-scroll-section');

window.addEventListener('scroll', () => {
    // Get the distance from the top of the section to the top of the viewport
    const offsetTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const windowHeight = window.innerHeight;
    
    // Calculate progress (0 to 1)
    let scrollProgress = (window.scrollY - offsetTop) / (sectionHeight - windowHeight);
    
    // Clamp progress between 0 and 1
    scrollProgress = Math.max(0, Math.min(1, scrollProgress));
    
    // Calculate movement (Track width minus screen width)
    const maxMove = track.scrollWidth - window.innerWidth + (window.innerWidth * 0.1); 
    const finalMove = scrollProgress * maxMove;
    
    // Apply the movement
    track.style.transform = `translateX(-${finalMove}px)`;
});

// Force play on mobile touch
document.body.addEventListener('touchstart', function() {
    const video = document.querySelector('.hero-bg-video');
    if (video) {
        video.play();
    }
}, { once: true });


document.addEventListener('DOMContentLoaded', () => {
    const viewer = document.getElementById('image-viewer');
    const fullImg = document.getElementById('full-res-img');
    
    // Select ONLY images in the Projects/Products sections
    const productImages = document.querySelectorAll('.project-media img, .scroll-img-item img');

    productImages.forEach(img => {
        img.addEventListener('click', () => {
            fullImg.src = img.src; // Pass the image to the viewer
            viewer.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Stop background scrolling
        });
    });

    // Click anywhere to close
    viewer.addEventListener('click', () => {
        viewer.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restart background scrolling
    });
});