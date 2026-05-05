import axios from "axios"
import { SAR_URL_BASE } from "../constants/sarConstantes"

const sarH = () => ({ headers: { sartoken: localStorage.getItem("sarToken") } })

export const sarObtenerPersonas    = async ()        => (await axios.get(`${SAR_URL_BASE}/personas/listar`, sarH())).data[0]
export const sarObtenerPersonaId   = async (sarId)   => (await axios.get(`${SAR_URL_BASE}/personas/listar/${sarId}`, sarH())).data[0]
export const sarCrearPersona       = async (sarData) => (await axios.post(`${SAR_URL_BASE}/personas/crear`, sarData)).data
export const sarActualizarPersona  = async (sarId, sarData) => (await axios.put(`${SAR_URL_BASE}/personas/actualizar/${sarId}`, sarData, sarH())).data
export const sarEliminarPersona    = async (sarId)   => (await axios.delete(`${SAR_URL_BASE}/personas/eliminar/${sarId}`, sarH())).data
