import { contextBridge, ipcRenderer } from 'electron';
contextBridge.exposeInMainWorld('electron', {
    quitApp: () => ipcRenderer.send('app-quit'),
    setResolution: (width, height) => ipcRenderer.send('set-resolution', width, height)
});
//# sourceMappingURL=preload.js.map