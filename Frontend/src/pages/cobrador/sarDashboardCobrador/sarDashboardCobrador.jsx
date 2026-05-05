import { useState, useEffect } from "react"
import SarTarjetaResumen from "../../../components/molecules/sarTarjetaResumen/sarTarjetaResumen"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import { sarObtenerCuotas } from "../../../services/sarCuotasService"
import { sarObtenerPersonas } from "../../../services/sarPersonasService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
function SarDashboardCobrador() {
    const sarNombre = localStorage.getItem("sarNombre") || ""
    const [sarResumen, setSarResumen] = useState(null)
    const [sarCargando, setSarCargando] = useState(true)

    useEffect(() => {
        const sarCargar = async () => {
            const [sarPersonas, sarCuotas] = await Promise.all([sarObtenerPersonas(), sarObtenerCuotas()])
            const sarClientes  = sarPersonas.filter(p => p.rol === 'cliente').length
            const sarPendient  = sarCuotas.filter(c => c.estado === 'pendiente').length
            const sarVencidas  = sarCuotas.filter(c => c.estado === 'vencida').length
            const sarPorCobrar = sarCuotas.filter(c => c.estado === 'pendiente').reduce((a, c) => a + parseFloat(c.valor || 0), 0)
            setSarResumen({ sarClientes, sarPendient, sarVencidas, sarPorCobrar })
            setSarCargando(false)
        }
        sarCargar()
    }, [])

    if (sarCargando) return <div className="sar-pagina"><SarSpinner /></div>

    return (
        <div className="sar-pagina">
            <div className="sar-dashboard-bienvenida">
                <h2>Bienvenido, {sarNombre} 👋</h2>
                <p>Panel de cobrador — NexBank</p>
            </div>
            <div className="sar-grid-tarjetas">
                <SarTarjetaResumen sarTitulo="Total clientes"    sarValor={sarResumen?.sarClientes}                   sarIcono="👥" sarColor="var(--sar-primary)" />
                <SarTarjetaResumen sarTitulo="Cuotas pendientes" sarValor={sarResumen?.sarPendient}                   sarIcono="📋" sarColor="var(--sar-warning)" />
                <SarTarjetaResumen sarTitulo="Cuotas vencidas"   sarValor={sarResumen?.sarVencidas}                   sarIcono="⚠️" sarColor="var(--sar-danger)"  />
                <SarTarjetaResumen sarTitulo="Por cobrar"        sarValor={sarFormatoMoneda(sarResumen?.sarPorCobrar)} sarIcono="💵" sarColor="var(--sar-success)" />
            </div>
        </div>
    )
}
export default SarDashboardCobrador
