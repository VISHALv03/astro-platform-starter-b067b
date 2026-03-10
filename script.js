/* ============================================================
   VISHAL JAIN — PORTFOLIO SCRIPTS
   Smooth scrolling, mobile menu, scroll reveal, skill bars
   ============================================================ */

(function () {
    'use strict';

    // ---------- DOM REFERENCES ----------
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const navLinkItems = document.querySelectorAll('.nav-link');
    const revealElements = document.querySelectorAll('.reveal');
    const skillBars = document.querySelectorAll('.skill-item__fill');
    const sections = document.querySelectorAll('section[id]');

    // ---------- NAVBAR SCROLL EFFECT ----------
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll(); // run on load

    // ---------- MOBILE MENU TOGGLE ----------
    navToggle.addEventListener('click', function () {
        navLinks.classList.toggle('open');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinkItems.forEach(function (link) {
        link.addEventListener('click', function () {
            navLinks.classList.remove('open');
            navToggle.classList.remove('active');
        });
    });

    // Close mobile menu on outside click
    document.addEventListener('click', function (e) {
        if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
            navLinks.classList.remove('open');
            navToggle.classList.remove('active');
        }
    });

    // ---------- ACTIVE NAV LINK ON SCROLL ----------
    function updateActiveNavLink() {
        var scrollY = window.scrollY + 200;

        sections.forEach(function (section) {
            var sectionTop = section.offsetTop;
            var sectionHeight = section.offsetHeight;
            var sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinkItems.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);

    // ---------- SCROLL REVEAL ----------
    function revealOnScroll() {
        var windowHeight = window.innerHeight;
        var revealPoint = 100;

        revealElements.forEach(function (el) {
            var elementTop = el.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    // Trigger on load for elements already in viewport
    setTimeout(revealOnScroll, 100);

    // ---------- SKILL BARS ANIMATION ----------
    var skillBarsAnimated = false;

    function animateSkillBars() {
        if (skillBarsAnimated) return;

        var skillsSection = document.getElementById('skills');
        if (!skillsSection) return;

        var sectionTop = skillsSection.getBoundingClientRect().top;
        var windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 100) {
            skillBars.forEach(function (bar) {
                var width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            });
            skillBarsAnimated = true;
        }
    }

    window.addEventListener('scroll', animateSkillBars);
    setTimeout(animateSkillBars, 200);

    // ---------- SMOOTH SCROLL FOR ANCHOR LINKS ----------
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            var targetId = this.getAttribute('href');
            var targetEl = document.querySelector(targetId);

            if (targetEl) {
                var offset = 80; // account for fixed navbar
                var targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---------- TYPING EFFECT FOR HERO TITLE ----------
    var heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        var originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid var(--color-light-blue)';

        var charIndex = 0;
        function typeTitle() {
            if (charIndex < originalText.length) {
                heroTitle.textContent += originalText.charAt(charIndex);
                charIndex++;
                setTimeout(typeTitle, 60);
            } else {
                // Remove cursor after typing is done
                setTimeout(function () {
                    heroTitle.style.borderRight = 'none';
                }, 1500);
            }
        }

        // Start typing after a brief delay
        setTimeout(typeTitle, 800);
    }

    // ---------- COUNTER ANIMATION FOR STATS ----------
    var statsAnimated = false;

    function animateCounters() {
        if (statsAnimated) return;

        var statNumbers = document.querySelectorAll('.hero-stat__number');
        if (statNumbers.length === 0) return;

        var firstStat = statNumbers[0];
        var statTop = firstStat.getBoundingClientRect().top;

        if (statTop < window.innerHeight - 50) {
            statNumbers.forEach(function (stat) {
                var finalText = stat.textContent;
                var hasPlus = finalText.includes('+');
                var numericValue = parseFloat(finalText.replace('+', ''));
                var isDecimal = finalText.includes('.');
                var duration = 1500;
                var startTime = null;

                function animateCount(timestamp) {
                    if (!startTime) startTime = timestamp;
                    var progress = Math.min((timestamp - startTime) / duration, 1);
                    var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
                    var current = eased * numericValue;

                    if (isDecimal) {
                        stat.textContent = current.toFixed(1) + (hasPlus ? '+' : '');
                    } else {
                        stat.textContent = Math.floor(current) + (hasPlus ? '+' : '');
                    }

                    if (progress < 1) {
                        requestAnimationFrame(animateCount);
                    } else {
                        stat.textContent = finalText;
                    }
                }

                requestAnimationFrame(animateCount);
            });

            statsAnimated = true;
        }
    }

    window.addEventListener('scroll', animateCounters);
    setTimeout(animateCounters, 300);

})();
