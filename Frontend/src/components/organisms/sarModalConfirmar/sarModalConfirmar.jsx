import "./sarModalConfirmar.css"

function SarModalConfirmar({ sarMensaje, sarOnConfirmar, sarOnCancelar }) {
    return (
        <div className="sar-modal-overlay">
            <div className="sar-modal">
                <p className="sar-modal-mensaje">{sarMensaje}</p>
                <div className="sar-modal-botones">
                    <button className="sar-modal-btn sar-modal-btn--cancelar" onClick={sarOnCancelar}>Cancelar</button>
                    <button className="sar-modal-btn sar-modal-btn--confirmar" onClick={sarOnConfirmar}>Confirmar</button>
                </div>
            </div>
        </div>
    )
}
export default SarModalConfirmar
