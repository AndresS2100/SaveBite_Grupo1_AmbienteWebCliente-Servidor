export function colones(monto) {
    return "₡" + Number(monto).toFixed(2);
}

function Ofertas({ ofertas, onVer }) {
    if (ofertas.length === 0) {
        return <p>No hay ofertas disponibles en este momento.</p>;
    }

    return (
        <div className="productos">
            {ofertas.map((oferta) => (
                <article className="producto" key={oferta.id}>
                    <h3>{oferta.nombre}</h3>
                    <p>Comercio: {oferta.comercio}</p>
                    <p>Precio: {colones(oferta.precio_original)}</p>
                    <p className="precio">Precio SaveBite: {colones(oferta.precio_venta)}</p>
                    <p>Disponibles: {oferta.cantidad_disponible} Unidades</p>

                    <button type="button" onClick={() => onVer(oferta.id)}>
                        Ver producto
                    </button>
                </article>
            ))}
        </div>
    );
}

export default Ofertas;
