import axios from "axios"
import { SAR_URL_BASE } from "../constants/sarConstantes"
import { sarCrearMovimiento } from "./sarMovimientosService"
import { sarCalcularValorFuturo, sarCalcularValorCuota, sarGenerarFechasCuotas } from "../utils/sarCalcularCuotas"

const sarH = () => ({ headers: { sartoken: localStorage.getItem("sarToken") } })

export const sarObtenerPrestamos   = async ()        => (await axios.get(`${SAR_URL_BASE}/prestamos/listar`, sarH())).data[0]
export const sarActualizarPrestamo = async (sarId, sarData) => (await axios.put(`${SAR_URL_BASE}/prestamos/actualizar/${sarId}`, sarData, sarH())).data
export const sarEliminarPrestamo   = async (sarId)   => (await axios.delete(`${SAR_URL_BASE}/prestamos/eliminar/${sarId}`, sarH())).data

export const sarCrearPrestamoCompleto = async (sarDatos) => {
    const { fecha_prestamo, valor_prestamo, interes, tiempo, tipo, persona, fiador, ficha, sociedad } = sarDatos

    const sarValorFuturo = sarCalcularValorFuturo(valor_prestamo, interes, tiempo)
    const sarValorCuota  = sarCalcularValorCuota(valor_prestamo, interes, tiempo)

    const sarMovResp = await sarCrearMovimiento({
        fecha: fecha_prestamo, sociedad,
        valor: valor_prestamo, caja: valor_prestamo,
        tipo: 'egreso', estado: 'confirmado'
    })
    const sarIdMov = sarMovResp[0].insertId

    const sarPrestamoResp = await axios.post(`${SAR_URL_BASE}/prestamos/crear`, {
        ficha, fecha_prestamo, interes, tiempo,
        valor_prestamo, valor_futuro: sarValorFuturo.toFixed(2),
        tipo, persona, movimiento: sarIdMov,
        fiador: fiador || null, estado: 'activo'
    }, sarH())
    const sarIdPrestamo = sarPrestamoResp.data[0].insertId

    const sarFechas = sarGenerarFechasCuotas(fecha_prestamo, tiempo)
    for (let i = 0; i < parseInt(tiempo); i++) {
        await axios.post(`${SAR_URL_BASE}/cuotas/crear`, {
            fecha_pago: sarFechas[i], fecha_recaudo: null,
            nro_cuota: i + 1, valor: sarValorCuota.toFixed(2),
            tipo: 'capital', prestamo: sarIdPrestamo,
            estado: 'pendiente', movimiento: null
        }, sarH())
    }
    return sarIdPrestamo
}
