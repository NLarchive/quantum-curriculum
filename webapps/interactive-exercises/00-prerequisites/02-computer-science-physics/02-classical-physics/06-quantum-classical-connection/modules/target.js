const INSIGHTS = [
    'Planck's law E = hf quantizes electromagnetic energy into discrete photons.',
    'Photoelectric effect proves photons carry momentum; Einstein explained it quantum mechanically.',
    'De Broglie wavelength λ = h/p extends wave-particle duality to all matter.',
    'Compton scattering shows photon momentum transfer; both particles and photons behave dually.',
    'This bridge—classical fields quantizing into quantum states—powers quantum computers.'
];

export function generateTarget() {
    const scenarios = [
        { label: 'Planck Energy', property1: 'Frequency (Hz)', property2: 'Energy (eV)' },
        { label: 'Photoelectric', property1: 'Photon Energy (eV)', property2: 'Work Function (eV)' },
        { label: 'De Broglie', property1: 'Momentum (kg·m/s)', property2: 'Wavelength (m)' }
    ];
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    const value1 = parseFloat((Math.random() * 4 + 0.5).toFixed(2));
    const value2 = parseFloat((Math.random() * 2 + 0.1).toFixed(2));
    const insight = INSIGHTS[Math.floor(Math.random() * INSIGHTS.length)];
    
    return { scenario: scenario.label, property1: scenario.property1, property2: scenario.property2, value1, value2, insight };
}
