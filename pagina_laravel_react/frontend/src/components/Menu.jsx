import { useState } from 'react';

export default function Menu({ opciones, activa, instituto }) {
    const [abierto, setAbierto] = useState(false);

    return (
        <header className="cabecera">
            <div className="cabecera-interior">
                <a className="marca" href="#/inicio" onClick={() => setAbierto(false)}>
                    <img src={instituto.logo} alt={`Logo de ${instituto.nombre}`} />
                    <span>{instituto.siglas}</span>
                </a>

                <button
                    type="button"
                    className="boton-menu"
                    aria-expanded={abierto}
                    aria-controls="menu-principal"
                    onClick={() => setAbierto(!abierto)}
                >
                    {abierto ? 'Cerrar' : 'Menú'}
                </button>

                <nav id="menu-principal" className={abierto ? 'menu abierto' : 'menu'}
                     aria-label="Menú principal">
                    <ul>
                        {opciones.map((o) => (
                            <li key={o.clave}>
                                <a
                                    href={`#/${o.clave}`}
                                    className={activa === o.clave ? 'activa' : ''}
                                    aria-current={activa === o.clave ? 'page' : undefined}
                                    onClick={() => setAbierto(false)}
                                >
                                    {o.etiqueta}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
}
