import { useNavigate } from "react-router-dom"
import SarTabla from "../../../components/organisms/sarTabla/sarTabla"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import sarUseFetch from "../../../hooks/sarUseFetch"
import { sarObtenerPrestamos } from "../../../services/sarPrestamosService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
import { sarFormatoFecha } from "../../../utils/sarFormatoFecha"

const SAR_COLUMNAS = [
    { sarNombre: "Ficha",        sarClave: "ficha"        },
    { sarNombre: "Fecha",        sarClave: "sarFechaFmt"  },
    { sarNombre: "Monto",        sarClave: "sarMontoFmt"  },
    { sarNombre: "Valor futuro", sarClave: "sarFuturoFmt" },
    { sarNombre: "Plazo",        sarClave: "sarPlazoFmt"  },
    { sarNombre: "Estado",       sarClave: "estado", sarEsBadge: true },
]

function SarMisPrestamosPage() {
    const sarNavegar = useNavigate()
    const sarMiId    = parseInt(localStorage.getItem("sarIdPersona") || "0")
    const { sarDatos, sarCargando } = sarUseFetch(sarObtenerPrestamos)

    const sarDatosFmt = sarDatos
        .filter(p => parseInt(p.persona) === sarMiId)
        .map(p => ({
            ...p,
            sarFechaFmt:  sarFormatoFecha(p.fecha_prestamo),
            sarMontoFmt:  sarFormatoMoneda(p.valor_prestamo),
            sarFuturoFmt: sarFormatoMoneda(p.valor_futuro),
            sarPlazoFmt:  `${p.tiempo} meses`,
        }))

    return (
        <div className="sar-pagina">
            <div className="sar-pagina-header"><h2>Mis Préstamos</h2></div>
            {sarCargando && <SarSpinner />}
            <SarTabla
                sarColumnas={SAR_COLUMNAS}
                sarDatos={sarDatosFmt}
                sarAccionExtra={{
                    sarTexto: '📋 Ver cuotas',
                    sarOnClick: sarFila => sarNavegar(`/cliente/mis-cuotas?prestamo=${sarFila.id_prestamo}`)
                }}
            />
        </div>
    )
}
export default SarMisPrestamosPage
