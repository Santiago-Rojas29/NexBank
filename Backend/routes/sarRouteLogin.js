import express from "express"
import { sarLogin, sarLogout } from "../controllers/sarControllerLogin.js"
import { sarVerificarToken } from "../middlewares/sarMiddlewareAuth.js"

const sarRutaLogin = express.Router()

sarRutaLogin.post('/entrar', sarLogin)
sarRutaLogin.post('/salir', sarVerificarToken, sarLogout)

export default sarRutaLogin
