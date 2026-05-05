import express from 'express'
import cors from 'cors'

const sarServidor = express()

sarServidor.use(express.json())
sarServidor.use(cors({
    origin: ["http://localhost:5173"],
    methods: ["GET","POST","PUT","DELETE"],
    credentials: true
}));

import sarRutaLogin from './routes/sarRouteLogin.js'
import sarRutaGastos from './routes/sarRouteGastos.js'
import sarRutaPersonas from './routes/sarRoutePersonas.js'
import sarRutaMovimientos from './routes/sarRouteMovimientos.js'
import sarRutaPrestamos from './routes/sarRoutePrestamos.js'
import sarRutaCuotas from './routes/sarRouteCuotas.js'
import sarRutaSociedades from './routes/sarRouteSociedades.js'
import { sarVerificarToken } from './middlewares/sarMiddlewareAuth.js'

sarServidor.use('/auth', sarRutaLogin)

sarServidor.use('/personas', sarRutaPersonas)

sarServidor.use('/gastos', sarVerificarToken, sarRutaGastos)
sarServidor.use('/movimientos', sarVerificarToken, sarRutaMovimientos)
sarServidor.use('/prestamos', sarVerificarToken, sarRutaPrestamos)
sarServidor.use('/cuotas', sarVerificarToken, sarRutaCuotas)
sarServidor.use('/sociedades', sarVerificarToken, sarRutaSociedades)

sarServidor.listen(3000, () => {
    console.log(`Servidor corriendo en el puerto 3000`)
})
