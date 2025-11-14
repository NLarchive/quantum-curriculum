const INSIGHTS = [
    'Law of reflection (θi = θr) guides light rays bouncing off mirrors and surfaces.',
    'Snell's law (n₁ sin θ₁ = n₂ sin θ₂) describes refraction at material boundaries.',
    'Polarization filters light to oscillate in a single plane, removing unwanted directions.',
    'Optical systems rely on these classical laws; quantum optics harnesses photon properties.',
    'Quantum computers use optical components; polarization encodes qubit information.'
];

export function generateTarget() {
    const scenarios = [
        { label: 'Reflection', property1: 'Incident Angle (°)', property2: 'Surface Type' },
        { label: 'Refraction', property1: 'Refractive Index', property2: 'Incident Angle (°)' },
        { label: 'Polarization', property1: 'Polarizer Angle (°)', property2: 'Intensity' }
    ];
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    const value1 = parseFloat((Math.random() * 6 + 0.5).toFixed(2));
    const value2 = parseFloat((Math.random() * 3 + 0.3).toFixed(2));
    const insight = INSIGHTS[Math.floor(Math.random() * INSIGHTS.length)];
    
    return { scenario: scenario.label, property1: scenario.property1, property2: scenario.property2, value1, value2, insight };
}
