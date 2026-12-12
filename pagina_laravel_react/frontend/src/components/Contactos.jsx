export default function Contactos({ instituto }) {
    const { direccion, telefono, celular, correo, horario } = instituto.contacto;

    return (
        <section className="contactos">
            <h1>Datos de contacto</h1>
            <p>
                Si tienes dudas sobre nuestra oferta académica, matrículas o trámites,
                comunícate con nosotros por cualquiera de estos medios.
            </p>

            <dl className="datos">
                <div>
                    <dt>Dirección</dt>
                    <dd>{direccion}</dd>
                </div>
                <div>
                    <dt>Teléfono</dt>
                    <dd><a href={`tel:${telefono.replace(/[^+\d]/g, '')}`}>{telefono}</a></dd>
                </div>
                <div>
                    <dt>Celular / WhatsApp</dt>
                    <dd><a href={`tel:${celular.replace(/[^+\d]/g, '')}`}>{celular}</a></dd>
                </div>
                <div>
                    <dt>Correo electrónico</dt>
                    <dd><a href={`mailto:${correo}`}>{correo}</a></dd>
                </div>
                <div>
                    <dt>Horario de atención</dt>
                    <dd>{horario}</dd>
                </div>
            </dl>
        </section>
    );
}
