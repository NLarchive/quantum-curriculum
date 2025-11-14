const INSIGHTS = [
    'LC circuits behave like harmonic oscillators that convert classical energy into qubit-ready excitations.',
    'Zeeman splitting depends on magnetic field amplitude — stronger fields yield faster control.',
    'Gaussian pulses limit spectral leakage while square pulses push sharp transitions.',
    'Sinc-shaped pulses act like band-limited filters, mirroring techniques in radio engineering.',
    'Fine resonance tuning keeps the classical control line matched to the qubit frequency drift.'
];

export function generateTarget() {
    const frequency = parseFloat((Math.random() * 2 + 4).toFixed(2));
    const amplitude = parseFloat((Math.random() * 1.8 + 0.5).toFixed(2));
    const insight = INSIGHTS[Math.floor(Math.random() * INSIGHTS.length)];
    return { frequency, amplitude, insight };
}
