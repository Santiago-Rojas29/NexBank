import { useState, useEffect } from "react"
import SarCampoFormulario from "../../molecules/sarCampoFormulario/sarCampoFormulario"
import SarButton from "../../atoms/sarButton/sarButton"
import SarMensajeAlerta from "../../molecules/sarMensajeAlerta/sarMensajeAlerta"
import { sarCrearPrestamoCompleto } from "../../../services/sarPrestamosService"
import { sarObtenerPersonas } from "../../../services/sarPersonasService"
import { sarObtenerSociedades } from "../../../services/sarSociedadesService"
import { sarCalcularValorFuturo, sarCalcularValorCuota } from "../../../utils/sarCalcularCuotas"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
import "./sarFormPrestamo.css"

const sarGenerarFicha = () => {
    const hoy = new Date()
    const fecha = `${hoy.getFullYear()}${String(hoy.getMonth() + 1).padStart(2, '0')}${String(hoy.getDate()).padStart(2, '0')}`
    const aleatorio = Math.floor(1000 + Math.random() * 9000)
    return `PRE-${fecha}-${aleatorio}`
}

function SarFormPrestamo({ sarOnGuardar, sarOnCancelar }) {
    const [sarForm, setSarForm] = useState({ ficha: sarGenerarFicha(), fecha_prestamo: new Date().toISOString().split('T')[0], interes: '', tiempo: '', valor_prestamo: '', tipo: 'personal', persona: '', fiador: '', sociedad: '' })
    const [sarPersonas,   setSarPersonas]   = useState([])
    const [sarSociedades, setSarSociedades] = useState([])
    const [sarError,    setSarError]    = useState("")
    const [sarCargando, setSarCargando] = useState(false)

    useEffect(() => {
        sarObtenerPersonas().then(setSarPersonas).catch(() => {})
        sarObtenerSociedades().then(setSarSociedades).catch(() => {})
    }, [])

    const sarCambiar = (sarClave) => (e) => setSarForm(prev => ({ ...prev, [sarClave]: e.target.value }))

    const sarValorFuturo = (sarForm.valor_prestamo && sarForm.interes && sarForm.tiempo)
        ? sarCalcularValorFuturo(sarForm.valor_prestamo, sarForm.interes, sarForm.tiempo)
        : null

    const sarGuardar = async () => {
        if (!sarForm.ficha || !sarForm.valor_prestamo || !sarForm.interes || !sarForm.tiempo || !sarForm.persona || !sarForm.sociedad)
            return setSarError("Completa todos los campos obligatorios")
        try {
            setSarCargando(true)
            await sarCrearPrestamoCompleto(sarForm)
            sarOnGuardar()
        } catch { setSarError("Error al crear el préstamo") }
        finally { setSarCargando(false) }
    }

    return (
        <div className="sar-form-panel">
            <h3 className="sar-form-panel-titulo">Nuevo Préstamo</h3>
            <div className="sar-form-grid">
                <SarCampoFormulario sarId="ficha"          sarLabel="Ficha"          sarType="text"   sarValor={sarForm.ficha}          sarOnChange={sarCambiar('ficha')} />
                <SarCampoFormulario sarId="fecha_prestamo" sarLabel="Fecha"          sarType="date"   sarValor={sarForm.fecha_prestamo} sarOnChange={sarCambiar('fecha_prestamo')} />
                <SarCampoFormulario sarId="valor_prestamo" sarLabel="Monto ($)"      sarType="number" sarValor={sarForm.valor_prestamo} sarOnChange={sarCambiar('valor_prestamo')} />
                <SarCampoFormulario sarId="interes"        sarLabel="Interés (%)"    sarType="number" sarValor={sarForm.interes}        sarOnChange={sarCambiar('interes')} />
                <SarCampoFormulario sarId="tiempo"         sarLabel="Plazo (meses)"  sarType="number" sarValor={sarForm.tiempo}         sarOnChange={sarCambiar('tiempo')} />
                <div className="sar-campo">
                    <label className="sar-label">Cliente *</label>
                    <select className="sar-input" value={sarForm.persona} onChange={sarCambiar('persona')}>
                        <option value="">Seleccionar cliente</option>
                        {sarPersonas.filter(p => p.rol === 'cliente').map(p => <option key={p.id_persona} value={p.id_persona}>{p.nombres}</option>)}
                    </select>
                </div>
                <div className="sar-campo">
                    <label className="sar-label">Fiador (opcional)</label>
                    <select className="sar-input" value={sarForm.fiador} onChange={sarCambiar('fiador')}>
                        <option value="">Sin fiador</option>
                        {sarPersonas.map(p => <option key={p.id_persona} value={p.id_persona}>{p.nombres}</option>)}
                    </select>
                </div>
                <div className="sar-campo">
                    <label className="sar-label">Sociedad *</label>
                    <select className="sar-input" value={sarForm.sociedad} onChange={sarCambiar('sociedad')}>
                        <option value="">Seleccionar sociedad</option>
                        {sarSociedades.map(s => <option key={s.id_sociedad} value={s.id_sociedad}>{s.sociedad}</option>)}
                    </select>
                </div>
            </div>
            {sarValorFuturo && (
                <div className="sar-prestamo-resumen">
                    <span>Valor total a pagar: <strong>{sarFormatoMoneda(sarValorFuturo)}</strong></span>
                    <span>Cuota mensual: <strong>{sarFormatoMoneda(sarCalcularValorCuota(sarForm.valor_prestamo, sarForm.interes, sarForm.tiempo))}</strong></span>
                </div>
            )}
            <SarMensajeAlerta sarMensaje={sarError} sarTipo="error" />
            <div className="sar-form-acciones">
                <button className="sar-btn-secundario" onClick={sarOnCancelar}>Cancelar</button>
                <SarButton sarTexto={sarCargando ? "Creando..." : "Crear Préstamo"} sarOnClick={sarGuardar} sarDeshabilitado={sarCargando} />
            </div>
        </div>
    )
}
export default SarFormPrestamo
