import { useEffect, useState } from 'react';
import { api } from '../img/api';

function Tienda() {

    const [productos, setProductos] = useState([]);
    const [msj, setMsj] = useState('');

    useEffect(() => {

        const cargarProductos = async () => {
            const res = await api.obtenerProductos();

            if (res.ok) {
              setProductos(res.productos);
            } else {
              setMsj(res.error);
            }
        };

        cargarProductos();

    }, []);

    return (
        <div className="tienda">

            <h1>Nuestra tienda</h1>
            <p>Conoce nuestros productos.</p>

            {msj && <p>{msj}</p>}

            <div className="productos-tienda">

                {productos.map((producto) => (

                    <div className="producto-tarjeta" key={producto.id}>

                        <h3>{producto.nombre}</h3>

                        <p>{producto.descripcion}</p>

                        <h4>${producto.precio}</h4>

                        <p>Stock disponible: {producto.stock}</p>

                    </div>

                ))}

                {productos.length === 0 && !msj && (
                    <p>No hay productos disponibles.</p>
                )}

            </div>

        </div>
    );
}

export default Tienda;