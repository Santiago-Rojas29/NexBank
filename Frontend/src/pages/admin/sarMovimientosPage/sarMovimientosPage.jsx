import { useState } from "react"
import SarTabla from "../../../components/organisms/sarTabla/sarTabla"
import SarFilaBusqueda from "../../../components/molecules/sarFilaBusqueda/sarFilaBusqueda"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import sarUseFetch from "../../../hooks/sarUseFetch"
import { sarObtenerMovimientos } from "../../../services/sarMovimientosService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
import { sarFormatoFecha } from "../../../utils/sarFormatoFecha"

const SAR_COLUMNAS = [
    { sarNombre: "Fecha",   sarClave: "sarFechaFmt" },
    { sarNombre: "Tipo",    sarClave: "tipo",    sarEsBadge: true },
    { sarNombre: "Valor",   sarClave: "sarValorFmt" },
    { sarNombre: "Caja",    sarClave: "sarCajaFmt"  },
    { sarNombre: "Estado",  sarClave: "estado",  sarEsBadge: true },
]

function SarMovimientosPage() {
    const { sarDatos, sarCargando, sarError } = sarUseFetch(sarObtenerMovimientos)
    const [sarBusqueda, setSarBusqueda] = useState("")

    const sarDatosFmt = sarDatos.map(m => ({
        ...m,
        sarFechaFmt: sarFormatoFecha(m.fecha),
        sarValorFmt: sarFormatoMoneda(m.valor),
        sarCajaFmt:  sarFormatoMoneda(m.caja),
    }))
    const sarFiltrados = sarDatosFmt.filter(m => m.tipo?.includes(sarBusqueda) || sarFormatoFecha(m.fecha).includes(sarBusqueda))

    return (
        <div className="sar-pagina">
            <div className="sar-pagina-header">
                <h2>Movimientos</h2>
                <SarFilaBusqueda sarValor={sarBusqueda} sarOnChange={e => setSarBusqueda(e.target.value)} sarPlaceholder="Filtrar..." />
            </div>
            {sarCargando && <SarSpinner />}
            <SarTabla sarColumnas={SAR_COLUMNAS} sarDatos={sarFiltrados} />
        </div>
    )
}
export default SarMovimientosPage
