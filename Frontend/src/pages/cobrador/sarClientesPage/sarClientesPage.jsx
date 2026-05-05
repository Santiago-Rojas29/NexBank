import { useState } from "react"
import { useNavigate } from "react-router-dom"
import SarTabla from "../../../components/organisms/sarTabla/sarTabla"
import SarFilaBusqueda from "../../../components/molecules/sarFilaBusqueda/sarFilaBusqueda"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import sarUseFetch from "../../../hooks/sarUseFetch"
import { sarObtenerPersonas } from "../../../services/sarPersonasService"

const SAR_COLUMNAS = [
    { sarNombre: "Identificación", sarClave: "identificacion" },
    { sarNombre: "Nombres",        sarClave: "nombres"        },
    { sarNombre: "Teléfono",       sarClave: "telefono"       },
    { sarNombre: "Estado",         sarClave: "estado", sarEsBadge: true },
]

function SarClientesPage() {
    const sarNavegar = useNavigate()
    const { sarDatos, sarCargando } = sarUseFetch(sarObtenerPersonas)
    const [sarBusqueda, setSarBusqueda] = useState("")
    const sarClientes = sarDatos.filter(p => p.rol === 'cliente' && (
        p.nombres?.toLowerCase().includes(sarBusqueda.toLowerCase()) ||
        String(p.identificacion).includes(sarBusqueda)
    ))

    return (
        <div className="sar-pagina">
            <div className="sar-pagina-header">
                <h2>Clientes</h2>
                <SarFilaBusqueda sarValor={sarBusqueda} sarOnChange={e => setSarBusqueda(e.target.value)} sarPlaceholder="Buscar cliente..." />
            </div>
            {sarCargando && <SarSpinner />}
            <SarTabla
                sarColumnas={SAR_COLUMNAS}
                sarDatos={sarClientes}
                sarAccionExtra={{
                    sarTexto: '💳 Ver préstamos',
                    sarOnClick: sarFila => sarNavegar(`/cobrador/prestamos?persona=${sarFila.id_persona}`)
                }}
            />
        </div>
    )
}
export default SarClientesPage
