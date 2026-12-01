import { useState } from "react";

function Contacto() {
    const [enviado, setEnviado] = useState(false);

    function enviar(e) {
        e.preventDefault();
        setEnviado(true);
    }

    return (
        <section id="contacto">
            <h2>Contacto</h2>
            <p>¿Tienes dudas o quieres registrar tu comercio? Escríbenos.</p>

            {enviado ? (
                <p className="aviso exito">¡Gracias! Te responderemos pronto.</p>
            ) : (
                <form onSubmit={enviar}>
                    <label htmlFor="nombre">Nombre:</label>
                    <input type="text" id="nombre" name="nombre" required />

                    <label htmlFor="correo">Correo:</label>
                    <input type="email" id="correo" name="correo" required />

                    <label htmlFor="mensaje">Mensaje:</label>
                    <textarea id="mensaje" name="mensaje" rows="4" required></textarea>

                    <button type="submit">Enviar</button>
                </form>
            )}
        </section>
    );
}

export default Contacto;
