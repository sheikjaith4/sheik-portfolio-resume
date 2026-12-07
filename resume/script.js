// Sticky Navbar
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
const navLinks = document.querySelectorAll('.mobile-nav a');

menuToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
    // Change icon between bars and times
    const icon = menuToggle.querySelector('i');
    if (mobileNav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Typing Animation
const typedTextSpan = document.querySelector('.typing-text');
const cursorSpan = document.querySelector('.cursor');

const textArray = ["Full Stack Developer", "AI Enthusiast", "UI/UX Designer", "Problem Solver"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    if(textArray.length) setTimeout(type, newTextDelay + 250);
});

// Scroll Animations (AOS alternative via Intersection Observer)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            // Optional: stop observing once animated
            // observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

document.querySelectorAll('[data-aos]').forEach((el) => {
    observer.observe(el);
});

// Form submission prevent default
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

// Video Modal Logic
const playReelBtn = document.querySelector('.play-reel');
const videoModal = document.getElementById('videoModal');
const closeModal = document.querySelector('.close-modal');
const introVideo = document.getElementById('introVideo');

// AI Voice (TTS) Setup
const synth = window.speechSynthesis;
let currentUtterance = null; // Keep reference to prevent garbage collection
let voices = [];
let audioUnlocked = false;

const loadVoices = () => {
    voices = synth.getVoices();
    console.log("Voices loaded:", voices.length);
};

// Prime audio engine
document.addEventListener('click', () => {
    if (!audioUnlocked) {
        synth.cancel(); // Reset
        const prime = new SpeechSynthesisUtterance("");
        synth.speak(prime);
        audioUnlocked = true;
        console.log("Audio engine unlocked via gesture.");
    }
}, { once: true });

if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
}
loadVoices();

const speakIntroduction = () => {
    try {
        console.log("AI Speech trigger...");
        synth.cancel();
        synth.resume(); // Vital for Chrome/Safari

        const text = "Hi there! I am Sheik Jaith, a Full Stack Developer and AI enthusiast from India. Welcome to my portfolio!";

        currentUtterance = new SpeechSynthesisUtterance(text);

        // Simpler voice picking for reliability
        const allVoices = synth.getVoices();
        let bestVoice = allVoices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('male')) ||
                        allVoices.find(v => v.lang.startsWith('en') && v.name.includes('David')) ||
                        allVoices.find(v => v.lang.startsWith('en'));

        if (bestVoice) currentUtterance.voice = bestVoice;

        currentUtterance.rate = 0.9;
        currentUtterance.volume = 1.0;

        // Directly speak to maintain user gesture chain
        synth.speak(currentUtterance);
        console.log("Synth speak called.");

    } catch (err) {
        console.error("Speech API Error:", err);
    }
};

if (playReelBtn && videoModal) {
    playReelBtn.addEventListener('click', (e) => {
        e.preventDefault();
        console.log("Play Reel clicked");

        // Unlock audio engine with a simple call
        synth.cancel();
        synth.speak(new SpeechSynthesisUtterance("Welcome"));

        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        if (introVideo) {
            introVideo.currentTime = 0;
            introVideo.play().catch(error => console.log("Video play failed:", error));
        }

        // Start AI Narration DIRECTLY
        speakIntroduction();
    });

    const closeVideo = () => {
        videoModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        if (introVideo) {
            introVideo.pause();
            introVideo.currentTime = 0;
        }

        // Stop AI Narration
        synth.cancel();
    };

    if (closeModal) {
        closeModal.addEventListener('click', closeVideo);
    }

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            closeVideo();
        }
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoModal.classList.contains('active')) {
            closeVideo();
        }
    });
}
