const INSIGHTS = [
    'Constructive interference (path difference = nλ) amplifies waves; destructive (Δ = (n+½)λ) cancels them.',
    'Diffraction bends waves around obstacles, revealing their wave nature via Young's double slit.',
    'Standing waves form when reflected waves superpose; nodes are stationary, antinodes oscillate maximally.',
    'Quantum mechanics hinges on wave-particle duality—electrons exhibit interference like light.',
    'Quantum gates orchestrate interference to amplify correct answer states and suppress noise.'
];

export function generateTarget() {
    const scenarios = [
        { label: 'Interference', property1: 'Path Difference (λ)', property2: 'Wavelength (nm)' },
        { label: 'Diffraction', property1: 'Slit Width (μm)', property2: 'Screen Distance (m)' },
        { label: 'Standing Waves', property1: 'Fundamental Freq (Hz)', property2: 'Harmonic #' }
    ];
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    const value1 = parseFloat((Math.random() * 5 + 1).toFixed(2));
    const value2 = parseFloat((Math.random() * 3 + 0.5).toFixed(2));
    const insight = INSIGHTS[Math.floor(Math.random() * INSIGHTS.length)];
    
    return { scenario: scenario.label, property1: scenario.property1, property2: scenario.property2, value1, value2, insight };
}
