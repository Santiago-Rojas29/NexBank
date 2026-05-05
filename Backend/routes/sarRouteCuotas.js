import express from "express"
import { sarCrearCuota, sarListarCuota, sarListarCuotaId, sarActualizarCuota, sarEliminarCuota } from "../controllers/sarControllerCuotas.js"

const sarRutaCuotas = express.Router()

sarRutaCuotas.post('/crear', sarCrearCuota)
sarRutaCuotas.get('/listar', sarListarCuota)
sarRutaCuotas.get('/listar/:id_cuota', sarListarCuotaId)
sarRutaCuotas.put('/actualizar/:id_cuota', sarActualizarCuota)
sarRutaCuotas.delete('/eliminar/:id_cuota', sarEliminarCuota)

export default sarRutaCuotas
