import { useEffect, useState } from 'react';
import Menu from './components/Menu';
import Inicio from './components/Inicio';
import Institucion from './components/Institucion';
import Oferta from './components/Oferta';
import Galeria from './components/Galeria';
import Contactos from './components/Contactos';
import IniciarSesion from './components/IniciarSesion';
import { instituto as institutoLocal } from './datos/instituto';
import { institucion as institucionLocal } from './datos/institucion';
import { carreras as carrerasLocal } from './datos/oferta';
import { fotos as fotosLocal } from './datos/galeria';
import {
    obtenerCarreras,
    obtenerGaleria,
    obtenerInstitucion,
    obtenerInstituto,
} from './api/institutoApi';

// Opciones del menú: la clave se usa en la URL (#/inicio, #/institucion, #/oferta, ...).
export const OPCIONES = [
    { clave: 'inicio', etiqueta: 'Inicio' },
    { clave: 'institucion', etiqueta: 'Institución' },
    { clave: 'oferta', etiqueta: 'Oferta' },
    { clave: 'galeria', etiqueta: 'Galería' },
    { clave: 'contactos', etiqueta: 'Contactos' },
    { clave: 'login', etiqueta: 'Iniciar Sesión' },
];

const PAGINAS = {
    inicio: Inicio,
    institucion: Institucion,
    oferta: Oferta,
    galeria: Galeria,
    contactos: Contactos,
    login: IniciarSesion,
};

const ESTADO_DATOS = {
    cargando: 'Conectando con el servidor...',
    servidor: 'Datos cargados desde el servidor (Laravel)',
    parcial: 'Algunos datos no se pudieron cargar: se muestran datos locales',
    local: 'Servidor no disponible: se muestran los datos locales',
};

// Comprobaciones de que la respuesta del servidor tiene la forma esperada.
const esLista = (d) => Array.isArray(d) && d.length > 0;
const esInstitucion = (d) =>
    d && typeof d.mision === 'string' && typeof d.vision === 'string' &&
    Array.isArray(d.historia) && Array.isArray(d.hitos);
const esInstituto = (d) => d && typeof d.nombre === 'string';

const leerOpcion = () => {
    const clave = window.location.hash.replace('#/', '');
    return PAGINAS[clave] ? clave : 'inicio';
};

export default function App() {
    const [opcion, setOpcion] = useState(leerOpcion);

    // Cada dato empieza con su respaldo local y se reemplaza si el servidor responde bien.
    const [instituto, setInstituto] = useState(institutoLocal);
    const [institucion, setInstitucion] = useState(institucionLocal);
    const [carreras, setCarreras] = useState(carrerasLocal);
    const [fotos, setFotos] = useState(fotosLocal);
    const [origen, setOrigen] = useState('cargando'); // cargando | servidor | parcial | local

    // Mantiene la sección visible sincronizada con la URL (botón atrás, recarga, enlaces).
    useEffect(() => {
        const alCambiarHash = () => setOpcion(leerOpcion());
        window.addEventListener('hashchange', alCambiarHash);
        return () => window.removeEventListener('hashchange', alCambiarHash);
    }, []);

    // Pide al backend todos los datos a la vez. Lo que falle conserva su respaldo local.
    useEffect(() => {
        let activo = true;

        Promise.allSettled([
            obtenerInstituto(),
            obtenerInstitucion(),
            obtenerCarreras(),
            obtenerGaleria(),
        ]).then(([ri, rn, rc, rf]) => {
            if (!activo) return;

            const bien = (r, valido) => r.status === 'fulfilled' && valido(r.value);
            const resultados = [
                bien(ri, esInstituto),
                bien(rn, esInstitucion),
                bien(rc, esLista),
                bien(rf, esLista),
            ];

            if (resultados[0]) {
                setInstituto({
                    ...institutoLocal,
                    ...ri.value,
                    contacto: { ...institutoLocal.contacto, ...ri.value.contacto },
                });
            }
            if (resultados[1]) setInstitucion(rn.value);
            if (resultados[2]) setCarreras(rc.value);
            if (resultados[3]) setFotos(rf.value);

            if (resultados.every(Boolean)) setOrigen('servidor');
            else if (resultados.some(Boolean)) setOrigen('parcial');
            else setOrigen('local');
        });

        return () => {
            activo = false;
        };
    }, []);

    const Pagina = PAGINAS[opcion];

    return (
        <div className="sitio">
            <Menu opciones={OPCIONES} activa={opcion} instituto={instituto} />

            <main className="principal">
                <Pagina
                    instituto={instituto}
                    institucion={institucion}
                    carreras={carreras}
                    fotos={fotos}
                />
            </main>

            <footer className="pie">
                <div>
                    &copy; {new Date().getFullYear()} {instituto.nombre}. Todos los derechos reservados.
                </div>
                <small className={`estado-datos ${origen}`}>{ESTADO_DATOS[origen]}</small>
            </footer>
        </div>
    );
}
