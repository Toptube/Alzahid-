'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('__ZAHED_DESKTOP__', {
  isDesktopApp: true,
  platform: process.platform,
  minimizeToTray: () => ipcRenderer.invoke('zahed:minimize-to-tray'),
  quitApp: () => ipcRenderer.invoke('zahed:quit-app'),
});
