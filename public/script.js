const form = document.getElementById('bmiForm');
const result = document.getElementById('result');

form.addEventListener('submit', async function(event) {
    event.preventDefault();

    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;

    try {
        const response = await fetch('/calculate-bmi', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                weight: weight,
                height: height
            })
        });

        const data = await response.json();

        result.className = 'result';

        if (!response.ok) {
            result.classList.add('error');
            result.innerHTML = `<p>${data.error}</p>`;
        } else {
            const categoryClass = data.category
                .toLowerCase()
                .replace(' ', '');

            result.classList.add(categoryClass);

            result.innerHTML = `
                <h2>Your BMI: ${data.bmi}</h2>
                <p>Category: ${data.category}</p>
            `;
        }

        result.classList.remove('hidden');

    } catch (error) {
        result.className = 'result error';
        result.innerHTML = '<p>Unable to connect to the server.</p>';
        result.classList.remove('hidden');
    }
});
