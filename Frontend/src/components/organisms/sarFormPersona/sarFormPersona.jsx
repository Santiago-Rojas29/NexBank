import { useState } from "react"
import SarCampoFormulario from "../../molecules/sarCampoFormulario/sarCampoFormulario"
import SarButton from "../../atoms/sarButton/sarButton"
import SarMensajeAlerta from "../../molecules/sarMensajeAlerta/sarMensajeAlerta"
import { sarCrearPersona, sarActualizarPersona } from "../../../services/sarPersonasService"
import { SAR_ESTADOS_PERSONA } from "../../../constants/sarConstantes"
import "./sarFormPersona.css"

function SarFormPersona({ sarDatosIniciales, sarOnGuardar, sarOnCancelar }) {
    const sarEsEditar = !!sarDatosIniciales
    const [sarForm, setSarForm] = useState({
        identificacion: sarDatosIniciales?.identificacion || '',
        nombres:        sarDatosIniciales?.nombres || '',
        direccion:      sarDatosIniciales?.direccion || '',
        telefono:       sarDatosIniciales?.telefono || '',
        clasificacion:  sarDatosIniciales?.clasificacion || 1,
        rol:            sarDatosIniciales?.rol || 'cliente',
        observacion:    sarDatosIniciales?.observacion || '',
        password:       '',
        estado:         sarDatosIniciales?.estado || 'activo',
    })
    const [sarError, setSarError] = useState("")
    const [sarCargando, setSarCargando] = useState(false)

    const sarCambiar = (sarClave) => (e) => setSarForm(prev => ({ ...prev, [sarClave]: e.target.value }))

    const sarGuardar = async () => {
        if (!sarForm.identificacion || !sarForm.nombres) return setSarError("Identificación y nombres son obligatorios")
        if (!sarEsEditar && !sarForm.password) return setSarError("La contraseña es obligatoria")
        try {
            setSarCargando(true)
            if (sarEsEditar) await sarActualizarPersona(sarDatosIniciales.id_persona, sarForm)
            else await sarCrearPersona(sarForm)
            sarOnGuardar()
        } catch { setSarError("Error al guardar la persona") }
        finally { setSarCargando(false) }
    }

    return (
        <div className="sar-form-panel">
            <h3 className="sar-form-panel-titulo">{sarEsEditar ? 'Editar Persona' : 'Nueva Persona'}</h3>
            <div className="sar-form-grid">
                <SarCampoFormulario sarId="identificacion" sarLabel="Identificación" sarType="text" sarValor={sarForm.identificacion} sarOnChange={sarCambiar('identificacion')} />
                <SarCampoFormulario sarId="nombres" sarLabel="Nombres completos" sarType="text" sarValor={sarForm.nombres} sarOnChange={sarCambiar('nombres')} />
                <SarCampoFormulario sarId="direccion" sarLabel="Dirección" sarType="text" sarValor={sarForm.direccion} sarOnChange={sarCambiar('direccion')} />
                <SarCampoFormulario sarId="telefono" sarLabel="Teléfono" sarType="text" sarValor={sarForm.telefono} sarOnChange={sarCambiar('telefono')} />
                <div className="sar-campo">
                    <label className="sar-label">Rol</label>
                    <select className="sar-input" value={sarForm.rol} onChange={sarCambiar('rol')}>
                        <option value="admin">Admin</option>
                        <option value="cliente">Cliente</option>
                        <option value="cobrador">Cobrador</option>
                    </select>
                </div>
                <div className="sar-campo">
                    <label className="sar-label">Estado</label>
                    <select className="sar-input" value={sarForm.estado} onChange={sarCambiar('estado')}>
                        {SAR_ESTADOS_PERSONA.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
                <SarCampoFormulario
                    sarId="password"
                    sarLabel={sarEsEditar ? "Nueva contraseña (dejar vacío para no cambiar)" : "Contraseña"}
                    sarType="password"
                    sarValor={sarForm.password}
                    sarOnChange={sarCambiar('password')}
                />
                <SarCampoFormulario sarId="observacion" sarLabel="Observación" sarType="text" sarValor={sarForm.observacion} sarOnChange={sarCambiar('observacion')} />
            </div>
            <SarMensajeAlerta sarMensaje={sarError} sarTipo="error" />
            <div className="sar-form-acciones">
                <button className="sar-btn-secundario" onClick={sarOnCancelar}>Cancelar</button>
                <SarButton sarTexto={sarCargando ? "Guardando..." : "Guardar"} sarOnClick={sarGuardar} sarDeshabilitado={sarCargando} />
            </div>
        </div>
    )
}
export default SarFormPersona
