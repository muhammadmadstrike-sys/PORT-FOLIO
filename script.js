document.addEventListener("DOMContentLoaded", () => {
    // 0. Navbar Transparan Saat Di-Scroll
    const navbar = document.querySelector(".navbar");

    function syncNavbarScroll() {
        if (!navbar) return;
        navbar.classList.toggle("is-scrolled", window.scrollY > 20);
    }

    window.addEventListener("scroll", syncNavbarScroll, { passive: true });
    syncNavbarScroll();

    // 1. Dark / Light Mode
    const themeToggle = document.getElementById("themeToggle");
    const rootEl = document.documentElement;
    const themeIcon = themeToggle.querySelector("i");

    const currentTheme = localStorage.getItem("portfolioTheme") || "light";
    rootEl.setAttribute("data-theme", currentTheme);
    syncThemeIcon(currentTheme);

    themeToggle.addEventListener("click", () => {
        const nextTheme = rootEl.getAttribute("data-theme") === "light" ? "dark" : "light";
        rootEl.setAttribute("data-theme", nextTheme);
        localStorage.setItem("portfolioTheme", nextTheme);
        syncThemeIcon(nextTheme);
    });

    function syncThemeIcon(theme) {
        themeIcon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
    }

    // 2. Menu Mobile / Dropdown Navigasi Cepat
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", (e) => {
        if (!navMenu.classList.contains("open")) return;
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

    // 3. Efek Mengetik Peran
    const typedRole = document.querySelector(".typed-role");
    const roles = [
        "Frontend Development",
        "UI Design & Layout",
        "Web Interaktif"
    ];
    let rIndex = 0;
    let cIndex = 0;
    let deleting = false;

    function runTyping() {
        const word = roles[rIndex];
        typedRole.textContent = deleting
            ? word.slice(0, --cIndex)
            : word.slice(0, ++cIndex);

        let delay = deleting ? 55 : 110;

        if (!deleting && cIndex === word.length) {
            delay = 1600;
            deleting = true;
        } else if (deleting && cIndex === 0) {
            deleting = false;
            rIndex = (rIndex + 1) % roles.length;
            delay = 350;
        }

        setTimeout(runTyping, delay);
    }
    runTyping();

    // 4. Filter Proyek + Sinkronisasi 3D Carousel
    const filterChips = document.querySelectorAll(".filter-chip");
    const projectTiles = Array.from(document.querySelectorAll(".project-tile"));
    let refreshProjectCarousel = null;

    filterChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            filterChips.forEach((btn) => btn.classList.remove("active"));
            chip.classList.add("active");

            const selected = chip.getAttribute("data-category");
            projectTiles.forEach((tile) => {
                const match = selected === "all" || tile.getAttribute("data-category") === selected;
                tile.classList.toggle("is-filtered-out", !match);
                tile.classList.toggle("hidden", !match);
            });

            if (typeof refreshProjectCarousel === "function") {
                refreshProjectCarousel(0);
            }
        });
    });

    // 5. Efek Kartu Proyek Bergerak Mengikuti Kursor (hanya di luar carousel)
    projectTiles.forEach((tile) => {
        if (tile.closest(".projects-carousel")) return;

        tile.addEventListener("mousemove", (e) => {
            const rect = tile.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            tile.style.transition = "transform 0.08s ease, box-shadow 0.25s ease, border-color 0.25s ease";
            tile.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        tile.addEventListener("mouseleave", () => {
            tile.style.transition = "transform 0.35s ease, box-shadow 0.25s ease, border-color 0.25s ease";
            tile.style.transform = "translateY(0) rotateX(0deg) rotateY(0deg) scale(1)";
        });
    });

    // 6. Efek Foto Profil di Bagian About Me Bergerak Mengikuti Kursor
    const aboutAvatar = document.querySelector(".avatar");

    if (aboutAvatar) {
        aboutAvatar.addEventListener("mousemove", (e) => {
            const rect = aboutAvatar.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -9;
            const rotateY = ((x - centerX) / centerX) * 9;

            aboutAvatar.style.transition = "transform 0.08s ease, box-shadow 0.25s ease";
            aboutAvatar.style.transform = `translateY(-4px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        aboutAvatar.addEventListener("mouseleave", () => {
            aboutAvatar.style.transition = "transform 0.35s ease, box-shadow 0.25s ease";
            aboutAvatar.style.transform = "translateY(0) rotateX(0deg) rotateY(0deg) scale(1)";
        });
    }

    // 6b. Efek Foto di Bagian Hero Bergerak Mengikuti Kursor
    const heroPhotoTilt = document.querySelector(".hero-photo-tilt");

    if (heroPhotoTilt) {
        heroPhotoTilt.addEventListener("mousemove", (e) => {
            const rect = heroPhotoTilt.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            heroPhotoTilt.style.transition = "transform 0.08s ease";
            heroPhotoTilt.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        heroPhotoTilt.addEventListener("mouseleave", () => {
            heroPhotoTilt.style.transition = "transform 0.35s ease";
            heroPhotoTilt.style.transform = "translateY(0) rotateX(0deg) rotateY(0deg) scale(1)";
        });
    }

    // 7. Efek Kartu Skills Bergerak Mengikuti Kursor
    const skillBoxes = document.querySelectorAll(".skill-box");

    skillBoxes.forEach((box) => {
        box.addEventListener("mousemove", (e) => {
            const rect = box.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            box.style.transition = "transform 0.08s ease, border-color 0.2s ease, box-shadow 0.2s ease";
            box.style.transform = `translateY(-4px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.015)`;
        });

        box.addEventListener("mouseleave", () => {
            box.style.transition = "transform 0.3s ease, border-color 0.2s ease, box-shadow 0.2s ease";
            box.style.transform = "translateY(0) rotateX(0deg) rotateY(0deg) scale(1)";
        });
    });

    // 8. Animasi Muncul Saat Di-Scroll & Progress Bar Skills
    const revealEls = document.querySelectorAll(".reveal");
    const meterFills = document.querySelectorAll(".meter-fill");
    const skillsSection = document.getElementById("skills");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        revealEls.forEach((el) => revealObserver.observe(el));

        if (skillsSection) {
            const skillObserver = new IntersectionObserver(
                (entries, observer) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            meterFills.forEach((bar) => {
                                bar.style.width = bar.getAttribute("data-level");
                            });
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.2 }
            );

            skillObserver.observe(skillsSection);
        }
    } else {
        revealEls.forEach((el) => el.classList.add("visible"));
        meterFills.forEach((bar) => {
            bar.style.width = bar.getAttribute("data-level");
        });
    }

    // 9. Gallery 3D Carousel (Sorotan Kotak Muter ke Belakang)
    const storyCarousel = document.getElementById("storyCarousel");
    const storyCards = Array.from(document.querySelectorAll(".story-card"));
    const storyBarsWrap = document.getElementById("storyBars");
    const storyPrev = document.getElementById("storyPrev");
    const storyNext = document.getElementById("storyNext");

    if (storyCarousel && storyCards.length > 0) {
        let activeIndex = 0;
        let autoTimer = null;
        const total = storyCards.length;

        storyCards.forEach((_, idx) => {
            const bar = document.createElement("div");
            bar.className = "story-bar";
            bar.innerHTML = '<div class="story-bar-fill"></div>';
            bar.addEventListener("click", () => goToStory(idx));
            storyBarsWrap.appendChild(bar);
        });

        const storyBars = Array.from(document.querySelectorAll(".story-bar"));

        function renderCarousel() {
            storyCards.forEach((card, i) => {
                let offset = i - activeIndex;
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                const abs = Math.abs(offset);

                if (offset === 0) {
                    card.style.transform = "translateX(0px) translateZ(0px) rotateY(0deg) scale(1)";
                    card.style.opacity = "1";
                    card.style.filter = "brightness(1)";
                    card.style.zIndex = 10;
                    card.classList.add("is-active");
                } else if (abs <= 2) {
                    const dir = offset > 0 ? 1 : -1;
                    const translateX = dir * (abs === 1 ? 230 : 370);
                    const translateZ = abs === 1 ? -170 : -320;
                    const rotateY = -dir * (abs === 1 ? 36 : 55);
                    const scale = abs === 1 ? 0.84 : 0.7;

                    card.style.transform = `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
                    card.style.opacity = abs === 1 ? "0.82" : "0.45";
                    card.style.filter = abs === 1 ? "brightness(0.75)" : "brightness(0.55)";
                    card.style.zIndex = 10 - abs;
                    card.classList.remove("is-active");
                } else {
                    card.style.transform = "translateX(0px) translateZ(-450px) rotateY(180deg) scale(0.5)";
                    card.style.opacity = "0";
                    card.style.zIndex = 1;
                    card.classList.remove("is-active");
                }
            });

            storyBars.forEach((bar, i) => {
                bar.classList.remove("active", "done");
                const fill = bar.querySelector(".story-bar-fill");
                fill.style.animation = "none";
                fill.offsetHeight;
                fill.style.animation = "";

                if (i < activeIndex) {
                    bar.classList.add("done");
                } else if (i === activeIndex) {
                    bar.classList.add("active");
                }
            });
        }

        function resetAutoPlay() {
            clearInterval(autoTimer);
            autoTimer = setInterval(() => {
                activeIndex = (activeIndex + 1) % total;
                renderCarousel();
            }, 4500);
        }

        function goToStory(index) {
            activeIndex = (index + total) % total;
            renderCarousel();
            resetAutoPlay();
        }

        storyPrev.addEventListener("click", () => goToStory(activeIndex - 1));
        storyNext.addEventListener("click", () => goToStory(activeIndex + 1));

        storyCards.forEach((card, idx) => {
            card.addEventListener("click", () => {
                if (idx !== activeIndex) {
                    goToStory(idx);
                }
            });
        });

        storyCarousel.addEventListener("mouseenter", () => clearInterval(autoTimer));
        storyCarousel.addEventListener("mouseleave", resetAutoPlay);

        let touchStartX = 0;
        storyCarousel.addEventListener("touchstart", (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        storyCarousel.addEventListener("touchend", (e) => {
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diff) > 40) {
                goToStory(diff < 0 ? activeIndex + 1 : activeIndex - 1);
            }
        }, { passive: true });

        renderCarousel();
        resetAutoPlay();
    }

    // 10. Projects 3D Carousel (6 Kartu Kotak Muter ke Belakang), Pemicu Logo Sorotan & Modal Preview
    const projectsCarousel = document.getElementById("projectsCarousel");
    const projectBarsWrap = document.getElementById("projectBars");
    const projectPrev = document.getElementById("projectPrev");
    const projectNext = document.getElementById("projectNext");
    const openProjectsBtn = document.getElementById("openProjectsHighlight");
    const closeProjectsBtn = document.getElementById("closeProjectsHighlight");
    const projectsHighlightPanel = document.getElementById("projectsHighlightPanel");
    const projectsTriggerWrap = document.getElementById("projectsTriggerWrap");

    const projectModal = document.getElementById("projectModal");
    const projectModalBody = document.getElementById("projectModalBody");
    const projectModalTitle = document.getElementById("projectModalTitle");
    const closeProjectModalBtn = document.getElementById("closeProjectModal");
    const projectModalBackdrop = document.getElementById("projectModalBackdrop");

    if (projectsCarousel && projectBarsWrap) {
        let pActiveIndex = 0;
        let pAutoTimer = null;

        function getVisibleProjectCards() {
            return projectTiles.filter(
                (card) => card.closest(".projects-carousel") && !card.classList.contains("is-filtered-out")
            );
        }

        function buildProjectBars(count) {
            projectBarsWrap.innerHTML = "";
            for (let idx = 0; idx < count; idx++) {
                const bar = document.createElement("div");
                bar.className = "project-bar";
                bar.innerHTML = '<div class="project-bar-fill"></div>';
                bar.addEventListener("click", () => goToProject(idx));
                projectBarsWrap.appendChild(bar);
            }
        }

        function renderProjectCarousel() {
            const visibleCards = getVisibleProjectCards();
            const totalP = visibleCards.length;

            if (projectBarsWrap.children.length !== totalP) {
                buildProjectBars(totalP);
            }

            if (totalP === 0) return;
            if (pActiveIndex >= totalP) pActiveIndex = 0;

            visibleCards.forEach((card, i) => {
                let offset = i - pActiveIndex;
                if (offset > totalP / 2) offset -= totalP;
                if (offset < -totalP / 2) offset += totalP;

                const abs = Math.abs(offset);

                if (offset === 0) {
                    card.style.transform = "translateX(0px) translateZ(0px) rotateY(0deg) scale(1)";
                    card.style.opacity = "1";
                    card.style.filter = "brightness(1)";
                    card.style.zIndex = 10;
                    card.classList.add("is-active");
                } else if (abs <= 2) {
                    const dir = offset > 0 ? 1 : -1;
                    const translateX = dir * (abs === 1 ? 235 : 375);
                    const translateZ = abs === 1 ? -170 : -320;
                    const rotateY = -dir * (abs === 1 ? 36 : 55);
                    const scale = abs === 1 ? 0.84 : 0.7;

                    card.style.transform = `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
                    card.style.opacity = abs === 1 ? "0.82" : "0.45";
                    card.style.filter = abs === 1 ? "brightness(0.75)" : "brightness(0.55)";
                    card.style.zIndex = 10 - abs;
                    card.classList.remove("is-active");
                } else {
                    card.style.transform = "translateX(0px) translateZ(-450px) rotateY(180deg) scale(0.5)";
                    card.style.opacity = "0";
                    card.style.zIndex = 1;
                    card.classList.remove("is-active");
                }
            });

            const pBars = Array.from(document.querySelectorAll(".project-bar"));
            pBars.forEach((bar, i) => {
                bar.classList.remove("active", "done");
                const fill = bar.querySelector(".project-bar-fill");
                fill.style.animation = "none";
                fill.offsetHeight;
                fill.style.animation = "";

                if (i < pActiveIndex) {
                    bar.classList.add("done");
                } else if (i === pActiveIndex) {
                    bar.classList.add("active");
                }
            });
        }

        function resetProjectAutoPlay() {
            clearInterval(pAutoTimer);
            if (projectsHighlightPanel && projectsHighlightPanel.hidden) return;
            if (projectModal && !projectModal.hidden) return;
            const totalP = getVisibleProjectCards().length;
            if (totalP <= 1) return;
            pAutoTimer = setInterval(() => {
                pActiveIndex = (pActiveIndex + 1) % totalP;
                renderProjectCarousel();
            }, 5000);
        }

        function goToProject(index) {
            const totalP = getVisibleProjectCards().length;
            if (totalP === 0) return;
            pActiveIndex = (index + totalP) % totalP;
            renderProjectCarousel();
            resetProjectAutoPlay();
        }

        function openProjectPreview(card) {
            if (!projectModal || !projectModalBody) return;
            const titleEl = card.querySelector("h3");
            const videoUrl = (card.getAttribute("data-video") || "").trim();
            const fotoUrl = (card.getAttribute("data-foto") || "").trim();
            const imgSrc = card.querySelector("img")?.getAttribute("src") || "";
            const previewImg = fotoUrl || imgSrc;

            if (projectModalTitle) {
                projectModalTitle.textContent = titleEl ? titleEl.textContent : "Preview Project";
            }

            if (videoUrl) {
                projectModalBody.innerHTML = `<iframe src="${videoUrl}" allow="autoplay" allowfullscreen></iframe>`;
            } else if (previewImg) {
                projectModalBody.innerHTML = `<img src="${previewImg}" alt="${titleEl ? titleEl.textContent : "Preview"}">`;
            } else {
                projectModalBody.innerHTML = "<p>Preview belum tersedia.</p>";
            }

            projectModal.hidden = false;
            clearInterval(pAutoTimer);
        }

        function closeProjectPreview() {
            if (!projectModal || !projectModalBody) return;
            projectModal.hidden = true;
            projectModalBody.innerHTML = "";
            resetProjectAutoPlay();
        }

        closeProjectModalBtn?.addEventListener("click", closeProjectPreview);
        projectModalBackdrop?.addEventListener("click", closeProjectPreview);

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                if (projectModal && !projectModal.hidden) {
                    closeProjectPreview();
                } else if (navMenu.classList.contains("open")) {
                    navMenu.classList.remove("open");
                    menuToggle.setAttribute("aria-expanded", "false");
                }
            }
        });

        refreshProjectCarousel = (startIdx = 0) => {
            pActiveIndex = startIdx;
            renderProjectCarousel();
            resetProjectAutoPlay();
        };

        projectPrev.addEventListener("click", () => goToProject(pActiveIndex - 1));
        projectNext.addEventListener("click", () => goToProject(pActiveIndex + 1));

        projectTiles.forEach((card) => {
            card.addEventListener("click", (e) => {
                if (!card.closest(".projects-carousel")) return;
                if (e.target.closest("a")) return;
                const visibleCards = getVisibleProjectCards();
                const idx = visibleCards.indexOf(card);
                if (idx !== -1 && idx !== pActiveIndex) {
                    goToProject(idx);
                } else if (idx === pActiveIndex) {
                    openProjectPreview(card);
                }
            });
        });

        projectsCarousel.addEventListener("mouseenter", () => clearInterval(pAutoTimer));
        projectsCarousel.addEventListener("mouseleave", resetProjectAutoPlay);

        let pTouchStartX = 0;
        projectsCarousel.addEventListener("touchstart", (e) => {
            pTouchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        projectsCarousel.addEventListener("touchend", (e) => {
            const diff = e.changedTouches[0].screenX - pTouchStartX;
            if (Math.abs(diff) > 40) {
                goToProject(diff < 0 ? pActiveIndex + 1 : pActiveIndex - 1);
            }
        }, { passive: true });

        if (openProjectsBtn && projectsHighlightPanel && projectsTriggerWrap) {
            openProjectsBtn.addEventListener("click", () => {
                projectsHighlightPanel.hidden = false;
                projectsTriggerWrap.hidden = true;
                openProjectsBtn.setAttribute("aria-expanded", "true");
                refreshProjectCarousel(0);
            });
        }

        if (closeProjectsBtn && projectsHighlightPanel && projectsTriggerWrap && openProjectsBtn) {
            closeProjectsBtn.addEventListener("click", () => {
                clearInterval(pAutoTimer);
                projectsHighlightPanel.hidden = true;
                projectsTriggerWrap.hidden = false;
                openProjectsBtn.setAttribute("aria-expanded", "false");
            });
        }

        renderProjectCarousel();
    }
});