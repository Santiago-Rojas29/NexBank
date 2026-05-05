import axios from "axios"
import { SAR_URL_BASE } from "../constants/sarConstantes"

const sarH = () => ({ headers: { sartoken: localStorage.getItem("sarToken") } })

export const sarObtenerMovimientos   = async ()        => (await axios.get(`${SAR_URL_BASE}/movimientos/listar`, sarH())).data[0]
export const sarCrearMovimiento      = async (sarData) => (await axios.post(`${SAR_URL_BASE}/movimientos/crear`, sarData, sarH())).data
export const sarActualizarMovimiento = async (sarId, sarData) => (await axios.put(`${SAR_URL_BASE}/movimientos/actualizar/${sarId}`, sarData, sarH())).data
export const sarEliminarMovimiento   = async (sarId)   => (await axios.delete(`${SAR_URL_BASE}/movimientos/eliminar/${sarId}`, sarH())).data
