import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
    quitApp: () => ipcRenderer.send('app-quit'),
    setResolution: (width: number, height: number) => ipcRenderer.send('set-resolution', width, height)
});
