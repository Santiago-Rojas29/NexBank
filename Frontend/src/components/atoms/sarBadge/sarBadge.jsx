import "./sarBadge.css"

function SarBadge({ sarTexto }) {
    if (!sarTexto) return null
    return <span className={`sar-badge sar-badge--${sarTexto.toLowerCase().replace(' ', '-')}`}>{sarTexto}</span>
}
export default SarBadge
