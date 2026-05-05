export const sarFormatoMoneda = (sarValor) => {
    if (sarValor === null || sarValor === undefined) return '-'
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(sarValor)
}
