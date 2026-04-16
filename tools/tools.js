export const Tools = {
    Brush(state, page, x, y, properties) {
        const point = document.createElement("div");
        point.className = "brushPoint";

        point.style.position = "absolute";
        point.style.width = properties.size + "px";
        point.style.height = properties.size + "px";
        point.style.backgroundColor = properties.color;
        point.style.borderRadius = "50%";

        point.style.left = x + "px";
        point.style.top = y + "px";
        page.appendChild(point);
    },

    Eraser(state, page, x, y, properties) {
        const points = page.querySelectorAll(".brushPoint");
        const size = properties.size;

        for (let i = points.length - 1; i >= 0; i--) {
            const pnt = points[i];

            const pX = Math.round(parseFloat(pnt.style.left));
            const pY = Math.round(parseFloat(pnt.style.top));

            if ((pX - x) * (pX - x) + (pY - y) * (pY - y) < size * size) {
                pnt.remove();
            }

        }

    },

    Textbox: {
        onClick(state, page, x, y, properties) {
            if (state.activeTextbox) return;

            const textElem = document.createElement("div");
            textElem.className = "textbox";
            textElem.contentEditable = "true";

            textElem.style.position = "absolute";
            textElem.style.left = x + "px";
            textElem.style.top = y + "px";
            textElem.style.minWidth = "100px";
            textElem.style.minHeight = "30px";

            page.appendChild(textElem);

            setTimeout(() => textElem.focus(), 0)

            state.activeTextArea = textElem;
            state.isTyping = true;

            textElem.addEventListener("blur", () => {
                state.activeTextArea = null;
                state.isTyping = false;

                if(textElem.textContent.trim() === "") {
                    textElem.remove();
                }
            });

        }
    }
}