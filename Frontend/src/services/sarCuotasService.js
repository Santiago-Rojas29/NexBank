import axios from "axios"
import { SAR_URL_BASE } from "../constants/sarConstantes"
import { sarCrearMovimiento } from "./sarMovimientosService"

const sarH = () => ({ headers: { sartoken: localStorage.getItem("sarToken") } })

export const sarObtenerCuotas   = async ()        => (await axios.get(`${SAR_URL_BASE}/cuotas/listar`, sarH())).data[0]
export const sarCrearCuota      = async (sarData) => (await axios.post(`${SAR_URL_BASE}/cuotas/crear`, sarData, sarH())).data
export const sarActualizarCuota = async (sarId, sarData) => (await axios.put(`${SAR_URL_BASE}/cuotas/actualizar/${sarId}`, sarData, sarH())).data
export const sarEliminarCuota   = async (sarId)   => (await axios.delete(`${SAR_URL_BASE}/cuotas/eliminar/${sarId}`, sarH())).data

const sarHoy = () => {
    const hoy = new Date()
    const yyyy = hoy.getFullYear()
    const mm   = String(hoy.getMonth() + 1).padStart(2, '0')
    const dd   = String(hoy.getDate()).padStart(2, '0')
    return `${yyyy}-${mm}-${dd}`
}

export const sarPagarCuota = async (sarCuota, sarIdSociedad) => {
    const sarMovResp = await sarCrearMovimiento({
        fecha:    sarHoy(),
        sociedad: sarIdSociedad,
        valor:    sarCuota.valor,
        caja:     sarCuota.valor,
        tipo:     'ingreso',
        estado:   'confirmado'
    })
    const sarIdMov = sarMovResp[0].insertId


    const sarFechaPago = sarCuota.fecha_pago
        ? String(sarCuota.fecha_pago).split('T')[0]
        : null

    await sarActualizarCuota(sarCuota.id_cuota, {
        fecha_pago:    sarFechaPago,
        fecha_recaudo: sarHoy(),
        nro_cuota:     sarCuota.nro_cuota,
        valor:         sarCuota.valor,
        tipo:          sarCuota.tipo,
        prestamo:      sarCuota.prestamo,
        estado:        'pagada',
        movimiento:    sarIdMov
    })
}

