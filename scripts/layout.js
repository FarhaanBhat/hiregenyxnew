(function () {
    const navbarTarget = document.getElementById("navbar");
    const footerTarget = document.getElementById("footer");

    const setActiveNav = (root) => {
        const activePage = document.body.dataset.page;
        if (!activePage) return;

        const activeLink = root.querySelector(`[data-nav="${activePage}"]`);
        if (activeLink) {
            activeLink.classList.add("active");
        }

        if (activePage === "services") {
            const servicesToggle = root.querySelector(".services-toggle");
            if (servicesToggle) {
                servicesToggle.classList.add("active");
            }
        }
    };
            const header = navbarTarget.querySelector(".site-header");
            const header = navbarTarget.querySelector(".site-header");
            const header = navbarTarget.querySelector(".site-header");

    const setupNavbarInteractions = (root) => {
        const toggleBtn = root.querySelector(".nav-toggle");
        const nav = root.querySelector(".site-nav");
        const servicesMenu = root.querySelector(".services-menu");
        const servicesToggle = root.querySelector(".services-toggle");

        const closeServicesMenu = () => {
            if (!servicesMenu || !servicesToggle) return;
            servicesMenu.classList.remove("open");
            servicesToggle.setAttribute("aria-expanded", "false");
        };

        if (toggleBtn && nav) {
            toggleBtn.addEventListener("click", () => {
                const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
                toggleBtn.setAttribute("aria-expanded", String(!expanded));
                nav.classList.toggle("open", !expanded);
            });
        }

        if (servicesMenu && servicesToggle) {
            servicesToggle.addEventListener("click", () => {
                const expanded = servicesToggle.getAttribute("aria-expanded") === "true";
                servicesMenu.classList.toggle("open", !expanded);
                servicesToggle.setAttribute("aria-expanded", String(!expanded));
            });

            document.addEventListener("click", (event) => {
                if (!servicesMenu.contains(event.target)) {
                    closeServicesMenu();
                }
            });
        }

        root.querySelectorAll(".site-nav a").forEach((link) => {
            link.addEventListener("click", () => {
                if (nav) {
                    nav.classList.remove("open");
                }
                if (toggleBtn) {
                    toggleBtn.setAttribute("aria-expanded", "false");
                }
                closeServicesMenu();
            });
        });
    };

            if (toggleBtn && nav) {
                toggleBtn.addEventListener("click", () => {
                    const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
                    toggleBtn.setAttribute("aria-expanded", String(!expanded));
                    nav.classList.toggle("open", !expanded);
                });
            }

            if (header) {
                const syncScrollState = () => {
                    header.classList.toggle("scrolled", window.scrollY > 50);
                };

                syncScrollState();
                window.addEventListener("scroll", syncScrollState, { passive: true });
            }
        })
        .catch(() => {
            navbarTarget.innerHTML = "";
        });
    if (navbarTarget) {
        fetch("components/navbar.html")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to load navbar component");
                }
                return response.text();
            })
            .then((markup) => {
                navbarTarget.innerHTML = markup;
                setActiveNav(navbarTarget);
                setupNavbarInteractions(navbarTarget);
            })
            .catch(() => {
                navbarTarget.innerHTML = "";
            });
    }

    if (footerTarget) {
        fetch("components/footer.html")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to load footer component");
                }
                return response.text();
            })
            .then((markup) => {
                footerTarget.innerHTML = markup;
            })
            .catch(() => {
                footerTarget.innerHTML = "";
            });
    }
})();
