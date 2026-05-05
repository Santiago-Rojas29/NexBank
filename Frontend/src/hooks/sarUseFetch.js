import { useState, useEffect, useCallback } from "react"

function sarUseFetch(sarFuncion) {
    const [sarDatos,    setSarDatos]    = useState([])
    const [sarCargando, setSarCargando] = useState(true)
    const [sarError,    setSarError]    = useState("")

    const sarCargar = useCallback(async () => {
        try {
            setSarCargando(true)
            setSarError("")
            const sarRes = await sarFuncion()
            setSarDatos(sarRes || [])
        } catch {
            setSarError("Error al cargar los datos")
        } finally {
            setSarCargando(false)
        }
    }, [])

    useEffect(() => { sarCargar() }, [sarCargar])

    return { sarDatos, sarCargando, sarError, sarRecargar: sarCargar }
}

export default sarUseFetch
