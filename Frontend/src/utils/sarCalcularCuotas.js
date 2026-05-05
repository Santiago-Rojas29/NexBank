export const sarCalcularValorFuturo = (sarCapital, sarInteres, sarTiempo) => {
    return parseFloat(sarCapital) * (1 + (parseFloat(sarInteres) / 100) * parseInt(sarTiempo))
}

export const sarCalcularValorCuota = (sarCapital, sarInteres, sarTiempo) => {
    return sarCalcularValorFuturo(sarCapital, sarInteres, sarTiempo) / parseInt(sarTiempo)
}

// Genera fechas mensuales. Usa partes de la fecha para evitar problemas de zona horaria.
export const sarGenerarFechasCuotas = (sarFechaInicio, sarNumCuotas) => {
    const sarFechas = []
    const [anio, mes, dia] = sarFechaInicio.split('-').map(Number)

    for (let i = 1; i <= parseInt(sarNumCuotas); i++) {
        const totalMes  = mes - 1 + i                  // índice 0
        const nuevoAnio = anio + Math.floor(totalMes / 12)
        const nuevoMes  = (totalMes % 12) + 1          // índice 1-12
        const diasEnMes = new Date(nuevoAnio, nuevoMes, 0).getDate()
        const nuevoDia  = Math.min(dia, diasEnMes)     // evita overflow (ej: ene 31 → feb 28)
        sarFechas.push(
            `${nuevoAnio}-${String(nuevoMes).padStart(2, '0')}-${String(nuevoDia).padStart(2, '0')}`
        )
    }
    return sarFechas
}

