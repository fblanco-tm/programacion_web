import { useEffect, useState } from 'react';

export default function Galeria({ fotos }) {
    // Índice de la foto ampliada (null = ninguna).
    const [abierta, setAbierta] = useState(null);

    const cerrar = () => setAbierta(null);
    const anterior = () => setAbierta((i) => (i - 1 + fotos.length) % fotos.length);
    const siguiente = () => setAbierta((i) => (i + 1) % fotos.length);

    // Teclado: Esc cierra, flechas navegan. Solo se escucha mientras hay una foto abierta.
    useEffect(() => {
        if (abierta === null) return undefined;

        const alPulsar = (e) => {
            if (e.key === 'Escape') cerrar();
            if (e.key === 'ArrowLeft') anterior();
            if (e.key === 'ArrowRight') siguiente();
        };

        window.addEventListener('keydown', alPulsar);
        return () => window.removeEventListener('keydown', alPulsar);
    }, [abierta, fotos]);

    // Si la lista cambia (llegan los datos del servidor) y el índice ya no existe, no hay foto.
    const actual = abierta !== null ? fotos[abierta] : null;

    return (
        <section className="galeria">
            <h1>Galería</h1>
            <p className="intro">Un recorrido visual por nuestras instalaciones y actividades.</p>

            <div className="rejilla-fotos">
                {fotos.map((f, i) => (
                    <button
                        key={f.id}
                        type="button"
                        className="foto"
                        onClick={() => setAbierta(i)}
                        aria-label={`Ampliar imagen: ${f.titulo}`}
                    >
                        <img src={f.imagen} alt={f.titulo} loading="lazy" />
                        <span>{f.titulo}</span>
                    </button>
                ))}
            </div>

            {actual && (
                <div className="visor" role="dialog" aria-modal="true" aria-label={actual.titulo}
                     onClick={cerrar}>
                    <figure onClick={(e) => e.stopPropagation()}>
                        <img src={actual.imagen} alt={actual.titulo} />
                        <figcaption>
                            {actual.titulo} ({abierta + 1} de {fotos.length})
                        </figcaption>
                    </figure>

                    <button type="button" className="visor-cerrar" onClick={cerrar}
                            aria-label="Cerrar">&times;</button>
                    <button type="button" className="visor-flecha izq"
                            onClick={(e) => { e.stopPropagation(); anterior(); }}
                            aria-label="Imagen anterior">&#8249;</button>
                    <button type="button" className="visor-flecha der"
                            onClick={(e) => { e.stopPropagation(); siguiente(); }}
                            aria-label="Imagen siguiente">&#8250;</button>
                </div>
            )}
        </section>
    );
}
