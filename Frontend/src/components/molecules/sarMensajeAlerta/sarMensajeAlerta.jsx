import "./sarMensajeAlerta.css"

function SarMensajeAlerta({ sarMensaje, sarTipo }) {
    if (!sarMensaje) return null

    return (
        <div className={`sar-alerta sar-alerta--${sarTipo}`}>
            {sarMensaje}
        </div>
    )
}
export default SarMensajeAlerta