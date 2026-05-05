import express from "express"
import { sarCrearSociedad, sarListarSociedad, sarListarSociedadId, sarActualizarSociedad, sarEliminarSociedad } from "../controllers/sarControllerSociedades.js"

const sarRutaSociedades = express.Router()

sarRutaSociedades.post('/crear', sarCrearSociedad)
sarRutaSociedades.get('/listar', sarListarSociedad)
sarRutaSociedades.get('/listar/:id_sociedad', sarListarSociedadId)
sarRutaSociedades.put('/actualizar/:id_sociedad', sarActualizarSociedad)
sarRutaSociedades.delete('/eliminar/:id_sociedad', sarEliminarSociedad)

export default sarRutaSociedades
