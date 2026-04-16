export const input = (() => {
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
        onMouseDown: fn => mouseDownListeners.push(fn),
        onMouseUp: fn => mouseUpListeners.push(fn),
    };

})();