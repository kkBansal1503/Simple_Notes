import { input } from "../core/input.js";

export const PieMenu = ((input) => {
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

    function open(x, y) {
        menu.style.left = x + "px";
        menu.style.top = y + "px";
        menu.style.display = "block";
        isOpen = true;
    }

    function close() {
        menu.style.display = "none";
        isOpen = false;

        if (selectedIndex != null && onSelect) {
            const tool = items[selectedIndex].dataset.tool;
            onSelect(tool);
        }

    }

    function highlight(index) {
        items.forEach(i => i.classList.remove("active"));
        if (index != null) items[index].classList.add("active");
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

        const index = Math.floor(angle / sectorAngle);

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
        if (e.key === "`" && !isOpen) {
            const { x, y } = input.getMouse();
            open(x, y);
        }
    });

    input.onKeyUp((e) => {
        if (e.key === "`" && isOpen) {
            close();
        }
    });

    input.onMove(handleSelect);

    return { onSelect: setOnSelect, isOpen: () => isOpen };

})(input);