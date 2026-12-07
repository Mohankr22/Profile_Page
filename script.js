(() => {
  "use strict";

  const header = document.querySelector(".header");
  const progress = document.getElementById("progress");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const themeButtons = [...document.querySelectorAll("[data-theme-choice]")];
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  // Header and reading progress.
  const onScroll = () => {
    header?.classList.toggle("scrolled", window.scrollY > 24);
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${total > 0 ? (window.scrollY / total) * 100 : 0}%`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile navigation.
  menuToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }));

  // Theme selector: dark is the first-visit default; system follows OS preference.
  const storedTheme = localStorage.getItem("mohan-portfolio-theme") || "dark";
  function applyTheme(mode) {
    const effective = mode === "system"
      ? (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")
      : mode;
    root.dataset.theme = effective;
    root.dataset.themeMode = mode;
    themeButtons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === mode));
    });
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", effective === "light" ? "#f4f7fc" : "#080d19");
  }
  applyTheme(storedTheme);
  themeButtons.forEach(button => button.addEventListener("click", () => {
    const mode = button.dataset.themeChoice;
    localStorage.setItem("mohan-portfolio-theme", mode);
    applyTheme(mode);
  }));
  window.matchMedia("(prefers-color-scheme: light)").addEventListener?.("change", () => {
    if ((localStorage.getItem("mohan-portfolio-theme") || "dark") === "system") applyTheme("system");
  });

  // Reveal sections as they enter the viewport.
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("in-view"));
  }

  // Distinct glowing cursor with a smoothly-following outer ring.
  if (finePointer && !reduceMotion) {
    const dot = document.querySelector(".cursor-dot");
    const aura = document.querySelector(".cursor-aura");
    if (dot && aura) {
      document.body.classList.add("cursor-ready");
      let x = innerWidth / 2, y = innerHeight / 2, ax = x, ay = y;
      let visible = false;
      window.addEventListener("pointermove", event => {
        x = event.clientX; y = event.clientY;
        dot.style.opacity = aura.style.opacity = "1";
        dot.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
        visible = true;
      }, { passive: true });
      window.addEventListener("pointerleave", () => {
        dot.style.opacity = aura.style.opacity = "0";
        visible = false;
      });
      const follow = () => {
        ax += (x - ax) * .16;
        ay += (y - ay) * .16;
        aura.style.transform = `translate3d(${ax}px,${ay}px,0) translate(-50%,-50%)`;
        requestAnimationFrame(follow);
      };
      follow();
      document.querySelectorAll("a,button,.project-card,.skill-card").forEach(el => {
        el.addEventListener("pointerenter", () => {
          aura.classList.add("is-hover"); dot.classList.add("is-hover");
        });
        el.addEventListener("pointerleave", () => {
          aura.classList.remove("is-hover"); dot.classList.remove("is-hover");
        });
      });
    }
  }

  // 3D pointer tilt on the portrait and project/skill cards.
  if (finePointer && !reduceMotion) {
    const tiltTargets = document.querySelectorAll(".photo-frame,.project-card,.skill-card");
    tiltTargets.forEach(card => {
      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const max = card.classList.contains("photo-frame") ? 8 : 5;
        const rx = (0.5 - py) * max;
        const ry = (px - 0.5) * max;
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });

    // Magnetic attraction: small pointer-based movement, never enough to obscure text.
    document.querySelectorAll(".button,.nav-contact,.social-links a").forEach(el => {
      el.addEventListener("pointermove", event => {
        const r = el.getBoundingClientRect();
        const dx = event.clientX - (r.left + r.width / 2);
        const dy = event.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * .07}px,${dy * .10}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }

  // Lightweight animated network particles in the hero background.
  const canvas = document.getElementById("particleField");
  const ctx = canvas?.getContext("2d");
  if (canvas && ctx && !reduceMotion) {
    let width = 0, height = 0, particles = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    const makeParticles = () => {
      width = canvas.clientWidth; height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(62, Math.max(24, Math.floor(width / 19)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
        r: Math.random() * 1.5 + .5
      }));
    };
    makeParticles();
    window.addEventListener("resize", makeParticles, { passive: true });
    let frame;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const light = root.dataset.theme === "light";
      const pointColor = light ? "35,107,197" : "120,183,255";
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pointColor},.55)`; ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j], dx = p.x - q.x, dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 105) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${pointColor},${(1 - dist / 105) * .12})`;
            ctx.lineWidth = .7; ctx.stroke();
          }
        }
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else draw();
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
