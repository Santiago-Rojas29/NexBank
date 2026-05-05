import express from "express"
import { sarCrearPersona, sarListarPersona, sarListarPersonaId, sarActualizarPersona, sarEliminarPersona } from "../controllers/sarControllerPersonas.js"

const sarRutaPersonas = express.Router()

sarRutaPersonas.post('/crear', sarCrearPersona)
sarRutaPersonas.get('/listar', sarListarPersona)
sarRutaPersonas.get('/listar/:id_persona', sarListarPersonaId)
sarRutaPersonas.put('/actualizar/:id_persona', sarActualizarPersona)
sarRutaPersonas.delete('/eliminar/:id_persona', sarEliminarPersona)

export default sarRutaPersonas
