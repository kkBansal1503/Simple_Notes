let zoom_level = 1;

function setZoom(value) {
    zoom_level = value;

    const notes = document.querySelector('.notes');
    if (!notes) return;

    notes.forEach(p => {
        p.style.transform = `scale(${zoom_level})`;
    });
}

function zoomIn() {
    setZoom(Math.min(1.3, zoom_level + 0.1));
}

function zoomOut() {
    setZoom(Math.max(0.5, zoom_level - 0.1));
}

document.addEventListener('wheel', (e) => {
    if (e.ctrlKey) {
        e.preventDefault();

        if (e.deltaY < 0) zoomIn();
        else zoomOut();
    }
}, { passive: false });