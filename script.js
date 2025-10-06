// Simple button click effect
document.getElementById ('bookBtn').addEventListener ('click', () => {
  alert ('🎉 Thanks for your interest! Booking section coming soon...');
});
// "Learn More" button action
document.getElementById ('learnMore').addEventListener ('click', () => {
  alert ('🍖 More delicious secrets coming soon!');
});
// Scroll animation for menu items
const menuItems = document.querySelectorAll ('.menu-item');

function showMenuItems () {
  const trigger = window.innerHeight * 0.8;
  menuItems.forEach (item => {
    const top = item.getBoundingClientRect ().top;
    if (top < trigger) {
      item.classList.add ('show');
    }
  });
}

window.addEventListener ('scroll', showMenuItems);
// Scroll reveal for gallery images
const galleryItems = document.querySelectorAll ('.gallery-item');

function showGalleryItems () {
  const trigger = window.innerHeight * 0.85;
  galleryItems.forEach (item => {
    const top = item.getBoundingClientRect ().top;
    if (top < trigger) {
      item.classList.add ('show');
    }
  });
}

window.addEventListener ('scroll', showGalleryItems);

// TESTIMONIAL SLIDER
let currentIndex = 0;
const testimonials = document.querySelectorAll ('.testimonial');
const dots = document.querySelectorAll ('.dot');

function showTestimonial (index) {
  testimonials.forEach ((t, i) => {
    if (i === index) {
      t.classList.add ('active');
    } else {
      t.classList.remove ('active');
    }
  });

  dots.forEach ((dot, i) => {
    dot.classList.toggle ('active', i === index);
  });
}

function nextTestimonial () {
  currentIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial (currentIndex);
}

// Manual dot navigation
dots.forEach ((dot, i) => {
  dot.addEventListener ('click', () => {
    currentIndex = i;
    showTestimonial (i);
  });
});

// Auto slide every 5s
setInterval (nextTestimonial, 5000);

// Initialize on load
showTestimonial (0);

// RESERVATION FORM POPUP
const reservationForm = document.getElementById ('reservationForm');
const popup = document.getElementById ('popup');
const closePopup = document.getElementById ('closePopup');

reservationForm.addEventListener ('submit', e => {
  e.preventDefault ();
  popup.style.display = 'flex';
  reservationForm.reset ();
});

closePopup.addEventListener ('click', () => {
  popup.style.display = 'none';
});
// EVENTS SECTION SCROLL ANIMATION
const eventCards = document.querySelectorAll ('.event-card');

function showOnScroll () {
  const triggerBottom = window.innerHeight * 0.85;

  eventCards.forEach (card => {
    const cardTop = card.getBoundingClientRect ().top;
    if (cardTop < triggerBottom) {
      card.classList.add ('visible');
    }
  });
}

window.addEventListener ('scroll', showOnScroll);
showOnScroll ();

// Add CSS for .visible
// OFFERS SECTION SCROLL FADE-IN
const offerCards = document.querySelectorAll ('.offer-card');

function showOffers () {
  const trigger = window.innerHeight * 0.85;
  offerCards.forEach (card => {
    const top = card.getBoundingClientRect ().top;
    if (top < trigger) {
      card.classList.add ('visible');
    }
  });
}

window.addEventListener ('scroll', showOffers);
showOffers ();
// NEWSLETTER FORM SUBMISSION
const newsletterForm = document.getElementById ('newsletterForm');
const newsletterSuccess = document.getElementById ('newsletterSuccess');

newsletterForm.addEventListener ('submit', e => {
  e.preventDefault ();
  newsletterSuccess.style.display = 'block';
  newsletterForm.reset ();

  // Hide the message after 5 seconds
  setTimeout (() => {
    newsletterSuccess.style.display = 'none';
  }, 5000);
});
const socialIcons = document.querySelectorAll ('.social-icons a img');

setInterval (() => {
  socialIcons.forEach (icon => {
    icon.style.filter = `drop-shadow(0 0 ${Math.random () * 10 + 5}px #ffae00)`;
  });
}, 500);
// SMOOTH SCROLL
const navLinks = document.querySelectorAll ('.navbar nav ul li a');

navLinks.forEach (link => {
  link.addEventListener ('click', e => {
    e.preventDefault ();
    const targetId = link.getAttribute ('href').slice (1);
    const targetSection = document.getElementById (targetId);

    window.scrollTo ({
      top: targetSection.offsetTop - 70, // adjust for fixed navbar
      behavior: 'smooth',
    });
  });
});

// ACTIVE MENU LINK ON SCROLL
const sections = document.querySelectorAll ('section, header');

window.addEventListener ('scroll', () => {
  let scrollPos = window.scrollY + 80; // offset for navbar

  sections.forEach (section => {
    if (
      scrollPos >= section.offsetTop &&
      scrollPos < section.offsetTop + section.offsetHeight
    ) {
      navLinks.forEach (link => link.classList.remove ('active'));
      const activeLink = document.querySelector (
        `.navbar nav ul li a[href="#${section.id}"]`
      );
      if (activeLink) activeLink.classList.add ('active');
    }
  });
});
// HAMBURGER TOGGLE
const hamburger = document.querySelector ('.hamburger');
const navMenu = document.querySelector ('.navbar nav ul');

hamburger.addEventListener ('click', () => {
  hamburger.classList.toggle ('active');
  navMenu.classList.toggle ('show');
});

// Close menu when clicking a link
navLinks.forEach (link => {
  link.addEventListener ('click', () => {
    if (window.innerWidth <= 768) {
      hamburger.classList.remove ('active');
      navMenu.classList.remove ('show');
    }
  });
});
// HERO SPARKS (tiny floating spark particles)
const sparksContainer = document.createElement ('div');
sparksContainer.classList.add ('hero-sparks');
document.getElementById ('hero').appendChild (sparksContainer);

for (let i = 0; i < 20; i++) {
  let spark = document.createElement ('span');
  spark.style.left = Math.random () * 100 + '%';
  spark.style.animationDelay = Math.random () * 3 + 's';
  sparksContainer.appendChild (spark);
}
