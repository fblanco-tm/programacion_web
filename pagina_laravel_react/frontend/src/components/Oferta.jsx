export default function Oferta({ carreras }) {
    return (
        <section className="oferta">
            <h1>Oferta académica</h1>
            <p className="intro">
                Conoce las carreras que ofrecemos. Todas combinan teoría y práctica para que
                salgas preparado al mundo laboral.
            </p>

            <div className="rejilla-carreras">
                {carreras.map((c) => (
                    <article key={c.id} className="tarjeta-carrera">
                        <img src={c.imagen} alt={`Ilustración de la carrera ${c.nombre}`} loading="lazy" />
                        <div className="cuerpo">
                            <h2>{c.nombre}</h2>
                            <p>{c.descripcion}</p>
                            <ul className="datos-carrera">
                                <li><strong>Duración:</strong> {c.duracion}</li>
                                <li><strong>Modalidad:</strong> {c.modalidad}</li>
                            </ul>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
