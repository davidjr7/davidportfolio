
    
    document.addEventListener("DOMContentLoaded", function() {
    const timeline = document.querySelector(".timeline");

    // Timeline scroll setup
    timeline.style.maxHeight = "400px";
    timeline.style.overflowY = "auto";
    timeline.style.scrollBehavior = "smooth";

    const autoScrollSpeed = 1;       // pixels per interval
    const autoScrollInterval = 50;   // ms
    const autoScrollResumeDelay = 1000; // 1 seconds after user scrolls

    let autoScroll;

    // Function to start auto-scroll
    function startAutoScroll() {
        autoScroll = setInterval(() => {
            // Stop at bottom
            if (timeline.scrollTop + timeline.clientHeight >= timeline.scrollHeight) return;
            timeline.scrollBy({ top: autoScrollSpeed });
        }, autoScrollInterval);
    }

    startAutoScroll(); // initial auto-scroll

    // Detect any user scroll
    let scrollTimeout;
    timeline.addEventListener("scroll", () => {
        // Pause auto-scroll
        clearInterval(autoScroll);

        // Clear previous timeout if user keeps scrolling
        clearTimeout(scrollTimeout);

        // Restart auto-scroll after delay
        scrollTimeout = setTimeout(() => {
            startAutoScroll();
        }, autoScrollResumeDelay);
    });
});
        function toggleTechStacks() {
            var hiddenTech = document.getElementById("hiddenTech");
            var btn = document.getElementById("viewMoreBtn");
            var icon = btn.querySelector('i');
            var text = btn.querySelector('span');
            
            if (hiddenTech.classList.contains("show")) {
                hiddenTech.classList.remove("show");
                text.textContent = "View More Tech Stacks";
                icon.className = "fa fa-chevron-down";
            } else {
                hiddenTech.classList.add("show");
                text.textContent = "Show Less";
                icon.className = "fa fa-chevron-up";
            }
        }

        //Fireworks on and off
          (function() {
            // ----- THEME TOGGLE (on/off → light/night) -----
            const toggle = document.getElementById('themeToggle');
            const body = document.body;

            // set initial state: default light (ON). checkbox unchecked = light, checked = night
            // ensure body class matches
            body.classList.add('theme-light');  // already there, but double assure
            toggle.checked = false; // false = light (ON state)

            toggle.addEventListener('change', function(e) {
                if (toggle.checked) {
                    // checkbox checked -> NIGHT (OFF state)
                    body.classList.remove('theme-light');
                    body.classList.add('theme-night');
                } else {
                    // unchecked -> LIGHT (ON state)
                    body.classList.remove('theme-night');
                    body.classList.add('theme-light');
                }
            });

            // ---------- FIREWORKS (only visible in night, side display) ----------
            const canvas = document.getElementById('fireworks-canvas');
            let ctx = canvas.getContext('2d');
            let width, height;
            let particles = [];
            const MAX_PARTICLES = 180;
            const SPAWN_SIDES = 0.35; // spawn in left/right 35% edges

            function resizeCanvas() {
                width = window.innerWidth;
                height = window.innerHeight;
                canvas.width = width;
                canvas.height = height;
            }
            window.addEventListener('resize', resizeCanvas);
            resizeCanvas();

            // Particle class
            class FireworkParticle {
                constructor(side) {
                    // side: 'left' or 'right' (or random)
                    const spawnLeft = (side === 'left') ? true : (side === 'right') ? false : Math.random() < 0.5;
                    if (spawnLeft) {
                        this.x = width * 0.05 + Math.random() * width * 0.15;   // left edge band
                    } else {
                        this.x = width * 0.8 + Math.random() * width * 0.15;    // right edge band
                    }
                    this.y = height * (0.3 + Math.random() * 0.5); // lower half mostly
                    // velocity: burst direction mostly upward & sideways away from edge
                    let angle;
                    if (spawnLeft) {
                        angle = (Math.random() * 0.6 - 0.3) + 0.2; // slight right drift, mostly up
                    } else {
                        angle = Math.PI - (Math.random() * 0.6 - 0.3) - 0.2; // left drift upward
                    }
                    const speed = 2 + Math.random() * 5;
                    this.vx = Math.cos(angle) * speed * (0.8 + 0.4 * Math.random());
                    this.vy = Math.sin(angle) * speed * (0.8 + 0.4 * Math.random()) - 1.2; // upward bias
                    // appearance
                    this.size = 4 + Math.floor(Math.random() * 7);
                    this.color = `hsl(${Math.random() * 60 + (spawnLeft ? 0 : 200)}, 85%, 65%)`; // left warm, right cool
                    this.life = 1.0;
                    this.decay = 0.005 + Math.random() * 0.015;
                    this.gravity = 0.08;
                }

                update() {
                    this.x += this.vx;
                    this.y += this.vy;
                    this.vy += this.gravity; // slight fall
                    this.life -= this.decay;
                    // also shrink a bit
                    this.size *= 0.998;
                }

                draw(ctx) {
                    ctx.globalAlpha = this.life * 0.9;
                    ctx.fillStyle = this.color;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                    // add tiny sparkle
                    ctx.globalAlpha = this.life * 0.5;
                    ctx.fillStyle = 'white';
                    ctx.beginPath();
                    ctx.arc(this.x-1, this.y-1, this.size*0.3, 0, Math.PI*2);
                    ctx.fill();
                }
            }

            // spawn particles on each frame (if night active)
            function spawnParticles() {
                if (!body.classList.contains('theme-night')) return; // only spawn during night

                for (let i = 0; i < 3; i++) { // multiple per frame
                    if (particles.length < MAX_PARTICLES) {
                        // alternate sides
                        const side = (Math.random() < 0.5) ? 'left' : 'right';
                        particles.push(new FireworkParticle(side));
                    }
                }
                // also occasionally add a big cluster
                if (Math.random() < 0.1 && particles.length < MAX_PARTICLES - 10) {
                    for (let s = 0; s < 6; s++) {
                        particles.push(new FireworkParticle(Math.random()<0.5?'left':'right'));
                    }
                }
            }

            // animation loop
            function animateFireworks() {
                // clear canvas
                ctx.clearRect(0, 0, width, height);
                
                // only draw if night mode
                if (body.classList.contains('theme-night')) {
                    spawnParticles();

                    // update & draw particles
                    for (let i = particles.length - 1; i >= 0; i--) {
                        const p = particles[i];
                        p.update();
                        p.draw(ctx);
                        // remove if dead or out of bounds
                        if (p.life <= 0.02 || p.y > height + 50 || p.x < -100 || p.x > width + 100) {
                            particles.splice(i, 1);
                        }
                    }

                    // faint additional background sparkles at sides
                    ctx.fillStyle = '#fda47e';
                    for (let i = 0; i < 3; i++) {
                        if (Math.random()<0.2) continue;
                        let x = (Math.random()<0.5)? Math.random()*120 : width-120+Math.random()*120;
                        let y = Math.random()*height;
                        ctx.globalAlpha = 0.2;
                        ctx.beginPath();
                        ctx.arc(x, y, 2, 0, 2*Math.PI);
                        ctx.fillStyle = '#ffcb9a';
                        ctx.fill();
                    }
                } else {
                    // if not night, optionally clear particles so they don't linger when toggled
                    particles = [];
                }

                requestAnimationFrame(animateFireworks);
            }
            animateFireworks();

            // extra safety: when theme changes to light, wipe particles
            toggle.addEventListener('change', function() {
                if (!body.classList.contains('theme-night')) {
                    particles = []; // flush immediately
                }
            });
            $(document).ready(function() {
  $('.popup-link').magnificPopup({
    type: 'image',
    closeBtnInside: true,
    mainClass: 'mfp-fade',
    removalDelay: 300,
    image: {
      verticalFit: true
    }
  });
});
        })();
