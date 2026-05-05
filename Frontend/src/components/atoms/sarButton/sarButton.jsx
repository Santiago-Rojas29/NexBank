import "./sarButton.css"

function SarButton({ sarTexto, sarOnClick, sarType, sarDeshabilitado }) {
    return (
        <button
            type={sarType || "button"}
            onClick={sarOnClick}
            disabled={sarDeshabilitado}
            className={`sar-button ${sarDeshabilitado ? "sar-button--deshabilitado" : ""}`}
        >
            {sarTexto}
        </button>
    )
}
export default SarButton