import { useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import SarTabla from "../../../components/organisms/sarTabla/sarTabla"
import SarFormPrestamo from "../../../components/organisms/sarFormPrestamo/sarFormPrestamo"
import SarModalConfirmar from "../../../components/organisms/sarModalConfirmar/sarModalConfirmar"
import SarFilaBusqueda from "../../../components/molecules/sarFilaBusqueda/sarFilaBusqueda"
import SarButton from "../../../components/atoms/sarButton/sarButton"
import SarSpinner from "../../../components/atoms/sarSpinner/sarSpinner"
import SarMensajeAlerta from "../../../components/molecules/sarMensajeAlerta/sarMensajeAlerta"
import sarUseFetch from "../../../hooks/sarUseFetch"
import { sarObtenerPrestamos, sarEliminarPrestamo, sarActualizarPrestamo } from "../../../services/sarPrestamosService"
import { sarObtenerPersonas } from "../../../services/sarPersonasService"
import { sarFormatoMoneda } from "../../../utils/sarFormatoMoneda"
import { sarFormatoFecha } from "../../../utils/sarFormatoFecha"

const SAR_COLUMNAS = [
    { sarNombre: "Ficha",        sarClave: "ficha"        },
    { sarNombre: "Fecha",        sarClave: "sarFechaFmt"  },
    { sarNombre: "Monto",        sarClave: "sarMontoFmt"  },
    { sarNombre: "Interés",      sarClave: "interes"      },
    { sarNombre: "Plazo",        sarClave: "sarPlazoFmt"  },
    { sarNombre: "Valor futuro", sarClave: "sarFuturoFmt" },
    { sarNombre: "Estado",       sarClave: "estado", sarEsBadge: true },
]

function SarPrestamosPage() {
    const sarNavegar                = useNavigate()
    const [sarParams]               = useSearchParams()
    const sarPersonaId              = sarParams.get("persona") ? parseInt(sarParams.get("persona")) : null

    const { sarDatos, sarCargando, sarError, sarRecargar } = sarUseFetch(sarObtenerPrestamos)
    const { sarDatos: sarPersonas }                        = sarUseFetch(sarObtenerPersonas)
    const [sarBusqueda,    setSarBusqueda]    = useState("")
    const [sarFormVisible, setSarFormVisible] = useState(false)
    const [sarModal,       setSarModal]       = useState(null)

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

    // Alterna el estado entre activo y en_mora. Usa los datos originales (sarDatos)
    // para evitar enviar fechas en formato ISO con T y Z al backend.
    const sarToggleEstado = (sarFila) => {
        const sarOriginal = sarDatos.find(p => p.id_prestamo === sarFila.id_prestamo)
        if (!sarOriginal) return
        sarActualizarPrestamo(sarOriginal.id_prestamo, {
            ficha:          sarOriginal.ficha,
            fecha_prestamo: sarOriginal.fecha_prestamo,
            interes:        sarOriginal.interes,
            tiempo:         sarOriginal.tiempo,
            valor_prestamo: sarOriginal.valor_prestamo,
            valor_futuro:   sarOriginal.valor_futuro,
            tipo:           sarOriginal.tipo,
            persona:        sarOriginal.persona,
            movimiento:     sarOriginal.movimiento,
            fiador:         sarOriginal.fiador,
            estado:         sarOriginal.estado === 'activo' ? 'en_mora' : 'activo',
        }).then(sarRecargar)
    }

    if (sarFormVisible) return (
        <div className="sar-pagina">
            <SarFormPrestamo
                sarOnGuardar={() => { setSarFormVisible(false); sarRecargar() }}
                sarOnCancelar={() => setSarFormVisible(false)}
            />
        </div>
    )

    return (
        <div className="sar-pagina">
            <div className="sar-pagina-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {sarPersonaId && (
                        <button
                            className="sar-btn-volver"
                            onClick={() => sarNavegar('/admin/personas')}
                        >
                            ← Volver
                        </button>
                    )}
                    <h2>
                        {sarNombrePersona ? `Préstamos — ${sarNombrePersona}` : "Préstamos"}
                    </h2>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                    <SarFilaBusqueda sarValor={sarBusqueda} sarOnChange={e => setSarBusqueda(e.target.value)} sarPlaceholder="Buscar ficha..." />
                    {!sarPersonaId && (
                        <SarButton sarTexto="+ Nuevo Préstamo" sarOnClick={() => setSarFormVisible(true)} />
                    )}
                </div>
            </div>
            {sarCargando && <SarSpinner />}
            {sarError && <SarMensajeAlerta sarMensaje={sarError} sarTipo="error" />}
            <SarTabla
                sarColumnas={SAR_COLUMNAS}
                sarDatos={sarFiltrados}
                sarOnEditar={sarToggleEstado}
                sarOnEliminar={sarFila => setSarModal(sarFila)}
                sarAccionExtra={{
                    sarTexto: '📋 Ver cuotas',
                    sarOnClick: sarFila => sarNavegar(`/admin/cuotas?prestamo=${sarFila.id_prestamo}`)
                }}
            />
            {sarModal && (
                <SarModalConfirmar
                    sarMensaje={`¿Eliminar préstamo ${sarModal.ficha}?`}
                    sarOnConfirmar={async () => { await sarEliminarPrestamo(sarModal.id_prestamo); setSarModal(null); sarRecargar() }}
                    sarOnCancelar={() => setSarModal(null)}
                />
            )}
        </div>
    )
}
export default SarPrestamosPage
