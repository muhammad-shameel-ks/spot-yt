import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
    // Add any IPC methods here if needed
    ipcRenderer: {
        send: (channel: string, data: any) => ipcRenderer.send(channel, data),
        on: (channel: string, func: (event: any, ...args: any[]) => void) =>
            ipcRenderer.on(channel, (event, ...args) => func(event, ...args)),
    },
});
