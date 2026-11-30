/**
 * Panel de Gestión ADP - Resultados oficiales por año (metas medidas con datos de cierre)
 * Convenio de Desempeño Director - CEIA 2026-2030
 *
 * Las metas de Resultados (13 a 16) no se avanzan a mano: se cierran con las actas
 * finales y los informes SIGE. Al cargar la app, estos resultados fijan el estado
 * y el avance de cada meta medida, aunque Google Sheets o el navegador guarden otro valor.
 * Se leen siempre desde este archivo (no se pierden al sincronizar).
 *
 * Avance = porcentaje logrado del indicador anual (100 si se cumple).
 * Fuente 2026: 9 actas de calificaciones finales + 4 informes de Rendimiento Escolar SIGE (30-11-2026).
 */

const RESULTADOS_OFICIALES = {
    'meta-13': {
        anio: 2026,
        fechaCierre: '2026-11-30',
        estado: 'lograda',
        avance: 100,
        indicadores: [
            { nombre: 'Matrícula', meta: '≥ 136 estudiantes', resultado: '137 (matrícula final de actas)', cumple: true },
            { nombre: 'Asistencia', meta: '≥ 60%', resultado: '61,5%', cumple: true }
        ],
        nota: 'Cumple sin holgura: 1 estudiante sobre la matrícula exigida. Asistencia calculada como promedio simple de los 137 estudiantes con matrícula final; confirmar con la asistencia oficial SIGE ponderada por días.'
    },
    'meta-14': {
        anio: 2026,
        fechaCierre: '2026-11-30',
        estado: 'no-lograda',
        avance: 63,
        indicadores: [
            { nombre: 'Promoción', meta: '≥ 64,3%', resultado: '63,5% (87 de 137)', cumple: false },
            { nombre: 'Repitencia', meta: '≤ 10%', resultado: '36,5% (50 de 137)', cumple: false }
        ],
        nota: 'Faltaron 2 promovidos para la meta de promoción. 35 de los 50 reprobados tuvieron asistencia bajo 50%. La fórmula oficial de repitencia del convenio debe confirmarse con el SLEP.'
    },
    'meta-15': {
        anio: 2026,
        fechaCierre: '2026-11-30',
        estado: 'no-lograda',
        avance: 88,
        indicadores: [
            { nombre: 'Aprobación Lenguaje', meta: '≥ 85%', resultado: '75,2% (103 de 137)', cumple: false }
        ],
        nota: 'Faltaron 14 aprobados. Con asistencia de al menos 50% la aprobación es 95,0%. Las actas informan nota final de la asignatura, no una medición separada de comprensión lectora.'
    },
    'meta-16': {
        anio: 2026,
        fechaCierre: '2026-11-30',
        estado: 'no-lograda',
        avance: 78,
        indicadores: [
            { nombre: 'Aprobación Matemática', meta: '≥ 82%', resultado: '64,2% (88 de 137)', cumple: false }
        ],
        nota: 'Faltaron 25 aprobados. Con asistencia de al menos 50% la aprobación es 83,0%. La brecha mayor está en 1° y 2° medio (plan nuevo): 46,3%.'
    }
};

function getResultadoOficial(metaId) {
    return RESULTADOS_OFICIALES[metaId] || null;
}

// Fija estado y avance de las metas que ya tienen resultado oficial. Devuelve true si cambió algo.
function aplicarResultadosOficiales(metas) {
    let cambio = false;
    (metas || []).forEach(m => {
        const r = RESULTADOS_OFICIALES[m.id];
        if (!r) return;
        if (m.estado !== r.estado || m.avance !== r.avance) {
            m.estado = r.estado;
            m.avance = r.avance;
            cambio = true;
        }
    });
    return cambio;
}

function renderResultadoOficial(metaId) {
    const r = getResultadoOficial(metaId);
    if (!r) return '';
    return `
        <div class="detalle-section resultado-oficial">
            <h4>📊 Resultado oficial ${r.anio} (cierre ${r.fechaCierre.split('-').reverse().join('-')})</h4>
            <table class="resultado-tabla">
                <thead><tr><th>Indicador</th><th>Meta ${r.anio}</th><th>Resultado</th><th></th></tr></thead>
                <tbody>
                    ${r.indicadores.map(i => `
                        <tr>
                            <td>${i.nombre}</td>
                            <td>${i.meta}</td>
                            <td><strong>${i.resultado}</strong></td>
                            <td class="${i.cumple ? 'cumple' : 'no-cumple'}">${i.cumple ? '✔ Cumple' : '✖ No cumple'}</td>
                        </tr>`).join('')}
                </tbody>
            </table>
            <p class="resultado-nota">${r.nota}</p>
        </div>
    `;
}

function renderResultadoOficialCard(metaId) {
    const r = getResultadoOficial(metaId);
    if (!r) return '';
    return `<p class="meta-resultado-card"><strong>Resultado ${r.anio}:</strong> ${r.indicadores.map(i => `${i.nombre} ${i.resultado.split(' (')[0]} ${i.cumple ? '✔' : '✖'}`).join(' · ')}</p>`;
}

if (typeof window !== 'undefined') {
    window.RESULTADOS_OFICIALES = RESULTADOS_OFICIALES;
}
