import { sarConectarDb } from "../conexiondb/sarConexionDb.js";

export const sarCrearSociedad = async (req, resp) => {
    const { sociedad, caja } = req.body
    const sarSql = "INSERT INTO sociedades (sociedad, caja) VALUES (?, ?)"
    const sarResultado = await sarConectarDb.query(sarSql, [sociedad, caja])
    resp.status(200).json(sarResultado)
}

export const sarListarSociedad = async (req, resp) => {
    const sarSql = "SELECT * FROM sociedades"
    const sarResultado = await sarConectarDb.query(sarSql)
    resp.status(200).json(sarResultado)
}

export const sarListarSociedadId = async (req, resp) => {
    const { id_sociedad } = req.params
    const sarSql = "SELECT * FROM sociedades WHERE id_sociedad = ?"
    const sarResultado = await sarConectarDb.query(sarSql, [id_sociedad])
    resp.status(200).json(sarResultado)
}

export const sarActualizarSociedad = async (req, resp) => {
    const { id_sociedad } = req.params
    const { sociedad, caja } = req.body
    const sarSql = "UPDATE sociedades SET sociedad = ?, caja = ? WHERE id_sociedad = ?"
    const sarResultado = await sarConectarDb.query(sarSql, [sociedad, caja, id_sociedad])
    resp.status(200).json(sarResultado)
}

export const sarEliminarSociedad = async (req, resp) => {
    const { id_sociedad } = req.params
    const sarSql = "DELETE FROM sociedades WHERE id_sociedad = ?"
    const sarResultado = await sarConectarDb.query(sarSql, [id_sociedad])
    resp.status(200).json(sarResultado)
}
