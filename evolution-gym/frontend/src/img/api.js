const API_URL = "http://localhost:5000/api";

const getToken = () => localStorage.getItem("token");

const headers = (conAuth = true) => {
    const h = { 'Content-Type': 'application/json' };

    if (conAuth && getToken()) {
        h['Authorization'] = `Bearer ${getToken()}`;
    }
    return h;
};
export const api = {
    registro: (data) =>
        fetch(`${API_URL}/registro`, {
            method: 'POST',
            headers: headers(false),
            body: JSON.stringify(data),
        }).then(async r => {
            const j = await r.json();

            return {
                ok: r.ok,
                error: r.ok ? null : j['mensaje-api'],
                mensaje: j['mensaje-api']
            };
        }),
    login: (data) =>
    fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: headers(false),
        body: JSON.stringify(data),
    }).then(async r => {
        const j = await r.json();

        return {
            ok: r.ok,
            error: r.ok ? null : j['mensaje-api'],
            mensaje: j['mensaje-api'],
            token: j.token,
            usuario: j.usuario,
            tipo: j.tipo
        };
    }),
        perfil: () =>
        fetch(`${API_URL}/perfil`, {
            method: 'GET',
            headers: headers(true),
        }).then(async r => {
            const j = await r.json();

            return {
                ok: r.ok,
                error: r.ok ? null : j['mensaje-api'],
                datos: j
            };
        }),
            agregarProducto: (data) =>
        fetch(`${API_URL}/productos`, {
            method: 'POST',
            headers: headers(true),
            body: JSON.stringify(data),
        }).then(async r => {
            const j = await r.json();

            return {
                ok: r.ok,
                error: r.ok ? null : j['mensaje-api'],
                mensaje: j['mensaje-api']
            };
        }),
            obtenerProductos: () =>
        fetch(`${API_URL}/productos`, {
            method: 'GET',
            headers: headers(false),
        }).then(async r => {
            const j = await r.json();

            return {
                ok: r.ok,
                error: r.ok ? null : j['mensaje-api'],
                productos: r.ok ? j : []
            };
        }),
            editarProducto: (id, data) =>
        fetch(`${API_URL}/productos/${id}`, {
            method: 'PUT',
            headers: headers(true),
            body: JSON.stringify(data),
        }).then(async r => {
            const j = await r.json();

            return {
                ok: r.ok,
                error: r.ok ? null : j['mensaje-api'],
                mensaje: j['mensaje-api']
            };
        }),
        eliminarProducto: (id) =>
    fetch(`${API_URL}/productos/${id}`, {
        method: 'DELETE',
        headers: headers(true),
    }).then(async r => {
        const j = await r.json();

        return {
            ok: r.ok,
            error: r.ok ? null : j['mensaje-api'],
            mensaje: j['mensaje-api']
        };
    }),

};