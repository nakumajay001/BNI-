/* ==========================================================================
   BNI® Chapter Website Homepage Mockup — Interactive Behaviour & Animations
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileCloseBtn = document.getElementById("mobile-close-btn");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const mobileNavLinks = Array.from(document.querySelectorAll(".mobile-nav-link"));

  /* ------------------------------------------------------------------------
     Sticky Header Scroll State, Progress Bar & Scroll-to-Top Button
     ------------------------------------------------------------------------ */
  const scrollTopBtn = document.getElementById("scroll-top-btn");

  function updateHeaderScroll() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("is-visible", window.scrollY > 360);
    }
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  }

  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  /* ------------------------------------------------------------------------
     Full-Screen Mobile / Tablet Navigation Drawer
     ------------------------------------------------------------------------ */
  function setNavOpen(open) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && mobileCloseBtn) {
      mobileCloseBtn.focus();
    } else if (!open) {
      navToggle.focus();
    }
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", function () {
      setNavOpen(true);
    });

    if (mobileCloseBtn) {
      mobileCloseBtn.addEventListener("click", function () {
        setNavOpen(false);
      });
    }

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1120 && mobileDrawer.classList.contains("is-open")) {
        setNavOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Active Nav Link Highlighting on Scroll
     ------------------------------------------------------------------------ */
  const trackedSections = navLinks
    .map(function (link) {
      const id = link.getAttribute("href");
      if (!id || !id.startsWith("#")) return null;
      const target = document.querySelector(id);
      return target ? { link: link, target: target } : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const allLinks = navLinks.concat(mobileNavLinks);
            allLinks.forEach(function (l) {
              l.classList.remove("is-active");
            });
            const match = trackedSections.find(function (item) {
              return item.target === entry.target;
            });
            if (match) {
              match.link.classList.add("is-active");
              const href = match.link.getAttribute("href");
              mobileNavLinks.forEach(function (mLink) {
                if (mLink.getAttribute("href") === href) {
                  mLink.classList.add("is-active");
                }
              });
            }
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    trackedSections.forEach(function (item) {
      navObserver.observe(item.target);
    });
  }

  /* ------------------------------------------------------------------------
     Spring Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
    );

    revealNodes.forEach(function (node) {
      revealObserver.observe(node);
    });
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add("is-visible");
    });
  }

  /* ------------------------------------------------------------------------
     Mouse Effects: Section Spotlight Grids & Interactive Card Border/Glow
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    const heroSection = document.getElementById("home");
    const awardsSection = document.getElementById("achievements");
    const giversGainSection = document.getElementById("how-bni-works");
    const nextMeetingSection = document.getElementById("next-meeting");

    [heroSection, awardsSection, giversGainSection, nextMeetingSection].forEach(function (section) {
      if (!section) return;

      section.addEventListener("mousemove", function (event) {
        const rect = section.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        section.style.setProperty("--sec-mx", x + "px");
        section.style.setProperty("--sec-my", y + "px");
        section.classList.add("is-mouse-active");

        if (section === heroSection && rect.width > 0 && rect.height > 0) {
          const px = (x / rect.width - 0.5) * 2;
          const py = (y / rect.height - 0.5) * 2;
          section.style.setProperty("--hero-px", px.toFixed(3));
          section.style.setProperty("--hero-py", py.toFixed(3));
        }
      });

      section.addEventListener("mouseleave", function () {
        section.classList.remove("is-mouse-active");
        if (section === heroSection) {
          section.style.setProperty("--hero-px", "0");
          section.style.setProperty("--hero-py", "0");
        }
      });
    });

    document.querySelectorAll(".interactive-card").forEach(function (card) {
      card.addEventListener("mousemove", function (event) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", event.clientX - rect.left + "px");
        card.style.setProperty("--my", event.clientY - rect.top + "px");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Interactive "How BNI® Works" Process Rail
     ------------------------------------------------------------------------ */
  const processTrack = document.getElementById("process-track");
  const railFill = document.getElementById("process-rail-fill");
  const stepCards = Array.from(document.querySelectorAll(".step-card[data-step]"));
  let currentStep = 0;
  let stepTimer = null;

  function setActiveStep(index) {
    if (stepCards.length === 0) return;
    currentStep = ((index % stepCards.length) + stepCards.length) % stepCards.length;
    stepCards.forEach(function (card, idx) {
      card.classList.toggle("is-active", idx === currentStep);
    });
    if (railFill) {
      const ratio = (currentStep + 1) / stepCards.length;
      railFill.style.transform = "scaleX(" + ratio + ")";
    }
  }

  function startStepCycle() {
    if (prefersReducedMotion || stepCards.length === 0) return;
    stopStepCycle();
    stepTimer = window.setInterval(function () {
      setActiveStep(currentStep + 1);
    }, 3200);
  }

  function stopStepCycle() {
    if (stepTimer !== null) {
      window.clearInterval(stepTimer);
      stepTimer = null;
    }
  }

  if (stepCards.length > 0) {
    setActiveStep(0);
    startStepCycle();

    stepCards.forEach(function (card, idx) {
      card.addEventListener("mouseenter", function () {
        stopStepCycle();
        setActiveStep(idx);
      });
      card.addEventListener("click", function () {
        stopStepCycle();
        setActiveStep(idx);
      });
      card.addEventListener("focus", function () {
        stopStepCycle();
        setActiveStep(idx);
      });
    });

    if (processTrack) {
      processTrack.addEventListener("mouseleave", startStepCycle);
    }
  }

  /* ------------------------------------------------------------------------
     Automatic Next-Week Wednesday Date Calculation (Melbourne Local Time)
     Rule: Always display next week's Wednesday, even when today is Wednesday.
     ------------------------------------------------------------------------ */
  function getMelbourneDateParts(date) {
    try {
      const fmt = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Australia/Melbourne",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      });
      const parts = fmt.format(date).split("-");
      return {
        year: Number(parts[0]),
        month: Number(parts[1]),
        day: Number(parts[2])
      };
    } catch (e) {
      return {
        year: date.getFullYear(),
        month: date.getMonth() + 1,
        day: date.getDate()
      };
    }
  }

  function getNextWeeksWednesday(baseDate) {
    const p = getMelbourneDateParts(baseDate || new Date());
    const utcToday = new Date(Date.UTC(p.year, p.month - 1, p.day));
    const dow = utcToday.getUTCDay(); // 0=Sun..6=Sat
    const daysSinceMonday = (dow + 6) % 7; // Mon=0..Sun=6
    const offsetDays = 9 - daysSinceMonday; // Next week's Wednesday
    return new Date(utcToday.getTime() + offsetDays * 86400000);
  }

  function formatMeetingDates(wedDate) {
    const monthsLong = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    const monthsShort = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    const d = wedDate.getUTCDate();
    const m = wedDate.getUTCMonth();
    const y = wedDate.getUTCFullYear();
    const dd = d < 10 ? "0" + d : String(d);
    const mm = m + 1 < 10 ? "0" + (m + 1) : String(m + 1);
    return {
      longText: "Wednesday, " + d + " " + monthsLong[m] + " " + y,
      shortText: dd + "/" + mm + "/" + y,
      cardText: "Wed, " + d + " " + monthsShort[m] + " " + y
    };
  }

  function updateNextMeetingDates() {
    const nextWed = getNextWeeksWednesday(new Date());
    const followingWed = new Date(nextWed.getTime() + 7 * 86400000);
    const nextFmt = formatMeetingDates(nextWed);
    const followFmt = formatMeetingDates(followingWed);

    document.querySelectorAll(".js-next-meeting-long").forEach(function (el) {
      el.textContent = nextFmt.longText;
    });
    document.querySelectorAll(".js-next-meeting-short").forEach(function (el) {
      el.textContent = nextFmt.shortText;
    });
    document.querySelectorAll(".js-next-meeting-card").forEach(function (el) {
      el.textContent = nextFmt.cardText;
    });
    document.querySelectorAll(".js-following-meeting-card").forEach(function (el) {
      el.textContent = followFmt.cardText;
    });

    const today = getMelbourneDateParts(new Date());
    const todayDd = today.day < 10 ? "0" + today.day : String(today.day);
    const todayMm = today.month < 10 ? "0" + today.month : String(today.month);
    const todayShort = todayDd + "/" + todayMm + "/" + today.year;
    document.querySelectorAll(".js-current-date-short").forEach(function (el) {
      el.textContent = todayShort;
    });
  }

  updateNextMeetingDates();
  window.setInterval(updateNextMeetingDates, 60000);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) updateNextMeetingDates();
  });

  /* ------------------------------------------------------------------------
     Animated Statistics Counter (Chapter Results Section)
     ------------------------------------------------------------------------ */
  const counterNodes = document.querySelectorAll(".js-counter[data-target]");
  if (counterNodes.length > 0 && "IntersectionObserver" in window && !prefersReducedMotion) {
    const counterObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.getAttribute("data-target"));
          const useComma = el.getAttribute("data-format") === "comma";
          const duration = 1100;
          const startTime = performance.now();

          function tick(now) {
            const elapsed = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            const val = Math.round(target * eased);
            el.textContent = useComma ? val.toLocaleString("en-AU") : String(val);
            if (elapsed < 1) {
              requestAnimationFrame(tick);
            } else {
              el.textContent = useComma ? target.toLocaleString("en-AU") : String(target);
            }
          }

          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.25 }
    );
    counterNodes.forEach(function (node) {
      counterObserver.observe(node);
    });
  }

  /* ------------------------------------------------------------------------
     Testimonial & Stats Video Play, Autoplay & Mute Controls
     ------------------------------------------------------------------------ */
  const videoFrames = Array.from(document.querySelectorAll(".video-media-frame"));
  videoFrames.forEach(function (frame) {
    const videoEl = frame.querySelector("video");
    const playOverlayBtn = frame.querySelector(".video-play-overlay");
    const playToggleBtn = frame.querySelector(".video-play-toggle");
    const muteBtn = frame.querySelector(".video-mute-btn");
    if (!videoEl) return;

    function syncPlayUI() {
      const isPlaying = !videoEl.paused && !videoEl.ended;
      if (playOverlayBtn) {
        if (isPlaying) {
          playOverlayBtn.classList.add("is-hidden");
        } else if (videoEl.ended || videoEl.paused) {
          playOverlayBtn.classList.remove("is-hidden");
        }
      }
      if (playToggleBtn) {
        playToggleBtn.classList.toggle("is-playing", isPlaying);
        playToggleBtn.setAttribute("aria-pressed", String(isPlaying));
        playToggleBtn.setAttribute("aria-label", isPlaying ? "Pause video" : "Play video");
      }
    }

    function syncMuteBtn() {
      if (!muteBtn) return;
      const isMuted = videoEl.muted || videoEl.volume === 0;
      muteBtn.classList.toggle("is-muted", isMuted);
      muteBtn.setAttribute("aria-pressed", String(isMuted));
      muteBtn.setAttribute("aria-label", isMuted ? "Unmute video" : "Mute video");
    }

    // Ensure muted autoplay works cleanly on the first testimonial video
    if (videoEl.hasAttribute("autoplay")) {
      videoEl.muted = true;
      if (!prefersReducedMotion) {
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {
            // Browser blocked autoplay; play toggle stays available
          });
        }
      }
    }

    syncPlayUI();
    syncMuteBtn();

    if (playOverlayBtn) {
      playOverlayBtn.addEventListener("click", function () {
        videoEl.play();
      });
    }

    if (playToggleBtn) {
      playToggleBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        if (videoEl.paused || videoEl.ended) {
          videoEl.play();
        } else {
          videoEl.pause();
        }
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        const nextMuted = !(videoEl.muted || videoEl.volume === 0);
        videoEl.muted = nextMuted;
        if (!nextMuted && videoEl.volume === 0) {
          videoEl.volume = 1;
        }
        if (!nextMuted && videoEl.paused) {
          videoEl.play();
        }
        syncMuteBtn();
      });
    }

    videoEl.addEventListener("play", function () {
      syncPlayUI();
      videoFrames.forEach(function (otherFrame) {
        const otherVideo = otherFrame.querySelector("video");
        if (otherVideo && otherVideo !== videoEl && !otherVideo.paused) {
          otherVideo.pause();
        }
      });
    });

    videoEl.addEventListener("playing", syncPlayUI);
    videoEl.addEventListener("pause", syncPlayUI);
    videoEl.addEventListener("ended", syncPlayUI);
    videoEl.addEventListener("volumechange", syncMuteBtn);
  });

  /* ------------------------------------------------------------------------
     Book a Visit Preview Modal
     ------------------------------------------------------------------------ */
  const visitModal = document.getElementById("visit-modal");
  const openVisitBtn = document.getElementById("open-visit-modal");
  const openVisitCtaBtn = document.getElementById("open-visit-modal-cta");
  const closeVisitBtn = document.getElementById("close-visit-modal");
  const confirmVisitBtn = document.getElementById("confirm-visit-modal");
  let lastFocusedEl = null;

  function openModal() {
    if (!visitModal) return;
    lastFocusedEl = document.activeElement;
    visitModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeVisitBtn) closeVisitBtn.focus();
  }

  function closeModal() {
    if (!visitModal) return;
    visitModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  [openVisitBtn, openVisitCtaBtn].forEach(function (btn) {
    if (btn) btn.addEventListener("click", openModal);
  });

  [closeVisitBtn, confirmVisitBtn].forEach(function (btn) {
    if (btn) btn.addEventListener("click", closeModal);
  });

  if (visitModal) {
    visitModal.addEventListener("click", function (event) {
      if (event.target === visitModal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (visitModal && !visitModal.hidden) closeModal();
      if (mobileDrawer && mobileDrawer.classList.contains("is-open")) setNavOpen(false);
    }
  });

  /* Prevent jump for placeholder Member Profile links */
  document.querySelectorAll("[data-placeholder-link]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
    });
  });
})();
