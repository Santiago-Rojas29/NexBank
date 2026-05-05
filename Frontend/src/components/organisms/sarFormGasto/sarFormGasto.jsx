import { useState, useEffect } from "react"
import SarCampoFormulario from "../../molecules/sarCampoFormulario/sarCampoFormulario"
import SarButton from "../../atoms/sarButton/sarButton"
import SarMensajeAlerta from "../../molecules/sarMensajeAlerta/sarMensajeAlerta"
import { sarCrearGasto, sarActualizarGasto } from "../../../services/sarGastosService"
import { sarCrearMovimiento } from "../../../services/sarMovimientosService"
import { sarObtenerSociedades } from "../../../services/sarSociedadesService"
import "./sarFormGasto.css"

function SarFormGasto({ sarDatosIniciales, sarOnGuardar, sarOnCancelar }) {
    const sarEsEditar = !!sarDatosIniciales
    const [sarForm, setSarForm] = useState({
        fecha:    sarDatosIniciales?.fecha    || new Date().toISOString().split('T')[0],
        detalle:  sarDatosIniciales?.detalle  || '',
        valor:    sarDatosIniciales?.valor    || '',
        estado:   sarDatosIniciales?.estado   || 'activo',
        sociedad: '',
    })
    const [sarSociedades, setSarSociedades] = useState([])
    const [sarError, setSarError] = useState("")
    const [sarCargando, setSarCargando] = useState(false)

    useEffect(() => { sarObtenerSociedades().then(setSarSociedades).catch(() => {}) }, [])

    const sarCambiar = (sarClave) => (e) => setSarForm(prev => ({ ...prev, [sarClave]: e.target.value }))

    const sarGuardar = async () => {
        if (!sarForm.detalle || !sarForm.valor) return setSarError("Detalle y valor son obligatorios")
        try {
            setSarCargando(true)
            if (sarEsEditar) {
                await sarActualizarGasto(sarDatosIniciales.id_gasto, sarForm)
            } else {
                const sarMovResp = await sarCrearMovimiento({ fecha: sarForm.fecha, sociedad: sarForm.sociedad, valor: sarForm.valor, caja: sarForm.valor, tipo: 'egreso', estado: 'confirmado' })
                await sarCrearGasto({ ...sarForm, movimiento: sarMovResp[0].insertId })
            }
            sarOnGuardar()
        } catch { setSarError("Error al guardar el gasto") }
        finally { setSarCargando(false) }
    }

    return (
        <div className="sar-form-panel">
            <h3 className="sar-form-panel-titulo">{sarEsEditar ? 'Editar Gasto' : 'Nuevo Gasto'}</h3>
            <div className="sar-form-grid">
                <SarCampoFormulario sarId="fecha"   sarLabel="Fecha"      sarType="date"   sarValor={sarForm.fecha}   sarOnChange={sarCambiar('fecha')} />
                <SarCampoFormulario sarId="detalle" sarLabel="Detalle"    sarType="text"   sarValor={sarForm.detalle} sarOnChange={sarCambiar('detalle')} />
                <SarCampoFormulario sarId="valor"   sarLabel="Valor ($)"  sarType="number" sarValor={sarForm.valor}   sarOnChange={sarCambiar('valor')} />
                {!sarEsEditar && (
                    <div className="sar-campo">
                        <label className="sar-label">Sociedad</label>
                        <select className="sar-input" value={sarForm.sociedad} onChange={sarCambiar('sociedad')}>
                            <option value="">Seleccionar sociedad</option>
                            {sarSociedades.map(s => <option key={s.id_sociedad} value={s.id_sociedad}>{s.sociedad}</option>)}
                        </select>
                    </div>
                )}
                <div className="sar-campo">
                    <label className="sar-label">Estado</label>
                    <select className="sar-input" value={sarForm.estado} onChange={sarCambiar('estado')}>
                        <option value="activo">Activo</option>
                        <option value="anulado">Anulado</option>
                    </select>
                </div>
            </div>
            <SarMensajeAlerta sarMensaje={sarError} sarTipo="error" />
            <div className="sar-form-acciones">
                <button className="sar-btn-secundario" onClick={sarOnCancelar}>Cancelar</button>
                <SarButton sarTexto={sarCargando ? "Guardando..." : "Guardar"} sarOnClick={sarGuardar} sarDeshabilitado={sarCargando} />
            </div>
        </div>
    )
}
export default SarFormGasto
