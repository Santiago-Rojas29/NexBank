import "./sarTarjetaResumen.css"

function SarTarjetaResumen({ sarTitulo, sarValor, sarIcono, sarColor }) {
    return (
        <div className="sar-tarjeta" style={{ borderTop: `4px solid ${sarColor || 'var(--sar-primary)'}` }}>
            <div className="sar-tarjeta-icono" style={{ color: sarColor || 'var(--sar-primary)' }}>
                {sarIcono}
            </div>
            <div className="sar-tarjeta-info">
                <p className="sar-tarjeta-titulo">{sarTitulo}</p>
                <p className="sar-tarjeta-valor">{sarValor}</p>
            </div>
        </div>
    )
}
export default SarTarjetaResumen
