import { app, BrowserWindow, ipcMain } from 'electron'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const currentDirectory = path.dirname(fileURLToPath(import.meta.url))
const apiBaseUrl = (process.env.API_BASE_URL || 'http://localhost:4000').replace(/\/+$/, '')

async function requestApi(route, { method = 'GET', token, body } = {}) {
    const headers = { 'Content-Type': 'application/json' }
    if (token) {
        headers.Authorization = `Bearer ${token}`
    }

    const response = await fetch(`${apiBaseUrl}${route}`, {
        method,
        headers,
        ...(body ? { body: JSON.stringify(body) } : {})
    })
    const payload = await response.json().catch(() => ({}))

    if (!response.ok) {
        throw new Error(payload.message || `Error del servidor (${response.status})`)
    }
    return payload
}

function registerRequestHandler(channel, handler) {
    ipcMain.handle(channel, async (event, ...args) => {
        if (event.senderFrame !== event.sender.mainFrame) {
            throw new Error('Solicitud no permitida')
        }
        return handler(...args)
    })
}

registerRequestHandler('auth:login', (credentials) => {
    if (!credentials || typeof credentials.correo !== 'string' || typeof credentials.contraseña !== 'string') {
        throw new Error('Ingresa un correo y una contraseña válidos')
    }
    return requestApi('/auth/login', { method: 'POST', body: credentials })
})

registerRequestHandler('auth:register', (details) => {
    if (!details || typeof details.nombre !== 'string' || typeof details.correo !== 'string'
        || typeof details.contraseña !== 'string') {
        throw new Error('Completa todos los campos')
    }
    return requestApi('/auth/registro', { method: 'POST', body: details })
})

registerRequestHandler('user:profile', (token) => requestApi('/usuarios/perfil', { token }))
registerRequestHandler('opinions:list', () => requestApi('/opiniones'))
registerRequestHandler('admin:users', (token) => requestApi('/usuarios', { token }))
registerRequestHandler('admin:opinions', (token) => requestApi('/usuarios/reseñas', { token }))

function createWindow() {
    const window = new BrowserWindow({
        width: 1050,
        height: 760,
        minWidth: 700,
        minHeight: 560,
        title: 'Portafolio | Escritorio',
        webPreferences: {
            preload: path.join(currentDirectory, 'preload.cjs'),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true
        }
    })

    window.loadFile(path.join(currentDirectory, 'index.html'))
}

app.whenReady().then(() => {
    createWindow()
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow()
        }
    })
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})
