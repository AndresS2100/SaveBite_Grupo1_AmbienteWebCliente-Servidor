import { useEffect, useState } from "react";
import Ofertas from "./Ofertas.jsx";
import DetalleOferta from "./DetalleOferta.jsx";
import Contacto from "./Contacto.jsx";

function App() {
    const [ofertas, setOfertas] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [categoria, setCategoria] = useState("");
    const [seleccionada, setSeleccionada] = useState(null);
    const [error, setError] = useState("");

    function cargarOfertas() {
        const url = categoria ? `/api/ofertas?categoria=${categoria}` : "/api/ofertas";
        fetch(url)
            .then((r) => r.json())
            .then((datos) => {
                setOfertas(datos);
                setError("");
            })
            .catch(() => setError("No se pudieron cargar las ofertas. ¿Está encendido el servidor?"));
    }

    useEffect(() => {
        fetch("/api/categorias")
            .then((r) => r.json())
            .then(setCategorias)
            .catch(() => setCategorias([]));
    }, []);

    useEffect(cargarOfertas, [categoria]);

    return (
        <>
            <header>
                <h1>SaveBite</h1>
                <p>El mejor para ahorrar</p>
            </header>

            <nav>
                <ul>
                    <li><a href="#inicio">Inicio</a></li>
                    <li><a href="#ofertas">Ofertas</a></li>
                    <li><a href="#nosotros">Nosotros</a></li>
                    <li><a href="#contacto">Contacto</a></li>
                </ul>
            </nav>

            <main>
                <section id="inicio" className="bienvenida">
                    <h2>Bienvenido a SaveBite</h2>
                    <p>
                        Descubre las mejores ofertas y ahorra en tus compras diarias
                        mientras ayudas a reducir el desperdicio de alimentos.
                    </p>
                </section>

                <section id="ofertas">
                    <h2>Ofertas del día</h2>

                    <label htmlFor="categoria">Filtrar por categoría:</label>
                    <select
                        id="categoria"
                        value={categoria}
                        onChange={(e) => setCategoria(e.target.value)}
                    >
                        <option value="">Todas</option>
                        {categorias.map((c) => (
                            <option key={c.id} value={c.id}>{c.nombre}</option>
                        ))}
                    </select>

                    {error && <p className="aviso error">{error}</p>}

                    <Ofertas ofertas={ofertas} onVer={setSeleccionada} />

                    {seleccionada && (
                        <DetalleOferta
                            id={seleccionada}
                            onCerrar={() => setSeleccionada(null)}
                            onReservado={cargarOfertas}
                        />
                    )}
                </section>

                <section id="nosotros">
                    <h2>Sobre nosotros</h2>
                    <p>
                        SaveBite es una plataforma que conecta a muchos comercios con consumidores para
                        aprovechar los alimentos día con día y ofrecer los mejores precios del mercado.
                    </p>
                </section>

                <Contacto />
            </main>

            <footer>
                <p>SAVEBITE</p>
                <p>&copy; 2026 SaveBite. Todos los derechos reservados.</p>
                <p>Universidad Fidélitas</p>
                <p>Grupo 1</p>
            </footer>
        </>
    );
}

export default App;
