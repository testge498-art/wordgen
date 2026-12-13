const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  readBase: () => ipcRenderer.invoke("read-base"),
  writeBase: (text) => ipcRenderer.invoke("write-base", text),
  importFile: () => ipcRenderer.invoke("import-file"),
  clearBase: () => ipcRenderer.invoke("clear-base"),
  getBasePath: () => ipcRenderer.invoke("get-base-path")
});
