# LIBRERIAS
from flask import Flask, render_template, jsonify, request

from config_app import Config

from flask_mysqldb import MySQL

from flask_cors import CORS

from flask_jwt_extended import (JWTManager, create_access_token, jwt_required, get_jwt_identity)

from werkzeug.security import generate_password_hash, check_password_hash


# Configuracion de la aplicacion
app = Flask(__name__)

CORS(
    app,
    resources={r"/api/*": {"origins": "*"}},
    allow_headers=["Content-Type", "Authorization"],
    methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"]
)

app.config.from_object(Config)

mariadb = MySQL(app)

jwt = JWTManager(app)


@app.route("/")
def index():
    return "Hola mundo"


@app.route('/test')
def test():

    try:
        # ejecutar conexion al db
        testdb = mariadb.connection.cursor()
        sqltest = "SELECT 'Conexion exitosa a Maria db' AS mensaje"
        testdb.execute(sqltest)
        resultado_test = testdb.fetchone()
        testdb.close()

        msj = f"Estado de la conexion: {resultado_test}"

        return msj

    except Exception as e:
        msj = f"Error:{e}"
        return msj


@app.route('/api/registro', methods=['POST'])
def registro():

    datos = request.get_json(silent=True) or {}

    nombre = datos.get('rName', '').strip()
    apellidos = datos.get('rApell', '').strip()
    correo = datos.get('rCorreo', '').strip()
    contra = datos.get('rContra', '').strip()

    if not nombre or not apellidos or not correo or not contra:
        return jsonify({"mensaje-api": "Todos los campos son obligatorios"}), 400

    if len(contra) < 8:
        return jsonify({"mensaje-api": "La contraseña debe tener al menos 8 caracteres"}), 400

    hashed_pass = generate_password_hash(contra)

    try:
        registrarUsuario = mariadb.connection.cursor()

        sqlInsertarUsuario = """
        INSERT INTO usuario
        (name_user, lname_user, correo_user, tel_user, user_pass)
        VALUES (%s, %s, %s, %s, %s)
        """

        registrarUsuario.execute(sqlInsertarUsuario, (nombre, apellidos, correo, '', hashed_pass))

        mariadb.connection.commit()
        registrarUsuario.close()

        return jsonify({"mensaje-api": "Usuario registrado correctamente"}), 201

    except Exception as e:
        mariadb.connection.rollback()
        return jsonify({"mensaje-api": f"Error al registrar usuario: {e}"}), 500

@app.route('/api/login', methods=['POST'])
def login():

    datos = request.get_json(silent=True) or {}

    correo = datos.get('rCorreo', '').strip()
    contra = datos.get('rContra', '').strip()

    if not correo or not contra:
        return jsonify({"mensaje-api": "Ingresa tu correo y contraseña"}), 400

    try:
        cursor = mariadb.connection.cursor()

        sqlBuscarUsuario = """
        SELECT id_user, name_user, user_pass, user_tipo
        FROM usuario
        WHERE correo_user = %s
        """

        cursor.execute(sqlBuscarUsuario, (correo,))
        usuario = cursor.fetchone()
        cursor.close()

        if usuario is None:
            return jsonify({"mensaje-api": "Correo o contraseña incorrectos"}), 401

        if not check_password_hash(usuario[2], contra):
            return jsonify({"mensaje-api": "Correo o contraseña incorrectos"}), 401

        token = create_access_token(identity=str(usuario[0]))

        return jsonify({
            "mensaje-api": "Inicio de sesión exitoso",
            "token": token,
            "usuario": usuario[1],
            "tipo": usuario[3]
        }), 200

    except Exception as e:
        return jsonify({"mensaje-api": f"Error al iniciar sesión: {e}"}), 500

@app.route('/api/perfil', methods=['GET'])
@jwt_required()
def perfil():

    id_usuario = get_jwt_identity()

    try:
        cursor = mariadb.connection.cursor()

        sqlBuscarUsuario = """
        SELECT name_user, lname_user, correo_user
        FROM usuario
        WHERE id_user = %s
        """

        cursor.execute(sqlBuscarUsuario, (id_usuario,))
        usuario = cursor.fetchone()
        cursor.close()

        if usuario is None:
            return jsonify({"mensaje-api": "Usuario no encontrado"}), 404

        return jsonify({
            "nombre": usuario[0],
            "apellidos": usuario[1],
            "correo": usuario[2]
        }), 200

    except Exception as e:
        return jsonify({"mensaje-api": f"Error al consultar perfil: {e}"}), 500

@app.route('/api/productos', methods=['GET'])
def obtenerProductos():

    try:
        cursor = mariadb.connection.cursor()

        sqlProductos = """
        SELECT id_producto, nombre_producto, descripcion, precio, stock
        FROM producto
        """

        cursor.execute(sqlProductos)
        productos = cursor.fetchall()
        cursor.close()

        listaProductos = []

        for producto in productos:
            listaProductos.append({
                "id": producto[0],
                "nombre": producto[1],
                "descripcion": producto[2],
                "precio": float(producto[3]),
                "stock": producto[4]
            })

        return jsonify(listaProductos), 200

    except Exception as e:
        return jsonify({
            "mensaje-api": f"Error al consultar productos: {e}"
        }), 500
    
