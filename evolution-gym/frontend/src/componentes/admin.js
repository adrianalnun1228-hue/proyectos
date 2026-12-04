import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../img/api';

function Admin() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        stock: ''
    });

    const [msj, setMsj] = useState(null);
    const [productos, setProductos] = useState([]);
    const [idEditar, setIdEditar] = useState(null);

    useEffect(() => {

        const token = localStorage.getItem('token');
        const tipo = localStorage.getItem('tipo');

        if (!token || tipo !== 'admin') {
            navigate('/login');
        } else {
            cargarProductos();
        }

    }, [navigate]);

    const cargarProductos = async () => {

        const res = await api.obtenerProductos();

        if (res.ok) {
            setProductos(res.productos);
        } else {
            setMsj({ tipo: 'error', texto: res.error });
        }
    };

    if (
        !localStorage.getItem('token') ||
        localStorage.getItem('tipo') !== 'admin'
    ) {
        return null;
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const datos = {
            ...form,
            precio: Number(form.precio),
            stock: Number(form.stock)
        };

        let res;

        if (idEditar !== null) {
            res = await api.editarProducto(idEditar, datos);
        } else {
            res = await api.agregarProducto(datos);
        }

        if (res.error) {
            setMsj({ tipo: 'error', texto: res.error });
        } else {
            setMsj({ tipo: 'ok', texto: res.mensaje });

            setForm({
                nombre: '',
                descripcion: '',
                precio: '',
                stock: ''
            });

            setIdEditar(null);
            cargarProductos();
        }
    };

    const seleccionarProducto = (producto) => {

        setIdEditar(producto.id);

        setForm({
            nombre: producto.nombre,
            descripcion: producto.descripcion || '',
            precio: producto.precio,
            stock: producto.stock
        });

        setMsj(null);
    };

    const cancelarEdicion = () => {

        setIdEditar(null);

        setForm({
            nombre: '',
            descripcion: '',
            precio: '',
            stock: ''
        });

        setMsj(null);
    };

    const eliminarProducto = async (id) => {

        const confirmar = window.confirm(
            '¿Estás seguro de que deseas eliminar este producto?'
        );

        if (!confirmar) {
            return;
        }

        const res = await api.eliminarProducto(id);

        if (res.error) {
            setMsj({ tipo: 'error', texto: res.error });
        } else {
            setMsj({ tipo: 'ok', texto: res.mensaje });

            if (idEditar === id) {
                cancelarEdicion();
            }

            cargarProductos();
        }
    };

    return (
        <div className="admin">

            <h1>Panel de administración</h1>
            <h2>Bienvenido, administrador</h2>

            <div className="opcion">

                <h3>
                    {idEditar !== null ? 'Editar producto' : 'Agregar productos'}
                </h3>

                <form onSubmit={handleSubmit}>

                    <label>Nombre del producto:</label>
                    <input
                        type="text"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        required
                    />

                    <label>Descripción:</label>
                    <input
                        type="text"
                        name="descripcion"
                        value={form.descripcion}
                        onChange={handleChange}
                    />

                    <label>Precio:</label>
                    <input
                        type="number"
                        name="precio"
                        min="0"
                        step="0.01"
                        value={form.precio}
                        onChange={handleChange}
                        required
                    />

                    <label>Stock:</label>
                    <input
                        type="number"
                        name="stock"
                        min="0"
                        step="1"
                        value={form.stock}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        {idEditar !== null ? 'Guardar cambios' : 'Guardar producto'}
                    </button>

                    {idEditar !== null && (
                        <button type="button" onClick={cancelarEdicion}>
                            Cancelar edición
                        </button>
                    )}

                </form>

                {msj && (
                    <p className={msj.tipo}>
                        {msj.texto}
                    </p>
                )}

            </div>

            <div className="opcion">

                <h3>Productos registrados</h3>

                <table border="1" cellPadding="10">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Descripción</th>
                            <th>Precio</th>
                            <th>Stock</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>

                        {productos.length > 0 ? (

                            productos.map((producto) => (

                                <tr key={producto.id}>
                                    <td>{producto.id}</td>
                                    <td>{producto.nombre}</td>
                                    <td>{producto.descripcion}</td>
                                    <td>${producto.precio.toFixed(2)}</td>
                                    <td>{producto.stock}</td>

                                    <td>
                                        <button
                                            type="button"
                                            onClick={() => seleccionarProducto(producto)}
                                        >
                                            Editar
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => eliminarProducto(producto.id)}
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="6">
                                    No hay productos registrados.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Admin;