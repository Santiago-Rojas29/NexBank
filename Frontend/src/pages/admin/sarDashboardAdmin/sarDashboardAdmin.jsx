import { useState, useEffect } from "react"
import SarTarjetaResumen from "../../../components/molecules/sarTarjetaResumen/sarTarjetaResumen"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import { sarObtenerPersonas } from "../../../services/sarPersonasService"
import { sarObtenerPrestamos } from "../../../services/sarPrestamosService"
import { sarObtenerCuotas } from "../../../services/sarCuotasService"
import { sarObtenerMovimientos } from "../../../services/sarMovimientosService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
import "./sarDashboardAdmin.css"

function SarDashboardAdmin() {
    const sarNombre = localStorage.getItem("sarNombre") || ""
    const [sarResumen, setSarResumen] = useState(null)
    const [sarCargando, setSarCargando] = useState(true)

    useEffect(() => {
        const sarCargar = async () => {
            try {
                const [sarPersonas, sarPrestamos, sarCuotas, sarMovimientos] = await Promise.all([
                    sarObtenerPersonas(), sarObtenerPrestamos(), sarObtenerCuotas(), sarObtenerMovimientos()
                ])
                const sarClientes      = sarPersonas.filter(p => p.rol === 'cliente').length
                const sarActivos       = sarPrestamos.filter(p => p.estado === 'activo').length
                const sarEnMora        = sarPrestamos.filter(p => p.estado === 'en_mora').length
                const sarTotalPrestado = sarPrestamos.reduce((acc, p) => acc + parseFloat(p.valor_prestamo || 0), 0)
                const sarCuotasPend    = sarCuotas.filter(c => c.estado === 'pendiente').length
                const sarTotalRecaudo  = sarMovimientos.filter(m => m.tipo === 'ingreso').reduce((acc, m) => acc + parseFloat(m.valor || 0), 0)
                setSarResumen({ sarClientes, sarActivos, sarEnMora, sarTotalPrestado, sarCuotasPend, sarTotalRecaudo })
            } finally { setSarCargando(false) }
        }
        sarCargar()
    }, [])

    if (sarCargando) return <div className="sar-pagina"><SarSpinner /></div>

    return (
        <div className="sar-pagina">
            <div className="sar-dashboard-bienvenida">
                <h2>Bienvenido, {sarNombre} 👋</h2>
                <p>Panel de administración — NexBank</p>
            </div>
            <div className="sar-grid-tarjetas">
                <SarTarjetaResumen sarTitulo="Clientes"         sarValor={sarResumen?.sarClientes}                         sarIcono="👥" sarColor="var(--sar-primary)" />
                <SarTarjetaResumen sarTitulo="Préstamos activos" sarValor={sarResumen?.sarActivos}                         sarIcono="💰" sarColor="var(--sar-success)" />
                <SarTarjetaResumen sarTitulo="En mora"           sarValor={sarResumen?.sarEnMora}                          sarIcono="⚠️" sarColor="var(--sar-warning)" />
                <SarTarjetaResumen sarTitulo="Total prestado"    sarValor={sarFormatoMoneda(sarResumen?.sarTotalPrestado)}  sarIcono="💵" sarColor="var(--sar-purple)" />
                <SarTarjetaResumen sarTitulo="Cuotas pendientes" sarValor={sarResumen?.sarCuotasPend}                      sarIcono="📋" sarColor="var(--sar-warning)" />
                <SarTarjetaResumen sarTitulo="Total recaudado"   sarValor={sarFormatoMoneda(sarResumen?.sarTotalRecaudo)}   sarIcono="📈" sarColor="var(--sar-success)" />
            </div>
        </div>
    )
}
export default SarDashboardAdmin
