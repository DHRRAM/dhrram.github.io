// Portfolio Website JavaScript
// Add smooth scrolling and interactive behaviors

document.addEventListener('DOMContentLoaded', function() {
  // Smooth scroll for navigation links
  const navTabs = document.querySelectorAll('.nav-tab');
  
  navTabs.forEach(tab => {
    tab.addEventListener('click', function(e) {
      // Remove active class from all tabs
      navTabs.forEach(t => t.classList.remove('active'));
      // Add active class to clicked tab
      this.classList.add('active');
    });
  });

  // Add video player controls enhancement
  const video = document.querySelector('.demo-reel');
  if (video) {
    video.addEventListener('loadedmetadata', function() {
      console.log('Demo reel loaded successfully');
    });

    video.addEventListener('error', function() {
      console.log('Error loading demo reel video');
    });
  }

  // Add hover effect to logo
  const logo = document.querySelector('.logo');
  if (logo) {
    logo.addEventListener('error', function() {
      // If logo image fails to load, hide it gracefully
      this.style.display = 'none';
    });
  }

  // Smooth fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animatedElements = document.querySelectorAll('.hero-section, .video-container, .footer-buttons');
  animatedElements.forEach(el => observer.observe(el));
});

// Add parallax effect on scroll (optional)
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.hero-section');
  
  parallaxElements.forEach(element => {
    const speed = 0.5;
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
});
