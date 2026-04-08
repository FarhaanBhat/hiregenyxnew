(function () {
    const navbarTarget = document.getElementById("navbar");
    if (!navbarTarget) return;

    fetch("components/navbar.html")
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to load navbar component");
            }
            return response.text();
        })
        .then((markup) => {
            navbarTarget.innerHTML = markup;

            const activePage = document.body.dataset.page;
            if (activePage) {
                const activeLink = navbarTarget.querySelector(`[data-nav="${activePage}"]`);
                if (activeLink) {
                    activeLink.classList.add("active");
                }
            }

            const toggleBtn = navbarTarget.querySelector(".nav-toggle");
            const nav = navbarTarget.querySelector(".site-nav");

            if (toggleBtn && nav) {
                toggleBtn.addEventListener("click", () => {
                    const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
                    toggleBtn.setAttribute("aria-expanded", String(!expanded));
                    nav.classList.toggle("open", !expanded);
                });
            }
        })
        .catch(() => {
            navbarTarget.innerHTML = "";
        });
})();
