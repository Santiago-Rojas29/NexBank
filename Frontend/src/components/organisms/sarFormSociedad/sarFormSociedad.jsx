import { useState } from "react"
import SarCampoFormulario from "../../molecules/sarCampoFormulario/sarCampoFormulario"
import SarButton from "../../atoms/sarButton/sarButton"
import SarMensajeAlerta from "../../molecules/sarMensajeAlerta/sarMensajeAlerta"
import { sarCrearSociedad, sarActualizarSociedad } from "../../../services/sarSociedadesService"
import "./sarFormSociedad.css"

function SarFormSociedad({ sarDatosIniciales, sarOnGuardar, sarOnCancelar }) {
    const sarEsEditar = !!sarDatosIniciales
    const [sarForm, setSarForm] = useState({ sociedad: sarDatosIniciales?.sociedad || '', caja: sarDatosIniciales?.caja || '' })
    const [sarError, setSarError] = useState("")
    const [sarCargando, setSarCargando] = useState(false)

    const sarCambiar = (sarClave) => (e) => setSarForm(prev => ({ ...prev, [sarClave]: e.target.value }))

    const sarGuardar = async () => {
        if (!sarForm.sociedad) return setSarError("El nombre es obligatorio")
        try {
            setSarCargando(true)
            if (sarEsEditar) await sarActualizarSociedad(sarDatosIniciales.id_sociedad, sarForm)
            else await sarCrearSociedad(sarForm)
            sarOnGuardar()
        } catch { setSarError("Error al guardar") }
        finally { setSarCargando(false) }
    }

    return (
        <div className="sar-form-panel">
            <h3 className="sar-form-panel-titulo">{sarEsEditar ? 'Editar Sociedad' : 'Nueva Sociedad'}</h3>
            <div className="sar-form-grid">
                <SarCampoFormulario sarId="sociedad" sarLabel="Nombre sociedad" sarType="text"   sarValor={sarForm.sociedad} sarOnChange={sarCambiar('sociedad')} />
                <SarCampoFormulario sarId="caja"     sarLabel="Caja inicial ($)" sarType="number" sarValor={sarForm.caja}     sarOnChange={sarCambiar('caja')} />
            </div>
            <SarMensajeAlerta sarMensaje={sarError} sarTipo="error" />
            <div className="sar-form-acciones">
                <button className="sar-btn-secundario" onClick={sarOnCancelar}>Cancelar</button>
                <SarButton sarTexto={sarCargando ? "Guardando..." : "Guardar"} sarOnClick={sarGuardar} sarDeshabilitado={sarCargando} />
            </div>
        </div>
    )
}
export default SarFormSociedad
