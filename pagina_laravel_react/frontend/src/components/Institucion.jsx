export default function Institucion({ instituto, institucion }) {
    const { mision, vision, historia, hitos } = institucion;

    return (
        <section className="institucion">
            <h1>Nuestra institución</h1>
            <p className="intro">
                Conoce quiénes somos, hacia dónde vamos y cómo se construyó el {instituto.nombre}.
            </p>

            <div className="bloques-mv">
                <article className="bloque mision">
                    <h2>Misión</h2>
                    <p>{mision}</p>
                </article>

                <article className="bloque vision">
                    <h2>Visión</h2>
                    <p>{vision}</p>
                </article>
            </div>

            <article className="bloque historia">
                <h2>Historia</h2>
                {historia.map((parrafo, i) => (
                    <p key={i}>{parrafo}</p>
                ))}

                <ol className="linea-tiempo">
                    {hitos.map((h) => (
                        <li key={h.anio}>
                            <strong>{h.anio}</strong>
                            <span>{h.texto}</span>
                        </li>
                    ))}
                </ol>
            </article>
        </section>
    );
}
