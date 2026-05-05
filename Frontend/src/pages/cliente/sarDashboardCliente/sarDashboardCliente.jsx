import { useState, useEffect } from "react"
import SarTarjetaResumen from "../../../components/molecules/sarTarjetaResumen/sarTarjetaResumen"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import { sarObtenerPrestamos } from "../../../services/sarPrestamosService"
import { sarObtenerCuotas } from "../../../services/sarCuotasService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
function SarDashboardCliente() {
    const sarNombre = localStorage.getItem("sarNombre") || ""
    const [sarResumen, setSarResumen] = useState(null)
    const [sarCargando, setSarCargando] = useState(true)

    useEffect(() => {
        const sarCargar = async () => {
            const [sarPrestamos, sarCuotas] = await Promise.all([sarObtenerPrestamos(), sarObtenerCuotas()])
            const sarActivos  = sarPrestamos.filter(p => p.estado === 'activo').length
            const sarPendient = sarCuotas.filter(c => c.estado === 'pendiente').length
            const sarDeuda    = sarCuotas.filter(c => c.estado === 'pendiente').reduce((a, c) => a + parseFloat(c.valor || 0), 0)
            setSarResumen({ sarActivos, sarPendient, sarDeuda })
            setSarCargando(false)
        }
        sarCargar()
    }, [])

    if (sarCargando) return <div className="sar-pagina"><SarSpinner /></div>

    return (
        <div className="sar-pagina">
            <div className="sar-dashboard-bienvenida">
                <h2>Bienvenido, {sarNombre} 👋</h2>
                <p>Aquí puedes ver el estado de tus créditos</p>
            </div>
            <div className="sar-grid-tarjetas">
                <SarTarjetaResumen sarTitulo="Préstamos activos"  sarValor={sarResumen?.sarActivos}                     sarIcono="💰" sarColor="var(--sar-primary)" />
                <SarTarjetaResumen sarTitulo="Cuotas pendientes"  sarValor={sarResumen?.sarPendient}                    sarIcono="📋" sarColor="var(--sar-warning)" />
                <SarTarjetaResumen sarTitulo="Total por pagar"    sarValor={sarFormatoMoneda(sarResumen?.sarDeuda)}      sarIcono="💵" sarColor="var(--sar-danger)"  />
            </div>
        </div>
    )
}
export default SarDashboardCliente
