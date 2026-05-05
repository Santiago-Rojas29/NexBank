import express from "express"
import { sarCrearMovimiento, sarListarMovimiento, sarListarMovimientoId, sarActualizarMovimiento, sarEliminarMovimiento } from "../controllers/sarControllerMovimientos.js"

const sarRutaMovimientos = express.Router()

sarRutaMovimientos.post('/crear', sarCrearMovimiento)
sarRutaMovimientos.get('/listar', sarListarMovimiento)
sarRutaMovimientos.get('/listar/:id_movimiento', sarListarMovimientoId)
sarRutaMovimientos.put('/actualizar/:id_movimiento', sarActualizarMovimiento)
sarRutaMovimientos.delete('/eliminar/:id_movimiento', sarEliminarMovimiento)

export default sarRutaMovimientos
