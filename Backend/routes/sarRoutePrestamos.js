import express from "express"
import { sarCrearPrestamo, sarListarPrestamo, sarListarPrestamoId, sarActualizarPrestamo, sarEliminarPrestamo } from "../controllers/sarControllerPrestamos.js"

const sarRutaPrestamos = express.Router()

sarRutaPrestamos.post('/crear', sarCrearPrestamo)
sarRutaPrestamos.get('/listar', sarListarPrestamo)
sarRutaPrestamos.get('/listar/:id_prestamo', sarListarPrestamoId)
sarRutaPrestamos.put('/actualizar/:id_prestamo', sarActualizarPrestamo)
sarRutaPrestamos.delete('/eliminar/:id_prestamo', sarEliminarPrestamo)

export default sarRutaPrestamos
