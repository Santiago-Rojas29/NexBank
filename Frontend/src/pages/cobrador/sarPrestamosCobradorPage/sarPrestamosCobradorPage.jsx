import { useNavigate, useSearchParams } from "react-router-dom"
import SarTabla from "../../../components/organisms/sarTabla/sarTabla"
import SarFilaBusqueda from "../../../components/molecules/sarFilaBusqueda/sarFilaBusqueda"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import sarUseFetch from "../../../hooks/sarUseFetch"
import { sarObtenerPrestamos } from "../../../services/sarPrestamosService"
import { sarObtenerPersonas } from "../../../services/sarPersonasService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
import { sarFormatoFecha } from "../../../utils/sarFormatoFecha"
import { useState } from "react"

const SAR_COLUMNAS = [
    { sarNombre: "Ficha",        sarClave: "ficha"        },
    { sarNombre: "Fecha",        sarClave: "sarFechaFmt"  },
    { sarNombre: "Monto",        sarClave: "sarMontoFmt"  },
    { sarNombre: "Plazo",        sarClave: "sarPlazoFmt"  },
    { sarNombre: "Valor futuro", sarClave: "sarFuturoFmt" },
    { sarNombre: "Estado",       sarClave: "estado", sarEsBadge: true },
]

function SarPrestamosCobradorPage() {
    const sarNavegar        = useNavigate()
    const [sarParams]       = useSearchParams()
    const sarPersonaId      = sarParams.get("persona") ? parseInt(sarParams.get("persona")) : null
    const [sarBusqueda, setSarBusqueda] = useState("")

    const { sarDatos, sarCargando }         = sarUseFetch(sarObtenerPrestamos)
    const { sarDatos: sarPersonas }         = sarUseFetch(sarObtenerPersonas)

    const sarDatosFmt = sarDatos.map(p => ({
        ...p,
        sarFechaFmt:  sarFormatoFecha(p.fecha_prestamo),
        sarMontoFmt:  sarFormatoMoneda(p.valor_prestamo),
        sarFuturoFmt: sarFormatoMoneda(p.valor_futuro),
        sarPlazoFmt:  `${p.tiempo} meses`,
    }))

    const sarFiltrados = sarDatosFmt.filter(p => {
        if (sarPersonaId && parseInt(p.persona) !== sarPersonaId) return false
        return p.ficha?.toLowerCase().includes(sarBusqueda.toLowerCase())
    })

    const sarNombrePersona = sarPersonaId
        ? sarPersonas.find(p => p.id_persona === sarPersonaId)?.nombres || `#${sarPersonaId}`
        : null

    return (
        <div className="sar-pagina">
            <div className="sar-pagina-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {sarPersonaId && (
                        <button className="sar-btn-volver" onClick={() => sarNavegar('/cobrador/clientes')}>
                            ← Volver
                        </button>
                    )}
                    <h2>{sarNombrePersona ? `Préstamos — ${sarNombrePersona}` : "Préstamos"}</h2>
                </div>
                <SarFilaBusqueda sarValor={sarBusqueda} sarOnChange={e => setSarBusqueda(e.target.value)} sarPlaceholder="Buscar ficha..." />
            </div>
            {sarCargando && <SarSpinner />}
            <SarTabla
                sarColumnas={SAR_COLUMNAS}
                sarDatos={sarFiltrados}
                sarAccionExtra={{
                    sarTexto: '📋 Ver cuotas',
                    sarOnClick: sarFila => sarNavegar(`/cobrador/cobros?prestamo=${sarFila.id_prestamo}`)
                }}
            />
        </div>
    )
}
export default SarPrestamosCobradorPage
