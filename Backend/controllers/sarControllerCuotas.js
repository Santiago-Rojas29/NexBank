import { sarConectarDb } from "../conexiondb/sarConexionDb.js";

export const sarCrearCuota = async (req, resp) => {
    try {
        const { fecha_pago, fecha_recaudo, nro_cuota, valor, tipo, prestamo, estado, movimiento } = req.body
        const sarSql = "INSERT INTO cuotas (fecha_pago, fecha_recaudo, nro_cuota, valor, tipo, prestamo, estado, movimiento) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        const sarResultado = await sarConectarDb.query(sarSql, [fecha_pago, fecha_recaudo, nro_cuota, valor, tipo, prestamo, estado, movimiento])
        resp.status(200).json(sarResultado)
    } catch (err) {
        resp.status(500).json({ error: err.message })
    }
}

export const sarListarCuota = async (req, resp) => {
    try {
        const sarSql = "SELECT * FROM cuotas"
        const sarResultado = await sarConectarDb.query(sarSql)
        resp.status(200).json(sarResultado)
    } catch (err) {
        resp.status(500).json({ error: err.message })
    }
}

export const sarListarCuotaId = async (req, resp) => {
    try {
        const { id_cuota } = req.params
        const sarSql = "SELECT * FROM cuotas WHERE id_cuota = ?"
        const sarResultado = await sarConectarDb.query(sarSql, [id_cuota])
        resp.status(200).json(sarResultado)
    } catch (err) {
        resp.status(500).json({ error: err.message })
    }
}

export const sarActualizarCuota = async (req, resp) => {
    try {
        const { id_cuota } = req.params
        const { fecha_pago, fecha_recaudo, nro_cuota, valor, tipo, prestamo, estado, movimiento } = req.body
        const sarSql = "UPDATE cuotas SET fecha_pago = ?, fecha_recaudo = ?, nro_cuota = ?, valor = ?, tipo = ?, prestamo = ?, estado = ?, movimiento = ? WHERE id_cuota = ?"
        const sarResultado = await sarConectarDb.query(sarSql, [fecha_pago, fecha_recaudo, nro_cuota, valor, tipo, prestamo, estado, movimiento, id_cuota])
        resp.status(200).json(sarResultado)
    } catch (err) {
        resp.status(500).json({ error: err.message })
    }
}

export const sarEliminarCuota = async (req, resp) => {
    try {
        const { id_cuota } = req.params
        const sarSql = "DELETE FROM cuotas WHERE id_cuota = ?"
        const sarResultado = await sarConectarDb.query(sarSql, [id_cuota])
        resp.status(200).json(sarResultado)
    } catch (err) {
        resp.status(500).json({ error: err.message })
    }
}
