import { sarConectarDb } from "../conexiondb/sarConexionDb.js";

export const sarVerificarToken = async (req, resp, next) => {
    const sarToken = req.headers['sartoken']

    if (!sarToken) {
        return resp.status(401).json({ mensaje: "Token requerido" })
    }

    const sarSql = "SELECT * FROM personas WHERE token = ? AND estado = 'activo'"
    const [sarResultado] = await sarConectarDb.query(sarSql, [sarToken])

    if (sarResultado.length === 0) {
        return resp.status(401).json({ mensaje: "Token inválido o sesión expirada" })
    }

    req.sarPersona = sarResultado[0]
    next()
}
