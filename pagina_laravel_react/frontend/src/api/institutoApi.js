// En desarrollo, Vite reenvía /api al backend Laravel (ver vite.config.js).
async function pedir(ruta) {
    const respuesta = await fetch(ruta, {
        headers: { Accept: 'application/json' },
    });

    if (!respuesta.ok) {
        throw new Error(`El servidor respondió con el código ${respuesta.status}`);
    }

    return respuesta.json();
}

// GET /api/instituto -> nombre, lema y datos de contacto
export const obtenerInstituto = () => pedir('/api/instituto');

// GET /api/institucion -> misión, visión, historia e hitos
export const obtenerInstitucion = () => pedir('/api/institucion');

// GET /api/carreras -> lista de carreras de la oferta académica
export const obtenerCarreras = () => pedir('/api/carreras');

// GET /api/galeria -> lista de imágenes de la galería
export const obtenerGaleria = () => pedir('/api/galeria');
