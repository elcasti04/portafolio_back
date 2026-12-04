const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('desktop', {
    login: (credentials) => ipcRenderer.invoke('auth:login', credentials),
    register: (details) => ipcRenderer.invoke('auth:register', details),
    getProfile: (token) => ipcRenderer.invoke('user:profile', token),
    getOpinions: () => ipcRenderer.invoke('opinions:list'),
    getUsers: (token) => ipcRenderer.invoke('admin:users', token),
    getAdminOpinions: (token) => ipcRenderer.invoke('admin:opinions', token)
})
