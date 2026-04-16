let activeTool = null;

export const ToolManager = (() => {

    function setTool(tool) {
        activeTool = tool;
    }

    function getTool() {
        console.log(activeTool);
        return activeTool;
    }

    return { setTool, getTool };

})();