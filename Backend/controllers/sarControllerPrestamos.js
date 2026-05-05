import { sarConectarDb } from "../conexiondb/sarConexionDb.js";

// Extrae YYYY-MM-DD de una fecha ISO (MySQL no acepta el formato con T y Z)
const sarFechaCorta = (f) => f ? String(f).split('T')[0] : null

export const sarCrearPrestamo = async (req, resp) => {
    try {
        const { ficha, fecha_prestamo, interes, tiempo, valor_prestamo, valor_futuro, tipo, persona, movimiento, fiador, estado } = req.body
        const sarSql = "INSERT INTO prestamos (ficha, fecha_prestamo, interes, tiempo, valor_prestamo, valor_futuro, tipo, persona, movimiento, fiador, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        const sarResultado = await sarConectarDb.query(sarSql, [ficha, sarFechaCorta(fecha_prestamo), interes, tiempo, valor_prestamo, valor_futuro, tipo, persona, movimiento, fiador, estado])
        resp.status(200).json(sarResultado)
    } catch (err) {
        resp.status(500).json({ error: err.message })
    }
}

export const sarListarPrestamo = async (req, resp) => {
    try {
        const sarSql = "SELECT * FROM prestamos"
        const sarResultado = await sarConectarDb.query(sarSql)
        resp.status(200).json(sarResultado)
    } catch (err) {
        resp.status(500).json({ error: err.message })
    }
}

export const sarListarPrestamoId = async (req, resp) => {
    try {
        const { id_prestamo } = req.params
        const sarSql = "SELECT * FROM prestamos WHERE id_prestamo = ?"
        const sarResultado = await sarConectarDb.query(sarSql, [id_prestamo])
        resp.status(200).json(sarResultado)
    } catch (err) {
        resp.status(500).json({ error: err.message })
    }
}

export const sarActualizarPrestamo = async (req, resp) => {
    try {
        const { id_prestamo } = req.params
        const { ficha, fecha_prestamo, interes, tiempo, valor_prestamo, valor_futuro, tipo, persona, movimiento, fiador, estado } = req.body
        const sarSql = "UPDATE prestamos SET ficha = ?, fecha_prestamo = ?, interes = ?, tiempo = ?, valor_prestamo = ?, valor_futuro = ?, tipo = ?, persona = ?, movimiento = ?, fiador = ?, estado = ? WHERE id_prestamo = ?"
        const sarResultado = await sarConectarDb.query(sarSql, [ficha, sarFechaCorta(fecha_prestamo), interes, tiempo, valor_prestamo, valor_futuro, tipo, persona, movimiento, fiador, estado, id_prestamo])
        resp.status(200).json(sarResultado)
    } catch (err) {
        resp.status(500).json({ error: err.message })
    }
}

export const sarEliminarPrestamo = async (req, resp) => {
    try {
        const { id_prestamo } = req.params
        const sarSql = "DELETE FROM prestamos WHERE id_prestamo = ?"
        const sarResultado = await sarConectarDb.query(sarSql, [id_prestamo])
        resp.status(200).json(sarResultado)
    } catch (err) {
        resp.status(500).json({ error: err.message })
    }
}
