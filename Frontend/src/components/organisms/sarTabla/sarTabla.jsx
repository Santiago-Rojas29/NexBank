import SarBadge from "../../atoms/sarBadge/sarBadge"
import "./sarTabla.css"

function SarTabla({ sarColumnas, sarDatos, sarOnEditar, sarOnEliminar, sarAccionExtra }) {
    if (!sarDatos || sarDatos.length === 0) return <p className="sar-tabla-vacia">No hay registros</p>
    return (
        <div className="sar-tabla-wrapper">
            <table className="sar-tabla">
                <thead>
                    <tr>
                        {sarColumnas.map(sarCol => <th key={sarCol.sarClave}>{sarCol.sarNombre}</th>)}
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {sarDatos.map((sarFila, sarIdx) => (
                        <tr key={sarIdx}>
                            {sarColumnas.map(sarCol => (
                                <td key={sarCol.sarClave}>
                                    {sarCol.sarEsBadge
                                        ? <SarBadge sarTexto={sarFila[sarCol.sarClave]} />
                                        : (sarFila[sarCol.sarClave] ?? '-')}
                                </td>
                            ))}
                            <td className="sar-tabla-acciones">
                                {sarAccionExtra && (
                                    <button className="sar-btn-accion sar-btn-extra" onClick={() => sarAccionExtra.sarOnClick(sarFila)}>
                                        {sarAccionExtra.sarTexto}
                                    </button>
                                )}
                                {sarOnEditar && (
                                    <button className="sar-btn-accion sar-btn-editar" onClick={() => sarOnEditar(sarFila)}>✏️</button>
                                )}
                                {sarOnEliminar && (
                                    <button className="sar-btn-accion sar-btn-eliminar" onClick={() => sarOnEliminar(sarFila)}>🗑️</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default SarTabla
