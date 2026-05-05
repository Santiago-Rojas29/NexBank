import { useState } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import SarTabla from "../../../components/organisms/sarTabla/sarTabla"
import SarModalConfirmar from "../../../components/organisms/sarModalConfirmar/sarModalConfirmar"
import SarFilaBusqueda from "../../../components/molecules/sarFilaBusqueda/sarFilaBusqueda"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import SarMensajeAlerta from "../../../components/molecules/sarMensajeAlerta/sarMensajeAlerta"
import sarUseFetch from "../../../hooks/sarUseFetch"
import { sarObtenerCuotas, sarPagarCuota } from "../../../services/sarCuotasService"
import { sarObtenerSociedades } from "../../../services/sarSociedadesService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
import { sarFormatoFecha } from "../../../utils/sarFormatoFecha"

const SAR_COLUMNAS = [
    { sarNombre: "N° Cuota",    sarClave: "nro_cuota"   },
    { sarNombre: "Préstamo ID", sarClave: "prestamo"    },
    { sarNombre: "Fecha pago",  sarClave: "sarFechaFmt" },
    { sarNombre: "Valor",       sarClave: "sarValorFmt" },
    { sarNombre: "Estado",      sarClave: "estado", sarEsBadge: true },
]

function SarCuotasPage() {
    const [sarParams]   = useSearchParams()
    const sarNavegar    = useNavigate()
    const sarPrestamoId = sarParams.get("prestamo") || ""

    const { sarDatos, sarCargando, sarError, sarRecargar } = sarUseFetch(sarObtenerCuotas)
    const { sarDatos: sarSociedades } = sarUseFetch(sarObtenerSociedades)
    const [sarBusqueda, setSarBusqueda] = useState(sarPrestamoId)
    const [sarModal,    setSarModal]    = useState(null)

    const sarDatosFmt = sarDatos.map(c => ({
        ...c,
        sarFechaFmt: sarFormatoFecha(c.fecha_pago),
        sarValorFmt: sarFormatoMoneda(c.valor),
    }))
    const sarFiltrados = sarDatosFmt.filter(c =>
        sarBusqueda === "" || String(c.prestamo) === sarBusqueda
    )

    const sarConfirmarPago = async () => {
        const sarSociedad = sarSociedades?.[0]?.id_sociedad || 1
        const sarOriginal = sarDatos.find(c => c.id_cuota === sarModal.id_cuota)
        await sarPagarCuota(sarOriginal, sarSociedad)
        setSarModal(null)
        sarRecargar()
    }

    return (
        <div className="sar-pagina">
            <div className="sar-pagina-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {sarPrestamoId && (
                        <button
                            className="sar-btn-volver"
                            onClick={() => sarNavegar('/admin/prestamos')}
                        >
                            ← Volver
                        </button>
                    )}
                    <h2>
                        Cuotas {sarPrestamoId ? `— Préstamo #${sarPrestamoId}` : ""}
                    </h2>
                </div>
                <SarFilaBusqueda
                    sarValor={sarBusqueda}
                    sarOnChange={e => setSarBusqueda(e.target.value)}
                    sarPlaceholder="Buscar por préstamo..."
                />
            </div>
            {sarCargando && <SarSpinner />}
            {sarError && <SarMensajeAlerta sarMensaje={sarError} sarTipo="error" />}
            <SarTabla
                sarColumnas={SAR_COLUMNAS}
                sarDatos={sarFiltrados}
                sarAccionExtra={{
                    sarTexto: '💵 Pagar',
                    sarOnClick: sarFila => {
                        if (sarFila.estado !== 'pendiente') return
                        setSarModal(sarFila)
                    }
                }}
            />
            {sarModal && (
                <SarModalConfirmar
                    sarMensaje={`¿Registrar pago de cuota #${sarModal.nro_cuota} por ${sarFormatoMoneda(sarModal.valor)}?`}
                    sarOnConfirmar={sarConfirmarPago}
                    sarOnCancelar={() => setSarModal(null)}
                />
            )}
        </div>
    )
}
export default SarCuotasPage
