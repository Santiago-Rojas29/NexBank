import express from "express"
import { sarCrearGasto, sarListarGasto, sarListarGastoId, sarActualizarGasto, sarEliminarGasto } from "../controllers/sarControllerGastos.js"

const sarRutaGastos = express.Router()

sarRutaGastos.post('/crear', sarCrearGasto)
sarRutaGastos.get('/listar', sarListarGasto)
sarRutaGastos.get('/listar/:id_gasto', sarListarGastoId)
sarRutaGastos.put('/actualizar/:id_gasto', sarActualizarGasto)
sarRutaGastos.delete('/eliminar/:id_gasto', sarEliminarGasto)

export default sarRutaGastos
