import { useState } from 'react';

const VACIO = { correo: '', clave: '' };
const FORMATO_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validación solo en el navegador: no hay conexión a ninguna base de datos.
function validar({ correo, clave }) {
    const errores = {};
    if (!correo.trim()) errores.correo = 'Ingresa tu correo electrónico.';
    else if (!FORMATO_CORREO.test(correo.trim())) errores.correo = 'El correo no tiene un formato válido.';

    if (!clave) errores.clave = 'Ingresa tu contraseña.';
    else if (clave.length < 6) errores.clave = 'La contraseña debe tener al menos 6 caracteres.';

    return errores;
}

export default function IniciarSesion() {
    const [valores, setValores] = useState(VACIO);
    const [errores, setErrores] = useState({});
    const [verClave, setVerClave] = useState(false);
    const [mensaje, setMensaje] = useState('');

    const cambiar = (e) => {
        setMensaje('');
        setValores((previo) => ({ ...previo, [e.target.name]: e.target.value }));
    };

    const enviar = (e) => {
        e.preventDefault();
        const encontrados = validar(valores);
        setErrores(encontrados);

        if (Object.keys(encontrados).length === 0) {
            setMensaje('Datos validados correctamente. Esta versión no está conectada a una base de datos.');
            setValores(VACIO);
        } else {
            setMensaje('');
        }
    };

    return (
        <section className="login">
            <h1>Iniciar sesión</h1>
            <p>Ingresa con tu correo institucional y tu contraseña.</p>

            <form className="formulario" onSubmit={enviar} noValidate>
                <label htmlFor="correo">Correo electrónico</label>
                <input id="correo" name="correo" type="email" autoComplete="email"
                       value={valores.correo} onChange={cambiar}
                       aria-invalid={Boolean(errores.correo)}
                       placeholder="usuario@instituto.edu.ec" />
                {errores.correo && <small className="error">{errores.correo}</small>}

                <label htmlFor="clave">Contraseña</label>
                <div className="campo-clave">
                    <input id="clave" name="clave" type={verClave ? 'text' : 'password'}
                           autoComplete="current-password"
                           value={valores.clave} onChange={cambiar}
                           aria-invalid={Boolean(errores.clave)} />
                    <button type="button" className="secundario"
                            onClick={() => setVerClave(!verClave)}>
                        {verClave ? 'Ocultar' : 'Mostrar'}
                    </button>
                </div>
                {errores.clave && <small className="error">{errores.clave}</small>}

                <button type="submit">Iniciar sesión</button>

                {mensaje && <p className="exito" role="status">{mensaje}</p>}
            </form>
        </section>
    );
}
