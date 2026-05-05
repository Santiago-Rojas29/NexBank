import { sarConectarDb } from "../conexiondb/sarConexionDb.js";
import { randomBytes } from "crypto";
import bcrypt from "bcryptjs";

export const sarLogin = async (req, resp) => {
    const { identificacion, password } = req.body

    const sarSql = "SELECT * FROM personas WHERE identificacion = ? AND estado = 'activo'"
    const [sarResultado] = await sarConectarDb.query(sarSql, [identificacion])

    if (sarResultado.length === 0) {
        return resp.status(401).json({ mensaje: "Credenciales incorrectas" })
    }

    const sarPersona = sarResultado[0]
    const sarPasswordValida = await bcrypt.compare(password, sarPersona.password)

    if (!sarPasswordValida) {
        return resp.status(401).json({ mensaje: "Credenciales incorrectas" })
    }

    const sarToken = randomBytes(32).toString('hex')

    await sarConectarDb.query(
        "UPDATE personas SET token = ? WHERE id_persona = ?",
        [sarToken, sarPersona.id_persona]
    )

    resp.status(200).json({
        sarToken,
        sarUsuario: {
            id_persona: sarPersona.id_persona,
            nombres: sarPersona.nombres,
            rol: sarPersona.rol
        }
    })
}

export const sarLogout = async (req, resp) => {
    const { id_persona } = req.sarPersona

    await sarConectarDb.query(
        "UPDATE personas SET token = NULL WHERE id_persona = ?",
        [id_persona]
    )

    resp.status(200).json({ mensaje: "Sesión cerrada correctamente" })
}
