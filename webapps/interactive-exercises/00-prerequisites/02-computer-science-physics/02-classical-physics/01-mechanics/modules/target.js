const INSIGHTS = [
    'Inertia is the resistance to change in motion—heavier objects need stronger forces to accelerate.',
    'Momentum p = m·v is conserved in isolated systems, enabling collision analysis.',
    'Harmonic oscillators exhibit periodic motion with energy cycling between potential and kinetic forms.',
    'Angular momentum L = r × p is conserved when no external torques act on the system.',
    'Energy conservation shapes the design of quantum gates and qubit control protocols.'
];

export function generateTarget() {
    const scenarios = [
        { label: 'Collision', property1: 'Momentum (kg·m/s)', property2: 'Velocity (m/s)' },
        { label: 'Oscillation', property1: 'Period (s)', property2: 'Amplitude (m)' },
        { label: 'Rotation', property1: 'Moment of Inertia', property2: 'Angular Velocity (rad/s)' }
    ];
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    const value1 = parseFloat((Math.random() * 5 + 1).toFixed(2));
    const value2 = parseFloat((Math.random() * 4 + 0.5).toFixed(2));
    const insight = INSIGHTS[Math.floor(Math.random() * INSIGHTS.length)];
    
    return { scenario: scenario.label, property1: scenario.property1, property2: scenario.property2, value1, value2, insight };
}
