import { sarConectarDb } from "../conexiondb/sarConexionDb.js";

export const sarCrearMovimiento = async (req, resp) => {
    try {
        const { fecha, sociedad, valor, caja, tipo, estado } = req.body
        const sarSql = "INSERT INTO movimientos (fecha, sociedad, valor, caja, tipo, estado) VALUES (?, ?, ?, ?, ?, ?)"
        const sarResultado = await sarConectarDb.query(sarSql, [fecha, sociedad, valor, caja, tipo, estado])

        if (tipo === 'ingreso') {
            await sarConectarDb.query("UPDATE sociedades SET caja = caja + ? WHERE id_sociedad = ?", [valor, sociedad])
        } else if (tipo === 'egreso') {
            await sarConectarDb.query("UPDATE sociedades SET caja = caja - ? WHERE id_sociedad = ?", [valor, sociedad])
        }

        resp.status(200).json(sarResultado)
    } catch (err) {
        resp.status(500).json({ error: err.message })
    }
}

export const sarListarMovimiento = async (req, resp) => {
    const sarSql = "SELECT * FROM movimientos"
    const sarResultado = await sarConectarDb.query(sarSql)
    resp.status(200).json(sarResultado)
}

export const sarListarMovimientoId = async (req, resp) => {
    const { id_movimiento } = req.params
    const sarSql = "SELECT * FROM movimientos WHERE id_movimiento = ?"
    const sarResultado = await sarConectarDb.query(sarSql, [id_movimiento])
    resp.status(200).json(sarResultado)
}

export const sarActualizarMovimiento = async (req, resp) => {
    const { id_movimiento } = req.params
    const { fecha, sociedad, valor, caja, tipo, estado } = req.body
    const sarSql = "UPDATE movimientos SET fecha = ?, sociedad = ?, valor = ?, caja = ?, tipo = ?, estado = ? WHERE id_movimiento = ?"
    const sarResultado = await sarConectarDb.query(sarSql, [fecha, sociedad, valor, caja, tipo, estado, id_movimiento])
    resp.status(200).json(sarResultado)
}

export const sarEliminarMovimiento = async (req, resp) => {
    const { id_movimiento } = req.params
    const sarSql = "DELETE FROM movimientos WHERE id_movimiento = ?"
    const sarResultado = await sarConectarDb.query(sarSql, [id_movimiento])
    resp.status(200).json(sarResultado)
}
