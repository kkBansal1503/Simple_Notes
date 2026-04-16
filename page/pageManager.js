export const PageManager = (() => {
    const container = document.getElementById("page-container");

    const state = {
        pages: [],
        currentPage: 0,
    };

    function createPage() {
        const page = document.createElement("div");
        page.classList.add("page");
        state.pages.push(page);
        state.currentPage = state.pages.length - 1;
        render();
    }

    function render() {
        container.innerHTML = "";
        container.appendChild(state.pages[state.currentPage]);
        const pageNoText = document.getElementById("page-no");
        const totalPagesText = document.getElementById("total-pages");
        pageNoText.textContent = `${state.currentPage + 1}`;
        totalPagesText.textContent = `${state.pages.length}`;
    }

    function next() {
        if (state.currentPage < state.pages.length - 1) {
            state.currentPage++;
            render();
        }
    }

    function prev() {
        if (state.currentPage > 0) {
            state.currentPage--;
            render();
        }
    }

    function getState() {
        return {
            currentPage: state.currentPage,
            pages: state.pages.map(page => page.innerHTML),
        };
    }

    function loadFromSavedState(savedState) {
        state.pages = savedState.pages.map(html => {
            const page = document.createElement("div");
            page.classList.add("page");
            page.innerHTML = html;
            
            page.querySelectorAll(".textbox").forEach(tb => {
                tb.addEventListener("blur", () => {
                    document.dispatchEvent(new CustomEvent("textbox:blur"));
                });
            });

            return page;

        });

        state.currentPage = Math.min(savedState.currentPage, state.pages.length - 1);
        render();

    }

    return { createPage, render, next, prev, getCurrentPage: () => state.pages[state.currentPage] ,getState, loadFromSavedState };

})();