@app.route('/api/productos', methods=['POST'])
@jwt_required()
def agregarProducto():

    id_usuario = get_jwt_identity()

    try:
        cursor = mariadb.connection.cursor()

        cursor.execute(
            "SELECT user_tipo FROM usuario WHERE id_user = %s",
            (id_usuario,)
        )

        usuario = cursor.fetchone()

        if usuario is None or usuario[0] != 'admin':
            cursor.close()
            return jsonify({
                "mensaje-api": "No tienes permisos para agregar productos"
            }), 403

        datos = request.get_json(silent=True) or {}

        nombre = datos.get('nombre', '').strip()
        descripcion = datos.get('descripcion', '').strip()
        precio = datos.get('precio')
        stock = datos.get('stock')

        if not nombre or precio is None or stock is None:
            cursor.close()
            return jsonify({
                "mensaje-api": "Nombre, precio y stock son obligatorios"
            }), 400

        try:
            precio = float(precio)
            stock = int(stock)

            if precio < 0 or stock < 0:
                raise ValueError()

        except (ValueError, TypeError):
            cursor.close()
            return jsonify({
                "mensaje-api": "El precio y el stock deben ser valores válidos y no negativos"
            }), 400

        sqlInsertar = """
        INSERT INTO producto
        (nombre_producto, descripcion, precio, stock)
        VALUES (%s, %s, %s, %s)
        """

        cursor.execute(sqlInsertar, (nombre, descripcion, precio, stock))

        mariadb.connection.commit()
        cursor.close()

        return jsonify({
            "mensaje-api": "Producto agregado correctamente"
        }), 201

    except Exception as e:
        mariadb.connection.rollback()
        return jsonify({
            "mensaje-api": f"Error al agregar producto: {e}"
        }), 500

@app.route('/api/productos/<int:id_producto>', methods=['PUT'])
@jwt_required()
def editarProducto(id_producto):

    id_usuario = get_jwt_identity()

    try:
        cursor = mariadb.connection.cursor()

        cursor.execute(
            "SELECT user_tipo FROM usuario WHERE id_user = %s",
            (id_usuario,)
        )

        usuario = cursor.fetchone()

        if usuario is None or usuario[0] != 'admin':
            cursor.close()
            return jsonify({
                "mensaje-api": "No tienes permisos para editar productos"
            }), 403

        datos = request.get_json(silent=True) or {}

        nombre = datos.get('nombre', '')
        descripcion = datos.get('descripcion', '')
        precio = datos.get('precio')
        stock = datos.get('stock')

        if not isinstance(nombre, str) or not nombre.strip():
            cursor.close()
            return jsonify({
                "mensaje-api": "El nombre del producto es obligatorio"
            }), 400

        if descripcion is None:
            descripcion = ''

        if not isinstance(descripcion, str):
            cursor.close()
            return jsonify({
                "mensaje-api": "La descripción no es válida"
            }), 400

        if precio is None or stock is None:
            cursor.close()
            return jsonify({
                "mensaje-api": "El precio y el stock son obligatorios"
            }), 400

        try:
            nombre = nombre.strip()
            precio = float(precio)
            stock = int(stock)

            if precio < 0 or stock < 0:
                raise ValueError()

        except (ValueError, TypeError):
            cursor.close()
            return jsonify({
                "mensaje-api": "El precio y el stock deben ser valores válidos y no negativos"
            }), 400

        cursor.execute(
            "SELECT id_producto FROM producto WHERE id_producto = %s",
            (id_producto,)
        )

        producto = cursor.fetchone()

        if producto is None:
            cursor.close()
            return jsonify({
                "mensaje-api": "Producto no encontrado"
            }), 404

        sqlEditar = """
        UPDATE producto
        SET nombre_producto = %s,
            descripcion = %s,
            precio = %s,
            stock = %s
        WHERE id_producto = %s
        """

        cursor.execute(
            sqlEditar,
            (nombre, descripcion, precio, stock, id_producto)
        )

        mariadb.connection.commit()
        cursor.close()

        return jsonify({
            "mensaje-api": "Producto actualizado correctamente"
        }), 200

    except Exception as e:
        mariadb.connection.rollback()
        return jsonify({
            "mensaje-api": f"Error al editar producto: {e}"
        }), 500
@app.route('/api/productos/<int:id_producto>', methods=['DELETE'])
@jwt_required()
def eliminarProducto(id_producto):

    id_usuario = get_jwt_identity()

    try:
        cursor = mariadb.connection.cursor()

        cursor.execute(
            "SELECT user_tipo FROM usuario WHERE id_user = %s",
            (id_usuario,)
        )

        usuario = cursor.fetchone()

        if usuario is None or usuario[0] != 'admin':
            cursor.close()
            return jsonify({
                "mensaje-api": "No tienes permisos para eliminar productos"
            }), 403

        cursor.execute(
            "SELECT id_producto FROM producto WHERE id_producto = %s",
            (id_producto,)
        )

        producto = cursor.fetchone()

        if producto is None:
            cursor.close()
            return jsonify({
                "mensaje-api": "Producto no encontrado"
            }), 404

        cursor.execute(
            "DELETE FROM producto WHERE id_producto = %s",
            (id_producto,)
        )

        mariadb.connection.commit()
        cursor.close()

        return jsonify({
            "mensaje-api": "Producto eliminado correctamente"
        }), 200

    except Exception as e:
        mariadb.connection.rollback()
        return jsonify({
            "mensaje-api": f"Error al eliminar producto: {e}"
        }), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)