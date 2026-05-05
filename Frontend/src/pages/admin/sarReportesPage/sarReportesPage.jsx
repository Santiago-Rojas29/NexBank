import { useState, useEffect } from "react"
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from "recharts"
import SarTarjetaResumen from "../../../components/molecules/sarTarjetaResumen/sarTarjetaResumen"
import SarTabla from "../../../components/organisms/sarTabla/sarTabla"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import { sarObtenerPrestamos } from "../../../services/sarPrestamosService"
import { sarObtenerCuotas } from "../../../services/sarCuotasService"
import { sarObtenerMovimientos } from "../../../services/sarMovimientosService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
import { sarFormatoFecha } from "../../../utils/sarFormatoFecha"
import "./sarReportesPage.css"

const SAR_COLORES_TORTA = ["#27ae60", "#f39c12", "#1a73e8"]

// Formatea valores grandes para el eje Y (ej: $1.5M, $200K)
const sarFmtEje = (valor) => {
    if (valor >= 1_000_000) return `$${(valor / 1_000_000).toFixed(1)}M`
    if (valor >= 1_000)     return `$${(valor / 1_000).toFixed(0)}K`
    return `$${valor}`
}

const SAR_COLUMNAS_MOV = [
    { sarNombre: "Fecha",  sarClave: "sarFechaFmt" },
    { sarNombre: "Tipo",   sarClave: "tipo",   sarEsBadge: true },
    { sarNombre: "Valor",  sarClave: "sarValorFmt" },
    { sarNombre: "Estado", sarClave: "estado", sarEsBadge: true },
]

function SarReportesPage() {
    const [sarCards,    setSarCards]    = useState(null)
    const [sarBarras,   setSarBarras]   = useState([])
    const [sarTorta,    setSarTorta]    = useState([])
    const [sarUltMov,   setSarUltMov]   = useState([])
    const [sarCargando, setSarCargando] = useState(true)

    useEffect(() => {
        const sarCargar = async () => {
            const [sarPrestamos, sarCuotas, sarMovimientos] = await Promise.all([
                sarObtenerPrestamos(), sarObtenerCuotas(), sarObtenerMovimientos()
            ])

            const sarTotalPrestado  = sarPrestamos.reduce((a, p) => a + parseFloat(p.valor_prestamo || 0), 0)
            const sarTotalRecaudado = sarMovimientos.filter(m => m.tipo === "ingreso").reduce((a, m) => a + parseFloat(m.valor || 0), 0)
            const sarTotalGastado   = sarMovimientos.filter(m => m.tipo === "egreso").reduce((a, m) => a + parseFloat(m.valor || 0), 0)
            const sarCarteraPend    = sarCuotas.filter(c => c.estado === "pendiente").reduce((a, c) => a + parseFloat(c.valor || 0), 0)
            const sarEnMora         = sarPrestamos.filter(p => p.estado === "en_mora").length
            const sarFlujoCaja      = sarTotalRecaudado - sarTotalGastado

            setSarCards({ sarTotalPrestado, sarTotalRecaudado, sarTotalGastado, sarCarteraPend, sarEnMora, sarFlujoCaja })

            setSarBarras([
                { nombre: "Prestado",  valor: sarTotalPrestado  },
                { nombre: "Recaudado", valor: sarTotalRecaudado },
                { nombre: "Gastado",   valor: sarTotalGastado   },
                { nombre: "Cartera",   valor: sarCarteraPend    },
            ])

            setSarTorta([
                { nombre: "Activos",     valor: sarPrestamos.filter(p => p.estado === "activo").length     },
                { nombre: "En mora",     valor: sarPrestamos.filter(p => p.estado === "en_mora").length    },
                { nombre: "Finalizados", valor: sarPrestamos.filter(p => p.estado === "finalizado").length },
            ])

            setSarUltMov(
                [...sarMovimientos].reverse().slice(0, 10).map(m => ({
                    ...m,
                    sarFechaFmt: sarFormatoFecha(m.fecha),
                    sarValorFmt: sarFormatoMoneda(m.valor),
                }))
            )
            setSarCargando(false)
        }
        sarCargar()
    }, [])

    if (sarCargando) return <div className="sar-pagina"><SarSpinner /></div>

    return (
        <div className="sar-pagina">
            <div className="sar-pagina-header">
                <h2>Reportes Financieros</h2>
                <button className="sar-btn-pdf" onClick={() => window.print()}>
                    📄 Descargar PDF
                </button>
            </div>

            {/* Tarjetas de resumen */}
            <div className="sar-grid-tarjetas">
                <SarTarjetaResumen sarTitulo="Total prestado"    sarValor={sarFormatoMoneda(sarCards.sarTotalPrestado)}  sarIcono="💰" sarColor="var(--sar-primary)"  />
                <SarTarjetaResumen sarTitulo="Total recaudado"   sarValor={sarFormatoMoneda(sarCards.sarTotalRecaudado)} sarIcono="📈" sarColor="var(--sar-success)"  />
                <SarTarjetaResumen sarTitulo="Total gastado"     sarValor={sarFormatoMoneda(sarCards.sarTotalGastado)}   sarIcono="💸" sarColor="var(--sar-danger)"   />
                <SarTarjetaResumen sarTitulo="Cartera pendiente" sarValor={sarFormatoMoneda(sarCards.sarCarteraPend)}    sarIcono="⏳" sarColor="var(--sar-warning)"  />
                <SarTarjetaResumen sarTitulo="Créditos en mora"  sarValor={sarCards.sarEnMora}                          sarIcono="⚠️" sarColor="var(--sar-warning)"  />
                <SarTarjetaResumen sarTitulo="Flujo de caja"     sarValor={sarFormatoMoneda(sarCards.sarFlujoCaja)}      sarIcono="💵" sarColor={sarCards.sarFlujoCaja >= 0 ? "var(--sar-success)" : "var(--sar-danger)"} />
            </div>

            {/* Gráficas */}
            <div className="sar-reportes-graficas">

                {/* Gráfica de barras: resumen financiero */}
                <div className="sar-grafica-panel">
                    <h3 className="sar-grafica-titulo">Resumen Financiero</h3>
                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={sarBarras} margin={{ top: 5, right: 10, bottom: 5, left: 10 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis dataKey="nombre" fontSize={12} />
                            <YAxis tickFormatter={sarFmtEje} fontSize={11} width={65} />
                            <Tooltip formatter={(v) => [sarFormatoMoneda(v), "Valor"]} />
                            <Bar dataKey="valor" fill="#1a73e8" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Gráfica de torta: estado de préstamos */}
                <div className="sar-grafica-panel">
                    <h3 className="sar-grafica-titulo">Estado de Préstamos</h3>
                    <ResponsiveContainer width="100%" height={240}>
                        <PieChart>
                            <Pie
                                data={sarTorta}
                                dataKey="valor"
                                nameKey="nombre"
                                cx="50%" cy="50%"
                                outerRadius={85}
                                label={({ nombre, valor }) => valor > 0 ? `${nombre}: ${valor}` : ""}
                            >
                                {sarTorta.map((entry, index) => (
                                    <Cell key={index} fill={SAR_COLORES_TORTA[index]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

            </div>

            {/* Últimos movimientos */}
            <h3 className="sar-reportes-subtitulo">Últimos movimientos</h3>
            <SarTabla sarColumnas={SAR_COLUMNAS_MOV} sarDatos={sarUltMov} />
        </div>
    )
}
export default SarReportesPage
