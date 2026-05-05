import { sarConectarDb } from "../conexiondb/sarConexionDb.js";
import bcrypt from "bcryptjs";

export const sarCrearPersona = async (req, resp) => {
    const { identificacion, nombres, direccion, telefono, clasificacion, rol, observacion, password, estado } = req.body
    const sarPasswordHash = await bcrypt.hash(password, 10)
    const sarSql = "INSERT INTO personas (identificacion, nombres, direccion, telefono, clasificacion, rol, observacion, password, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    const sarResultado = await sarConectarDb.query(sarSql, [identificacion, nombres, direccion, telefono, clasificacion, rol, observacion, sarPasswordHash, estado])
    resp.status(200).json(sarResultado)
}

export const sarListarPersona = async (req, resp) => {
    const sarSql = "SELECT * FROM personas"
    const sarResultado = await sarConectarDb.query(sarSql)
    resp.status(200).json(sarResultado)
}

export const sarListarPersonaId = async (req, resp) => {
    const { id_persona } = req.params
    const sarSql = "SELECT * FROM personas WHERE id_persona = ?"
    const sarResultado = await sarConectarDb.query(sarSql, [id_persona])
    resp.status(200).json(sarResultado)
}

export const sarActualizarPersona = async (req, resp) => {
    try {
        const { id_persona } = req.params
        const { identificacion, nombres, direccion, telefono, clasificacion, rol, observacion, estado, password } = req.body

        if (password) {
            const sarHash = await bcrypt.hash(password, 10)
            const sarSql = "UPDATE personas SET identificacion = ?, nombres = ?, direccion = ?, telefono = ?, clasificacion = ?, rol = ?, observacion = ?, estado = ?, password = ? WHERE id_persona = ?"
            const sarResultado = await sarConectarDb.query(sarSql, [identificacion, nombres, direccion, telefono, clasificacion, rol, observacion, estado, sarHash, id_persona])
            return resp.status(200).json(sarResultado)
        }

        const sarSql = "UPDATE personas SET identificacion = ?, nombres = ?, direccion = ?, telefono = ?, clasificacion = ?, rol = ?, observacion = ?, estado = ? WHERE id_persona = ?"
        const sarResultado = await sarConectarDb.query(sarSql, [identificacion, nombres, direccion, telefono, clasificacion, rol, observacion, estado, id_persona])
        resp.status(200).json(sarResultado)
    } catch (err) {
        resp.status(500).json({ error: err.message })
    }
}

export const sarEliminarPersona = async (req, resp) => {
    const { id_persona } = req.params
    const sarSql = "DELETE FROM personas WHERE id_persona = ?"
    const sarResultado = await sarConectarDb.query(sarSql, [id_persona])
    resp.status(200).json(sarResultado)
}
