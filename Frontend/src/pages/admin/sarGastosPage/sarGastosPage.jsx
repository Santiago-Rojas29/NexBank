import { useState } from "react"
import SarTabla from "../../../components/organisms/sarTabla/sarTabla"
import SarFormGasto from "../../../components/organisms/sarFormGasto/sarFormGasto"
import SarModalConfirmar from "../../../components/organisms/sarModalConfirmar/sarModalConfirmar"
import SarFilaBusqueda from "../../../components/molecules/sarFilaBusqueda/sarFilaBusqueda"
import SarButton from "../../../components/atoms/sarButton/sarButton"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import sarUseFetch from "../../../hooks/sarUseFetch"
import { sarObtenerGastos, sarEliminarGasto } from "../../../services/sarGastosService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
import { sarFormatoFecha } from "../../../utils/sarFormatoFecha"

const SAR_COLUMNAS = [
    { sarNombre: "Fecha",   sarClave: "sarFechaFmt" },
    { sarNombre: "Detalle", sarClave: "detalle"     },
    { sarNombre: "Valor",   sarClave: "sarValorFmt" },
    { sarNombre: "Estado",  sarClave: "estado", sarEsBadge: true },
]

function SarGastosPage() {
    const { sarDatos, sarCargando, sarRecargar } = sarUseFetch(sarObtenerGastos)
    const [sarBusqueda,    setSarBusqueda]    = useState("")
    const [sarFormVisible, setSarFormVisible] = useState(false)
    const [sarEditar,      setSarEditar]      = useState(null)
    const [sarModal,       setSarModal]       = useState(null)

    const sarDatosFmt = sarDatos.map(g => ({ ...g, sarFechaFmt: sarFormatoFecha(g.fecha), sarValorFmt: sarFormatoMoneda(g.valor) }))
    const sarFiltrados = sarDatosFmt.filter(g => g.detalle?.toLowerCase().includes(sarBusqueda.toLowerCase()))

    if (sarFormVisible) return (
        <div className="sar-pagina">
            <SarFormGasto
                sarDatosIniciales={sarEditar}
                sarOnGuardar={() => { setSarFormVisible(false); sarRecargar() }}
                sarOnCancelar={() => setSarFormVisible(false)}
            />
        </div>
    )

    return (
        <div className="sar-pagina">
            <div className="sar-pagina-header">
                <h2>Gastos</h2>
                <div style={{ display: 'flex', gap: 12 }}>
                    <SarFilaBusqueda sarValor={sarBusqueda} sarOnChange={e => setSarBusqueda(e.target.value)} sarPlaceholder="Buscar gasto..." />
                    <SarButton sarTexto="+ Nuevo Gasto" sarOnClick={() => { setSarEditar(null); setSarFormVisible(true) }} />
                </div>
            </div>
            {sarCargando && <SarSpinner />}
            <SarTabla
                sarColumnas={SAR_COLUMNAS} sarDatos={sarFiltrados}
                sarOnEditar={f => { setSarEditar(f); setSarFormVisible(true) }}
                sarOnEliminar={f => setSarModal(f)}
            />
            {sarModal && (
                <SarModalConfirmar
                    sarMensaje={`¿Eliminar gasto "${sarModal.detalle}"?`}
                    sarOnConfirmar={async () => { await sarEliminarGasto(sarModal.id_gasto); setSarModal(null); sarRecargar() }}
                    sarOnCancelar={() => setSarModal(null)}
                />
            )}
        </div>
    )
}
export default SarGastosPage
