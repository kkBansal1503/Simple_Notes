import { input } from "./core/input.js";
import { PageManager } from "./page/pageManager.js";
import { PieMenu } from "./ui/pieMenu.js";
import { ToolManager } from "./tools/toolManager.js";
import { Tools } from "./tools/tools.js";
import { cursor } from "./ui/cursor.js";
import { loadState, saveState } from "./save/save.js";


/* =================================
    ToolState
    ================================= */

const toolState = {
    isDrawing: false,
    lastX: 0,
    lastY: 0,
    isTyping: false,
    activeTextArea: null,
    hoveredElement: null,
    selectedElement: null,
};

/* ================================
    ToolProperties
    ================================= */

const toolProperties = {
    Brush: {
        size: 10,
        color: "#000000",
    },
    Eraser: {
        size: 50,
    },
    Textbox: {
        font: "16px sans-serif",
        color: "#000000",
    },
    Select: {

    }
};

/* =================================
   Init
    ================================= */
cursor.toolTip("Brush", toolProperties.Brush);

const saved = loadState();
if (saved) {
    PageManager.loadFromSavedState(saved);
} else {
    PageManager.createPage();
}

function save() {
    saveState(PageManager.getState());
}

(function () {
    ToolManager.setTool("Brush");

    PieMenu.onSelect((tool) => {
        ToolManager.setTool(tool);
        cursor.toolTip(tool, toolProperties[tool]);
    });

    document.getElementById("add-page").onclick = () => {
        PageManager.createPage();
        save();
    };

    document.getElementById("prev-page").onclick = () => {
        PageManager.prev();
        save();
    };

    document.getElementById("next-page").onclick = () => {
        PageManager.next();
        save();
    };

    document.addEventListener("input", (e) => {
        if (e.target.classList.contains("textbox")) {
            save();
        }
    });

    // Input Events

    input.onMouseDown((e) => {
        if (toolState.isTyping) return;

        const tool = ToolManager.getTool();
        const page = PageManager.getCurrentPage();
        const rect = page.getBoundingClientRect();

        toolState.isDrawing = true;
        toolState.lastX = e.clientX - rect.left;
        toolState.lastY = e.clientY - rect.top;

        if (tool === "Textbox") {

            if (!e.target.classList.contains("textbox") && toolState.activeTextArea == null) {
                Tools.Textbox.onClick(toolState, page, toolState.lastX, toolState.lastY, toolProperties.Textbox);
            }
            return;
        }
    });

    input.onMouseUp((e) => {
        toolState.isDrawing = false;
        toolState.lastX = null;
        toolState.lastY = null;
    });

    input.onMove((e) => {
        if (PieMenu.isOpen()) return;
        if (!toolState.isDrawing) return;

        const tool = ToolManager.getTool();
        if (!tool) return;

        const page = PageManager.getCurrentPage();
        const rect = page.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (tool === "Brush") {

            if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
                toolState.lastX = x;
                toolState.lastY = y;
                return;
            }

            const travX = x - toolState.lastX;
            const travY = y - toolState.lastY;
            const dist = Math.sqrt(travX * travX + travY * travY);
            const steps = Math.ceil(dist / (toolProperties.Brush.size / 2));

            for (let i = 0; i < steps; i++) {
                const t = i / steps;
                const iX = toolState.lastX + travX * t;
                const iY = toolState.lastY + travY * t;

                Tools.Brush(toolState, page, iX, iY, toolProperties.Brush);

            }

            Tools.Brush(toolState, page, x, y, toolProperties.Brush);

            toolState.lastX = x;
            toolState.lastY = y;

        } else if (tool === "Eraser") {

            Tools.Eraser(toolState, page, x, y, toolProperties.Eraser);

        }

    })

})();



