/* =================================
   Input System
   ================================= */

const input = (() => {
    let mouseX = 0;
    let mouseY = 0;

    const moveListeners = [];
    const keyDownListeners = [];
    const keyUpListeners = [];
    const mouseDownListeners = [];
    const mouseUpListeners = [];

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        moveListeners.forEach(fn => fn(e));
    });

    document.addEventListener("keydown", (e) => {
        keyDownListeners.forEach(fn => fn(e));
    });

    document.addEventListener("keyup", (e) => {
        keyUpListeners.forEach(fn => fn(e));
    });

    document.addEventListener("mousedown", (e) => {
        mouseDownListeners.forEach(fn => fn(e));
    });

    document.addEventListener("mouseup", (e) => {
        mouseUpListeners.forEach(fn => fn(e));
    });

    return {
        getMouse: () => ({ x: mouseX, y: mouseY }),
        onMove: fn => moveListeners.push(fn),
        onKeyDown: fn => keyDownListeners.push(fn),
        onKeyUp: fn => keyUpListeners.push(fn),
        noMouseDown: fn => mouseDownListeners.push(fn),
        onMouseUp: fn => mouseUpListeners.push(fn),
    };

})();

/* =================================
   Page Manager
   ================================= */

const PageManager = (() => {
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
        if(state.currentPage< state.pages.length-1) {
            state.currentPage++;
            render();
        }
    }

    function prev() {
        if(state.currentPage > 0) {
            state.currentPage--;
            render();
        }
    }

    return {createPage, render, next, prev};

})();

/* =================================
   Pie Menu
   ================================= */

const PieMenu = ((input) => {
    const menu = document.getElementById("pie-menu");
    const items = menu.querySelectorAll(".item");

    const radius = 150;
    const deadZone = 30;

    let isOpen = false;
    let selectedIndex = null;

    /* ----------------------------------------
    Item-Layout
    -----------------------------------------*/
    items.forEach((item, i) => {
        const angle = (i / items.length) * 2 * Math.PI;

        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);

        item.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    });

    /* ----------------------------------------
    Helper
    -----------------------------------------*/

    function open(x,y) {
        menu.style.left = x + "px";
        menu.style.top = y + "px";
        menu.style.display = "block";
        isOpen = true;
    }

    function close() {
        menu.style.display = "none";
        isOpen = false;
        
        if(selectedIndex != null && onSelect) {
            const tool = items[selectedIndex].dataset.tool;
            onSelect(tool);
        }

    }

    function highlight(index) {
        items.forEach(i => i.classList.remove("active"));
        if(index != null) items[index].classList.add("active");
    }

    /* ----------------------------------------
    Item Selection
    -----------------------------------------*/

    function handleSelect(e) {
        if (!isOpen) return;

        const rect = menu.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const mDistX = e.clientX - cx;
        const mDistY = e.clientY - cy;

        const mDistSq = mDistX * mDistX + mDistY * mDistY;

        if (mDistSq < deadZone * deadZone) {
            selectedIndex = null;
            highlight(null);
            return;
        }

        let angle = Math.atan2(mDistY, mDistX);
        angle = (angle + 2 * Math.PI) % (2 * Math.PI);

        const sectorAngle = (2 * Math.PI) / items.length;
        angle += sectorAngle / 2;
        angle = angle % (2 * Math.PI);

        const index = Math.floor(angle/sectorAngle);

        selectedIndex = index;
        highlight(index);

    }

    let onSelect = null;

    function setOnSelect(fn) {
        onSelect = fn;
    }
    
    /* ----------------------------------------
    Input Handling
    -----------------------------------------*/

    input.onKeyDown((e) => {
        if(e.key === "`" && !isOpen) {
            const { x, y } = input.getMouse();
            open(x, y);
        }
    });

    input.onKeyUp((e) => {
        if(e.key === "`" && isOpen) {
            close();
        }
    });

    input.onMove(handleSelect);

    return {onSelect: setOnSelect,isOpen: () => isOpen};

})(input);

/* =================================
   Tool Manager
   ================================= */

const ToolManager = (() => {
    let activeTool = null;

    function setTool(tool) {
        activeTool = tool;
        console.log("Active tool:", activeTool);
    }

    function getTool() {
        return activeTool;
    }

    return {setTool, getTool};

})();

/* =================================
   App
    ================================= */

(function () {
    PageManager.createPage();

    PieMenu.onSelect((tool) => {
        ToolManager.setTool(tool);
    })

    document.getElementById("add-page").onclick = () => {
        PageManager.createPage();
    };

    document.getElementById("prev-page").onclick = () => {
        PageManager.prev();
    }

    document.getElementById("next-page").onclick = () => {
        PageManager.next();
    }

})();




// const menu = document.getElementById("pie-menu");
// const items = document.querySelectorAll(".item");

// const radius = 150;
// const deadZone = 30;

// let mouseX = 0;
// let mouseY = 0;
// let isOpen = false;

// const angleStep = (2 * Math.PI) / items.length;

// items.forEach((item, i) => {
//     const angle = i * angleStep;

//     const x = radius * Math.cos(angle);
//     const y = radius * Math.sin(angle);

//     item.style.transform =
//         `translate(${x}px, ${y}px) translate(-50%, -50%)`;
// });

// document.addEventListener("mousemove", (e) => {
//     mouseX = e.clientX;
//     mouseY = e.clientY;

//     if (!isOpen) return;

//     const rect = menu.getBoundingClientRect();
//     const cx = rect.left + rect.width / 2;
//     const cy = rect.top + rect.height / 2;

//     const dx = e.clientX - cx;
//     const dy = e.clientY - cy;

//     const distSq = dx * dx + dy * dy;

//     if (distSq < deadZone * deadZone) {
//         items.forEach(i => i.classList.remove("active"));
//         return;
//     }

//     let minDist = Infinity;
//     let selectedIndex = -1;

//     items.forEach((item, i) => {
//         const r = item.getBoundingClientRect();

//         const ix = r.left + r.width / 2;
//         const iy = r.top + r.height / 2;

//         const ddx = e.clientX - ix;
//         const ddy = e.clientY - iy;

//         const d = ddx * ddx + ddy * ddy;

//         if (d < minDist) {
//             minDist = d;
//             selectedIndex = i;
//         }
//     });

//     items.forEach(i => i.classList.remove("active"));
//     items[selectedIndex].classList.add("active");
// });

// document.addEventListener("keydown", (e) => {
//     if (e.key === "`" && !isOpen) {
//         menu.style.left = mouseX + "px";
//         menu.style.top = mouseY + "px";
//         menu.style.display = "block";
//         isOpen = true;
//     }
// });

// document.addEventListener("keyup", (e) => {
//     if (e.key === "`") {
//         const active = document.querySelector(".item.active");

//         if (active)
//         {
//             console.log("Selected tool:", active.dataset.tool);
//         }

//         menu.style.display = "none";
//         isOpen = false;
//     }
// });