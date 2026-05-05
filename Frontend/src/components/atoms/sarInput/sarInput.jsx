import "./sarInput.css"

function SarInput({ sarId, sarType, sarPlaceholder, sarValor, sarOnChange }) {
    return (
        <input
            id={sarId}
            type={sarType}
            placeholder={sarPlaceholder}
            value={sarValor}
            onChange={sarOnChange}
            className="sar-input"
        />
    )
}
export default SarInput