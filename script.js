const form = document.getElementById('cibilForm');
const result = document.getElementById('result');
const resultBox = document.getElementById('resultBox');
const checkAgain = document.getElementById('checkAgain');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    name: document.getElementById('name').value.trim(),
    pan: document.getElementById('pan').value.trim().toUpperCase(),
    mobile: document.getElementById('mobile').value.trim(),
    dob: document.getElementById('dob').value
  };
  if (!payload.name || !payload.pan || !payload.mobile || !payload.dob) {
    alert('Please fill all fields.');
    return;
  }

  result.classList.add('hidden');
  resultBox.textContent = 'Checking...';

  try {
    const resp = await fetch('/api/check-cibil', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await resp.json();

    if (!resp.ok) {
      resultBox.innerHTML = `<b>Error:</b> ${data.message || resp.statusText}`;
    } else {
      resultBox.innerHTML = `
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>CIBIL Score:</strong> ${data.score} / 900</p>
        <p><strong>Category:</strong> ${data.category}</p>
        <p><small>${data.note || ''}</small></p>
      `;
    }
  } catch (err) {
    resultBox.innerHTML = `<b>Network error:</b> ${err.message}`;
  } finally {
    result.classList.remove('hidden');
  }
});

checkAgain.addEventListener('click', () => {
  result.classList.add('hidden');
  resultBox.textContent = '';
  form.reset();
});
