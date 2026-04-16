const STORAGE_KEY = "simple_notes_data";

export function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function loadState() {
    const data = localStorage.getItem(STORAGE_KEY);
    if(!data) return null;
    
    try {
        return JSON.parse(data);
    } catch (e) {
        console.error("Failed to parse saved data:", e);
        return null;
    }
}