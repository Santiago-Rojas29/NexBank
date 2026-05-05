import { useSearchParams, useNavigate } from "react-router-dom"
import SarTabla from "../../../components/organisms/sarTabla/sarTabla"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import sarUseFetch from "../../../hooks/sarUseFetch"
import { sarObtenerCuotas } from "../../../services/sarCuotasService"
import { sarObtenerPrestamos } from "../../../services/sarPrestamosService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
import { sarFormatoFecha } from "../../../utils/sarFormatoFecha"

const SAR_COLUMNAS = [
    { sarNombre: "N° Cuota",   sarClave: "nro_cuota"   },
    { sarNombre: "Préstamo",   sarClave: "ficha"        },
    { sarNombre: "Fecha pago", sarClave: "sarFechaFmt"  },
    { sarNombre: "Valor",      sarClave: "sarValorFmt"  },
    { sarNombre: "Estado",     sarClave: "estado", sarEsBadge: true },
]

function SarMisCuotasPage() {
    const [sarParams] = useSearchParams()
    const sarNavegar  = useNavigate()
    const sarMiId       = parseInt(localStorage.getItem("sarIdPersona") || "0")
    const sarPrestamoId = sarParams.get("prestamo") ? parseInt(sarParams.get("prestamo")) : null

    const { sarDatos: sarCuotas,    sarCargando: sarCargCuotas } = sarUseFetch(sarObtenerCuotas)
    const { sarDatos: sarPrestamos, sarCargando: sarCargPrest  } = sarUseFetch(sarObtenerPrestamos)

    // Préstamos del cliente logueado
    const sarMisPrestamos = sarPrestamos.filter(p => parseInt(p.persona) === sarMiId)
    const sarMisIds       = new Set(sarMisPrestamos.map(p => p.id_prestamo))

    // Mapa id_prestamo → ficha para mostrar el nombre del préstamo
    const sarFichaMap = {}
    sarMisPrestamos.forEach(p => { sarFichaMap[p.id_prestamo] = p.ficha })

    // Si vino con ?prestamo=5, mostrar solo esas cuotas; si no, todas las del cliente
    const sarDatosFmt = sarCuotas
        .filter(c => {
            if (!sarMisIds.has(c.prestamo)) return false
            if (sarPrestamoId) return parseInt(c.prestamo) === sarPrestamoId
            return true
        })
        .map(c => ({
            ...c,
            ficha:       sarFichaMap[c.prestamo] || `#${c.prestamo}`,
            sarFechaFmt: sarFormatoFecha(c.fecha_pago),
            sarValorFmt: sarFormatoMoneda(c.valor),
        }))

    const sarCargando  = sarCargCuotas || sarCargPrest
    const sarFichaActual = sarPrestamoId ? sarFichaMap[sarPrestamoId] : null

    return (
        <div className="sar-pagina">
            <div className="sar-pagina-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {sarPrestamoId && (
                        <button
                            className="sar-btn-volver"
                            onClick={() => sarNavegar('/cliente/mis-prestamos')}
                        >
                            ← Volver
                        </button>
                    )}
                    <h2>
                        {sarFichaActual
                            ? `Cuotas — ${sarFichaActual}`
                            : "Mis Cuotas"}
                    </h2>
                </div>
            </div>
            {sarCargando && <SarSpinner />}
            <SarTabla sarColumnas={SAR_COLUMNAS} sarDatos={sarDatosFmt} />
        </div>
    )
}
export default SarMisCuotasPage
