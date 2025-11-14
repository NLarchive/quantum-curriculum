document.getElementById('submit').addEventListener('click', () => {
    let score = 0;
    const answers = {
        q1: 'E = (1/2) k A²',
        q2: '∇²E - (1/c²) ∂²E/∂t² = 0',
        q3: 'd sinθ = nλ'
    };
    for (let q in answers) {
        const selected = document.querySelector(`input[name="${q}"]:checked`);
        if (selected && selected.value === answers[q]) {
            score++;
        }
    }
    document.getElementById('result').textContent = `Score: ${score}/${Object.keys(answers).length}`;
});