import { input } from "../core/input.js";

export const cursor = (() => {
    const page = document.querySelector("page");
    const cursor = document.getElementById("custom-cursor");
    
    input.onMove((e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });

    function show() {
        cursor.style.display = "block";
    }
    function hide() {
        cursor.style.display = "none";
    }

    function toolTip(tool, properties) {
        if(tool === "Brush"){
            cursor.style.width = properties.size + "px";
            cursor.style.height = properties.size + "px";
            cursor.style.backgroundColor = properties.color;
            cursor.style.border = "none";
            show();
        }
        else if(tool === "Eraser"){
            cursor.style.width = properties.size * 2 + "px";
            cursor.style.height = properties.size * 2 + "px";
            cursor.style.backgroundColor = "transparent";
            cursor.style.border = "1px solid #000000";
            show();
        }
        else if(tool === "Textbox"){
            hide();
            page.style.cursor = "text";
        }
        else{
            hide();
        }
    }

    return { toolTip , show, hide };

})();