export default function Inicio({ instituto }) {
    return (
        <section className="inicio">
            <div className="saludo">
                <img className="logo-grande" src={instituto.logo}
                     alt={`Logo de ${instituto.nombre}`} />
                <div>
                    <h1>¡Bienvenidos al {instituto.nombre}!</h1>
                    <p>
                        Esta pagina esta diseñada como modelo de un Instituto educativo, con un fin Educativo, 
                        para la asignatura de Programacion Web. Mi nombre es Fernando Blanco estudiane del 
                        Instituto Tecnologico Superior Rumiñahui
                    </p>
                </div>
            </div>

            <img className="banner" src={instituto.banner}
                 alt={`Instalaciones del ${instituto.nombre}`} />
        </section>
    );
}
