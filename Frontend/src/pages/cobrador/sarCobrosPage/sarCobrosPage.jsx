import { useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import SarTabla from "../../../components/organisms/sarTabla/sarTabla"
import SarModalConfirmar from "../../../components/organisms/sarModalConfirmar/sarModalConfirmar"
import SarFilaBusqueda from "../../../components/molecules/sarFilaBusqueda/sarFilaBusqueda"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import sarUseFetch from "../../../hooks/sarUseFetch"
import { sarObtenerCuotas, sarPagarCuota } from "../../../services/sarCuotasService"
import { sarObtenerPrestamos } from "../../../services/sarPrestamosService"
import { sarObtenerSociedades } from "../../../services/sarSociedadesService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
import { sarFormatoFecha } from "../../../utils/sarFormatoFecha"

const SAR_COLUMNAS = [
    { sarNombre: "N° Cuota",   sarClave: "nro_cuota"   },
    { sarNombre: "Préstamo",   sarClave: "ficha"        },
    { sarNombre: "Fecha pago", sarClave: "sarFechaFmt"  },
    { sarNombre: "Valor",      sarClave: "sarValorFmt"  },
    { sarNombre: "Estado",     sarClave: "estado", sarEsBadge: true },
]

function SarCobrosPage() {
    const sarNavegar        = useNavigate()
    const [sarParams]       = useSearchParams()
    const sarPrestamoId     = sarParams.get("prestamo") || ""

    const { sarDatos, sarCargando, sarRecargar }  = sarUseFetch(sarObtenerCuotas)
    const { sarDatos: sarPrestamos }              = sarUseFetch(sarObtenerPrestamos)
    const { sarDatos: sarSociedades }             = sarUseFetch(sarObtenerSociedades)
    const [sarBusqueda, setSarBusqueda] = useState(sarPrestamoId)
    const [sarModal,    setSarModal]    = useState(null)

    const sarFichaMap = {}
    sarPrestamos.forEach(p => { sarFichaMap[p.id_prestamo] = p.ficha })

    const sarFichaActual = sarPrestamoId ? sarFichaMap[parseInt(sarPrestamoId)] : null

    const sarDatosFmt = sarDatos
        .filter(c => sarBusqueda === "" || String(c.prestamo) === sarBusqueda)
        .map(c => ({
            ...c,
            ficha:       sarFichaMap[c.prestamo] || `#${c.prestamo}`,
            sarFechaFmt: sarFormatoFecha(c.fecha_pago),
            sarValorFmt: sarFormatoMoneda(c.valor),
        }))

    const sarConfirmar = async () => {
        const sarOriginal = sarDatos.find(c => c.id_cuota === sarModal.id_cuota)
        await sarPagarCuota(sarOriginal, sarSociedades?.[0]?.id_sociedad || 1)
        setSarModal(null)
        sarRecargar()
    }

    return (
        <div className="sar-pagina">
            <div className="sar-pagina-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {sarPrestamoId && (
                        <button className="sar-btn-volver" onClick={() => sarNavegar('/cobrador/prestamos')}>
                            ← Volver
                        </button>
                    )}
                    <h2>
                        {sarFichaActual ? `Cuotas — ${sarFichaActual}` : "Cobros"}
                    </h2>
                </div>
                <SarFilaBusqueda
                    sarValor={sarBusqueda}
                    sarOnChange={e => setSarBusqueda(e.target.value)}
                    sarPlaceholder="Filtrar por préstamo..."
                />
            </div>
            {sarCargando && <SarSpinner />}
            <SarTabla
                sarColumnas={SAR_COLUMNAS}
                sarDatos={sarDatosFmt}
                sarAccionExtra={{
                    sarTexto: '💵 Registrar pago',
                    sarOnClick: sarFila => {
                        if (sarFila.estado !== 'pendiente') return
                        setSarModal(sarFila)
                    }
                }}
            />
            {sarModal && (
                <SarModalConfirmar
                    sarMensaje={`¿Registrar pago de cuota #${sarModal.nro_cuota} por ${sarFormatoMoneda(sarModal.valor)}?`}
                    sarOnConfirmar={sarConfirmar}
                    sarOnCancelar={() => setSarModal(null)}
                />
            )}
        </div>
    )
}
export default SarCobrosPage
