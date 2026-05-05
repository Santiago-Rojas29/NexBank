import { useState } from "react"
import { useNavigate } from "react-router-dom"
import SarTabla from "../../../components/organisms/sarTabla/sarTabla"
import SarFormPersona from "../../../components/organisms/sarFormPersona/sarFormPersona"
import SarModalConfirmar from "../../../components/organisms/sarModalConfirmar/sarModalConfirmar"
import SarFilaBusqueda from "../../../components/molecules/sarFilaBusqueda/sarFilaBusqueda"
import SarButton from "../../../components/atoms/sarButton/sarButton"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import SarMensajeAlerta from "../../../components/molecules/sarMensajeAlerta/sarMensajeAlerta"
import sarUseFetch from "../../../hooks/sarUseFetch"
import { sarObtenerPersonas, sarEliminarPersona } from "../../../services/sarPersonasService"

const SAR_COLUMNAS = [
    { sarNombre: "Identificación", sarClave: "identificacion" },
    { sarNombre: "Nombres",        sarClave: "nombres"        },
    { sarNombre: "Teléfono",       sarClave: "telefono"       },
    { sarNombre: "Rol",            sarClave: "rol",    sarEsBadge: true },
    { sarNombre: "Estado",         sarClave: "estado", sarEsBadge: true },
]

function SarPersonasPage() {
    const sarNavegar = useNavigate()
    const { sarDatos, sarCargando, sarError, sarRecargar } = sarUseFetch(sarObtenerPersonas)
    const [sarBusqueda,    setSarBusqueda]    = useState("")
    const [sarFormVisible, setSarFormVisible] = useState(false)
    const [sarEditar,      setSarEditar]      = useState(null)
    const [sarModal,       setSarModal]       = useState(null)

    const sarFiltrados = sarDatos.filter(p =>
        p.nombres?.toLowerCase().includes(sarBusqueda.toLowerCase()) ||
        String(p.identificacion).includes(sarBusqueda)
    )

    if (sarFormVisible) return (
        <div className="sar-pagina">
            <SarFormPersona
                sarDatosIniciales={sarEditar}
                sarOnGuardar={() => { setSarFormVisible(false); sarRecargar() }}
                sarOnCancelar={() => setSarFormVisible(false)}
            />
        </div>
    )

    return (
        <div className="sar-pagina">
            <div className="sar-pagina-header">
                <h2>Personas</h2>
                <div style={{ display: 'flex', gap: 12 }}>
                    <SarFilaBusqueda sarValor={sarBusqueda} sarOnChange={e => setSarBusqueda(e.target.value)} sarPlaceholder="Buscar persona..." />
                    <SarButton sarTexto="+ Nueva Persona" sarOnClick={() => { setSarEditar(null); setSarFormVisible(true) }} />
                </div>
            </div>
            {sarCargando && <SarSpinner />}
            {sarError && <SarMensajeAlerta sarMensaje={sarError} sarTipo="error" />}
            <SarTabla
                sarColumnas={SAR_COLUMNAS}
                sarDatos={sarFiltrados}
                sarOnEditar={sarFila => { setSarEditar(sarFila); setSarFormVisible(true) }}
                sarOnEliminar={sarFila => setSarModal(sarFila)}
                sarAccionExtra={{
                    sarTexto: '💳 Ver préstamos',
                    sarOnClick: sarFila => sarNavegar(`/admin/prestamos?persona=${sarFila.id_persona}`)
                }}
            />
            {sarModal && (
                <SarModalConfirmar
                    sarMensaje={`¿Eliminar a ${sarModal.nombres}?`}
                    sarOnConfirmar={async () => { await sarEliminarPersona(sarModal.id_persona); setSarModal(null); sarRecargar() }}
                    sarOnCancelar={() => setSarModal(null)}
                />
            )}
        </div>
    )
}
export default SarPersonasPage
