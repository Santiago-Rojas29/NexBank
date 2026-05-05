import axios from "axios"
import { SAR_URL_BASE } from "../constants/sarConstantes"

const sarH = () => ({ headers: { sartoken: localStorage.getItem("sarToken") } })

export const sarObtenerSociedades   = async ()        => (await axios.get(`${SAR_URL_BASE}/sociedades/listar`, sarH())).data[0]
export const sarCrearSociedad       = async (sarData) => (await axios.post(`${SAR_URL_BASE}/sociedades/crear`, sarData, sarH())).data
export const sarActualizarSociedad  = async (sarId, sarData) => (await axios.put(`${SAR_URL_BASE}/sociedades/actualizar/${sarId}`, sarData, sarH())).data
export const sarEliminarSociedad    = async (sarId)   => (await axios.delete(`${SAR_URL_BASE}/sociedades/eliminar/${sarId}`, sarH())).data
