function Login(){
    /*Contenido de login */
    return(
        <div className="login container card shadow">
        <p>Soy el archivo Login</p>
        <form className="container" action="/>login" method="POST">
        
        <div className="form-group">
            <label for="1User">Usuario:</label>
            <input className="form-control" type="text" name="1User" placeholder="ingrese su usuario"/>
        </div>
        <div className="form-group">
            <label for="1Pass">Contraseña:</label>
            <input className="form-control" type="text" name="1Pass" placeholder="ingrese su contraseña"/></div>
        <input className="btn btn-primary" type="sumbit" value={"Iniciar sesion"}/>
        </form>
        </div>
    )
}

export default Login;