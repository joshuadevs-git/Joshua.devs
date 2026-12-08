
document.addEventListener("DOMContentLoaded", () => {
    const pageContent = document.getElementById("page-content");
    const navigationButtons = document.querySelectorAll("[data-nav-link]");

    const validPages = ["about", "resume", "projects", "blog", "contact"];
    const siteName = "Joshua Lamis";

    let currentPage = "";
    let requestNumber = 0;

    if (!pageContent) {
        console.error("ERROR: #page-content was not found.");
        return;
    }

    async function loadPage(pageName, updateHistory = true) {

        if (!validPages.includes(pageName)) {
            pageName = "about";
        }

        if (pageName === currentPage) return;

        const thisRequest = ++requestNumber;

        pageContent.innerHTML = "<p>Loading page...</p>";

        try {
            const pageUrl = `./pages/${pageName}.html`;

            console.log("Loading:", pageUrl);

            const response = await fetch(pageUrl);

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${pageUrl}`);
            }

            const html = await response.text();

            if (thisRequest !== requestNumber) return;

            pageContent.innerHTML = html;

            // Find the loaded article
            const article = pageContent.querySelector("article[data-page]");

            if (!article) {
                throw new Error(`No article[data-page] found in ${pageName}.html`);
            }

            // Remove active from every loaded article
            pageContent.querySelectorAll("article").forEach(element => {
                element.classList.remove("active");
            });

            // Activate the current article
            article.classList.add("active");

            currentPage = pageName;

            // Update navigation buttons
            navigationButtons.forEach(button => {
                const active = button.dataset.pageTarget === pageName;

                button.classList.toggle("active", active);

                if (active) {
                    button.setAttribute("aria-current", "page");
                } else {
                    button.removeAttribute("aria-current");
                }
            });

            // Update browser title
            const title = pageName.charAt(0).toUpperCase() + pageName.slice(1);
            document.title = `${title} | ${siteName}`;

            // Update browser history
            if (updateHistory) {
                history.pushState(
                    { page: pageName },
                    "",
                    `#${pageName}`
                );
            }

            // Notify other scripts
            document.dispatchEvent(
                new CustomEvent("portfolio:page-loaded", {
                    detail: { page: pageName }
                })
            );

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            console.log(`SUCCESS: ${pageName} page loaded.`);

        } catch (error) {

            if (thisRequest !== requestNumber) return;

            console.error("PAGE LOADING ERROR:", error);

            currentPage = "";

            pageContent.innerHTML = `
                <section class="page-error">
                    <h2>Unable to load this page</h2>
                    <p>${error.message}</p>
                    <button type="button" id="retry-page">
                        Try Again
                    </button>
                </section>
            `;

            document.getElementById("retry-page")?.addEventListener("click", () => {
                loadPage(pageName, false);
            });
        }
    }

    // Navigation clicks
    navigationButtons.forEach(button => {
        button.addEventListener("click", () => {
            loadPage(button.dataset.pageTarget);
        });
    });

    // Browser back and forward
    window.addEventListener("popstate", () => {
        currentPage = "";
        loadPage(window.location.hash.slice(1) || "about", false);
    });

    window.loadPortfolioPage = loadPage;

    // Initial page
    loadPage(window.location.hash.slice(1) || "about", false);
});
