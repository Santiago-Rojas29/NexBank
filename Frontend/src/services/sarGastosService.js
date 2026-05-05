import axios from "axios"
import { SAR_URL_BASE } from "../constants/sarConstantes"

const sarH = () => ({ headers: { sartoken: localStorage.getItem("sarToken") } })

export const sarObtenerGastos    = async ()        => (await axios.get(`${SAR_URL_BASE}/gastos/listar`, sarH())).data[0]
export const sarCrearGasto       = async (sarData) => (await axios.post(`${SAR_URL_BASE}/gastos/crear`, sarData, sarH())).data
export const sarActualizarGasto  = async (sarId, sarData) => (await axios.put(`${SAR_URL_BASE}/gastos/actualizar/${sarId}`, sarData, sarH())).data
export const sarEliminarGasto    = async (sarId)   => (await axios.delete(`${SAR_URL_BASE}/gastos/eliminar/${sarId}`, sarH())).data
