import { useEffect, useState } from "react";
import { colones } from "./Ofertas.jsx";

function DetalleOferta({ id, onCerrar, onReservado }) {
    const [oferta, setOferta] = useState(null);
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [cantidad, setCantidad] = useState(1);
    const [resultado, setResultado] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        setResultado(null);
        setError("");
        fetch(`/api/ofertas/${id}`)
            .then((r) => r.json())
            .then(setOferta);
    }, [id]);

    function reservar(e) {
        e.preventDefault();
        setError("");
        fetch("/api/pedidos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre, correo, publicacion_id: id, cantidad }),
        })
            .then(async (r) => {
                const datos = await r.json();
                if (!r.ok) throw new Error(datos.mensaje);
                setResultado(datos);
                setOferta({ ...oferta, cantidad_disponible: oferta.cantidad_disponible - cantidad });
                onReservado();
            })
            .catch((err) => setError(err.message));
    }

    if (!oferta) return null;

    return (
        <div className="detalle">
            <h3>{oferta.nombre}</h3>
            <p>{oferta.descripcion}</p>
            <p>Comercio: {oferta.comercio} ({oferta.direccion})</p>
            <p>Horario de retiro: {oferta.horario}</p>
            <p>Categoría: {oferta.categoria}</p>
            <p className="precio">Precio SaveBite: {colones(oferta.precio_venta)}</p>
            <p>Disponibles: {oferta.cantidad_disponible} Unidades</p>

            {resultado ? (
                <p className="aviso exito">
                    ¡Reserva lista! Tu código de retiro es <strong>{resultado.codigo_retiro}</strong>.
                    Total a pagar en el comercio: {colones(resultado.total)}.
                </p>
            ) : (
                <form onSubmit={reservar}>
                    <label htmlFor="res-nombre">Nombre:</label>
                    <input id="res-nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required />

                    <label htmlFor="res-correo">Correo:</label>
                    <input id="res-correo" type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} required />

                    <label htmlFor="res-cantidad">Cantidad:</label>
                    <input
                        id="res-cantidad"
                        type="number"
                        min="1"
                        max={oferta.cantidad_disponible}
                        value={cantidad}
                        onChange={(e) => setCantidad(Number(e.target.value))}
                        required
                    />

                    {error && <p className="aviso error">{error}</p>}

                    <button type="submit">Reservar</button>
                </form>
            )}

            <button type="button" className="secundario" onClick={onCerrar}>Cerrar</button>
        </div>
    );
}

export default DetalleOferta;
