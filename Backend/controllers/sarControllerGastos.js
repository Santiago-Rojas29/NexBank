import { sarConectarDb } from "../conexiondb/sarConexionDb.js";

export const sarCrearGasto = async (req, resp) => {
    const { fecha, detalle, valor, movimiento, estado } = req.body
    const sarSql = "INSERT INTO gastos (fecha, detalle, valor, movimiento, estado) VALUES (?, ?, ?, ?, ?)"
    const sarResultado = await sarConectarDb.query(sarSql, [fecha, detalle, valor, movimiento, estado])
    resp.status(200).json(sarResultado)
}

export const sarListarGasto = async (req, resp) => {
    const sarSql = "SELECT * FROM gastos"
    const sarResultado = await sarConectarDb.query(sarSql)
    resp.status(200).json(sarResultado)
}

export const sarListarGastoId = async (req, resp) => {
    const { id_gasto } = req.params
    const sarSql = "SELECT * FROM gastos WHERE id_gasto = ?"
    const sarResultado = await sarConectarDb.query(sarSql, [id_gasto])
    resp.status(200).json(sarResultado)
}

export const sarActualizarGasto = async (req, resp) => {
    const { id_gasto } = req.params
    const { fecha, detalle, valor, movimiento, estado } = req.body
    const sarSql = "UPDATE gastos SET fecha = ?, detalle = ?, valor = ?, movimiento = ?, estado = ? WHERE id_gasto = ?"
    const sarResultado = await sarConectarDb.query(sarSql, [fecha, detalle, valor, movimiento, estado, id_gasto])
    resp.status(200).json(sarResultado)
}

export const sarEliminarGasto = async (req, resp) => {
    const { id_gasto } = req.params
    const sarSql = "DELETE FROM gastos WHERE id_gasto = ?"
    const sarResultado = await sarConectarDb.query(sarSql, [id_gasto])
    resp.status(200).json(sarResultado)
}
