export const sarFormatoFecha = (sarFecha) => {
    if (!sarFecha) return '-'
    return new Date(sarFecha).toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: 'numeric' })
}

export const sarFechaInput = (sarFecha) => {
    if (!sarFecha) return ''

    const sarD = new Date(sarFecha + 'T00:00:00')
    const yyyy = sarD.getFullYear()
    const mm   = String(sarD.getMonth() + 1).padStart(2, '0')
    const dd   = String(sarD.getDate()).padStart(2, '0')
    return `${yyyy}-${mm}-${dd}`
}
