import "./sarFilaBusqueda.css"

function SarFilaBusqueda({ sarValor, sarOnChange, sarPlaceholder }) {
    return (
        <div className="sar-busqueda">
            <span className="sar-busqueda-icono">🔍</span>
            <input
                type="text"
                className="sar-busqueda-input"
                placeholder={sarPlaceholder || "Buscar..."}
                value={sarValor}
                onChange={sarOnChange}
            />
        </div>
    )
}
export default SarFilaBusqueda
