"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld('electron', {
    // Add any IPC methods here if needed
    ipcRenderer: {
        send: (channel, data) => electron_1.ipcRenderer.send(channel, data),
        on: (channel, func) => electron_1.ipcRenderer.on(channel, (event, ...args) => func(event, ...args)),
    },
});
//# sourceMappingURL=preload.js.map