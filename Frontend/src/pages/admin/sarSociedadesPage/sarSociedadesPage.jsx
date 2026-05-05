import { useState } from "react"
import SarTabla from "../../../components/organisms/sarTabla/sarTabla"
import SarFormSociedad from "../../../components/organisms/sarFormSociedad/sarFormSociedad"
import SarModalConfirmar from "../../../components/organisms/sarModalConfirmar/sarModalConfirmar"
import SarButton from "../../../components/atoms/sarButton/sarButton"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import sarUseFetch from "../../../hooks/sarUseFetch"
import { sarObtenerSociedades, sarEliminarSociedad } from "../../../services/sarSociedadesService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"

const SAR_COLUMNAS = [
    { sarNombre: "Sociedad", sarClave: "sociedad"  },
    { sarNombre: "Caja",     sarClave: "sarCajaFmt" },
]

function SarSociedadesPage() {
    const { sarDatos, sarCargando, sarRecargar } = sarUseFetch(sarObtenerSociedades)
    const [sarFormVisible, setSarFormVisible] = useState(false)
    const [sarEditar,      setSarEditar]      = useState(null)
    const [sarModal,       setSarModal]       = useState(null)

    const sarDatosFmt = sarDatos.map(s => ({ ...s, sarCajaFmt: sarFormatoMoneda(s.caja) }))

    if (sarFormVisible) return (
        <div className="sar-pagina">
            <SarFormSociedad
                sarDatosIniciales={sarEditar}
                sarOnGuardar={() => { setSarFormVisible(false); sarRecargar() }}
                sarOnCancelar={() => setSarFormVisible(false)}
            />
        </div>
    )

    return (
        <div className="sar-pagina">
            <div className="sar-pagina-header">
                <h2>Sociedades</h2>
                <SarButton sarTexto="+ Nueva Sociedad" sarOnClick={() => { setSarEditar(null); setSarFormVisible(true) }} />
            </div>
            {sarCargando && <SarSpinner />}
            <SarTabla
                sarColumnas={SAR_COLUMNAS} sarDatos={sarDatosFmt}
                sarOnEditar={f => { setSarEditar(f); setSarFormVisible(true) }}
                sarOnEliminar={f => setSarModal(f)}
            />
            {sarModal && (
                <SarModalConfirmar
                    sarMensaje={`¿Eliminar sociedad "${sarModal.sociedad}"?`}
                    sarOnConfirmar={async () => { await sarEliminarSociedad(sarModal.id_sociedad); setSarModal(null); sarRecargar() }}
                    sarOnCancelar={() => setSarModal(null)}
                />
            )}
        </div>
    )
}
export default SarSociedadesPage
