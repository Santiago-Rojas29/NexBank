import axios from "axios"
import { SAR_URL_BASE } from "../constants/sarConstantes"

export const sarIniciarSesion = async (sarIdentificacion, sarPassword) => {
    const sarRespuesta = await axios.post(`${SAR_URL_BASE}/auth/entrar`, {
        identificacion: sarIdentificacion,
        password:       sarPassword
    })
    return sarRespuesta.data
}

export const sarCerrarSesion = async (sarToken) => {
    await axios.post(`${SAR_URL_BASE}/auth/salir`, {}, {
        headers: { sartoken: sarToken }
    })
}