document.getElementById('submit').addEventListener('click', () => {
    let score = 0;
    const answers = {
        q1: 'Exponential',
        q2: 'Square root',
        q3: 'Quantum Approximate Optimization Algorithm'
    };
    for (let q in answers) {
        const selected = document.querySelector(`input[name="${q}"]:checked`);
        if (selected && selected.value === answers[q]) {
            score++;
        }
    }
    document.getElementById('result').textContent = `Score: ${score}/${Object.keys(answers).length}`;
});