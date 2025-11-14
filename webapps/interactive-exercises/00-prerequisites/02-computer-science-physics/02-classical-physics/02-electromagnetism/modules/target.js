const INSIGHTS = [
    'Coulomb's law F = k·q₁·q₂/r² shows how charged particles interact at a distance.',
    'Electric fields propagate from sources; their strength depends on charge and distance.',
    'Magnetic fields arise from moving charges and exert forces perpendicular to velocity.',
    'Maxwell's equations unify electricity and magnetism into electromagnetic phenomena.',
    'Photons—massless particles—emerge from quantized electromagnetic fields in quantum mechanics.'
];

export function generateTarget() {
    const scenarios = [
        { label: 'Coulomb Force', property1: 'Charge 1 (C)', property2: 'Charge 2 (C)' },
        { label: 'Electric Field', property1: 'Field Strength (N/C)', property2: 'Distance (m)' },
        { label: 'Magnetic Interaction', property1: 'Current (A)', property2: 'Magnetic Field (T)' }
    ];
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    const value1 = parseFloat((Math.random() * 3 + 0.1).toFixed(2));
    const value2 = parseFloat((Math.random() * 2 + 0.2).toFixed(2));
    const insight = INSIGHTS[Math.floor(Math.random() * INSIGHTS.length)];
    
    return { scenario: scenario.label, property1: scenario.property1, property2: scenario.property2, value1, value2, insight };
}
