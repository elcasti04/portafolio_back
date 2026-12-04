const authView = document.querySelector('#auth-view')
const appView = document.querySelector('#app-view')
const authForm = document.querySelector('#auth-form')
const authError = document.querySelector('#auth-error')
const nameField = document.querySelector('#name-field')
const passwordField = document.querySelector('#password')
const authTitle = document.querySelector('#auth-title')
const authSubtitle = document.querySelector('#auth-subtitle')
const submitAuth = document.querySelector('#submit-auth')
const toggleAuth = document.querySelector('#toggle-auth')
const panelContent = document.querySelector('#panel-content')
const panelError = document.querySelector('#panel-error')

let isRegistering = false
let currentUser
let token

function setAuthMode(registering) {
    isRegistering = registering
    nameField.classList.toggle('hidden', !registering)
    nameField.querySelector('input').required = registering
    passwordField.autocomplete = registering ? 'new-password' : 'current-password'
    passwordField.value = ''
    authTitle.textContent = registering ? 'Crear cuenta' : 'Bienvenido'
    authSubtitle.textContent = registering
        ? 'Regístrate para acceder a tu espacio.'
        : 'Inicia sesión para continuar a tu espacio.'
    submitAuth.textContent = registering ? 'Crear cuenta' : 'Iniciar sesión'
    toggleAuth.textContent = registering ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'
    authError.textContent = ''
}

function createRouteButton(label, action) {
    const button = document.createElement('button')
    button.className = 'route-button'
    button.type = 'button'
    button.textContent = label
    button.addEventListener('click', action)
    return button
}

function renderKeyValue(data) {
    const list = document.createElement('dl')
    list.className = 'details'
    Object.entries(data).forEach(([key, value]) => {
        const row = document.createElement('div')
        const term = document.createElement('dt')
        const description = document.createElement('dd')
        term.textContent = key
        description.textContent = value == null ? '—' : String(value)
        row.append(term, description)
        list.append(row)
    })
    panelContent.replaceChildren(list)
}

function renderRows(rows) {
    if (!Array.isArray(rows) || rows.length === 0) {
        panelContent.textContent = 'No hay registros para mostrar.'
        return
    }

    const table = document.createElement('table')
    const headers = Object.keys(rows[0])
    const head = document.createElement('thead')
    const headerRow = document.createElement('tr')
    headers.forEach((header) => {
        const cell = document.createElement('th')
        cell.textContent = header
        headerRow.append(cell)
    })
    head.append(headerRow)

    const body = document.createElement('tbody')
    rows.forEach((row) => {
        const tableRow = document.createElement('tr')
        headers.forEach((header) => {
            const cell = document.createElement('td')
            const value = row[header]
            cell.textContent = value == null ? '—' : String(value)
            tableRow.append(cell)
        })
        body.append(tableRow)
    })
    table.append(head, body)
    panelContent.replaceChildren(table)
}

async function showPanel(title, loader, renderer) {
    document.querySelector('#panel-title').textContent = title
    panelError.textContent = ''
    panelContent.textContent = 'Cargando…'
    try {
        const result = await loader()
        renderer(result)
    } catch (error) {
        panelContent.replaceChildren()
        panelError.textContent = error.message
    }
}

function openWorkspace(loginResult) {
    token = loginResult.token
    currentUser = loginResult.user
    authView.classList.add('hidden')
    appView.classList.remove('hidden')
    document.querySelector('#user-name').textContent = currentUser.nombre
    document.querySelector('#role-badge').textContent = currentUser.rol

    const nav = document.querySelector('#route-nav')
    nav.replaceChildren(
        createRouteButton('Mi perfil', () => showPanel('Mi perfil', () => window.desktop.getProfile(token), renderKeyValue)),
        createRouteButton('Opiniones', () => showPanel('Opiniones', () => window.desktop.getOpinions(), renderRows))
    )

    if (currentUser.rol === 'admin') {
        nav.append(
            createRouteButton('Usuarios', () => showPanel('Usuarios', () => window.desktop.getUsers(token), renderRows)),
            createRouteButton('Administrar opiniones', () => showPanel(
                'Administrar opiniones',
                () => window.desktop.getAdminOpinions(token),
                renderRows
            ))
        )
    }

    showPanel('Mi perfil', () => window.desktop.getProfile(token), renderKeyValue)
}

authForm.addEventListener('submit', async (event) => {
    event.preventDefault()
    authError.textContent = ''
    submitAuth.disabled = true
    try {
        const details = {
            correo: document.querySelector('#email').value.trim(),
            contraseña: passwordField.value
        }
        if (isRegistering) {
            details.nombre = document.querySelector('#name').value.trim()
            await window.desktop.register(details)
            setAuthMode(false)
            authError.textContent = 'Cuenta creada. Ahora puedes iniciar sesión.'
            return
        }
        openWorkspace(await window.desktop.login(details))
    } catch (error) {
        authError.textContent = error.message
    } finally {
        submitAuth.disabled = false
    }
})

toggleAuth.addEventListener('click', () => setAuthMode(!isRegistering))

document.querySelector('#logout').addEventListener('click', () => {
    token = undefined
    currentUser = undefined
    panelContent.replaceChildren()
    appView.classList.add('hidden')
    authView.classList.remove('hidden')
    authForm.reset()
    setAuthMode(false)
})
