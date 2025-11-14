const INSIGHTS = [
    'First law (ΔU = Q - W): internal energy changes by heat input minus work output.',
    'Second law: entropy always increases in isolated systems, driving the arrow of time.',
    'Boltzmann distribution P(E) ∝ e^(-E/kT) governs thermal equilibrium populations.',
    'Temperature controls mean molecular kinetic energy; qubit thermal noise sets decoherence limits.',
    'Thermodynamic efficiency bounds quantum processors; perfect gates violate the second law.'
];

export function generateTarget() {
    const scenarios = [
        { label: 'First Law', property1: 'Heat (kJ)', property2: 'Work (kJ)' },
        { label: 'Entropy Change', property1: 'Temperature (K)', property2: 'Entropy Units' },
        { label: 'Boltzmann', property1: 'Energy (meV)', property2: 'Temperature (K)' }
    ];
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    const value1 = parseFloat((Math.random() * 6 + 1).toFixed(2));
    const value2 = parseFloat((Math.random() * 4 + 0.5).toFixed(2));
    const insight = INSIGHTS[Math.floor(Math.random() * INSIGHTS.length)];
    
    return { scenario: scenario.label, property1: scenario.property1, property2: scenario.property2, value1, value2, insight };
}
