
document.getElementById('pc-age').textContent = new Date().getFullYear() - 2004;

document.getElementById('contactForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const btn = document.getElementById('contactSubmit');
    const btnText = document.getElementById('btnText');
    const feedback = document.getElementById('contactFeedback');

    btnText.textContent = 'Sending…';
    btn.disabled = true;
    feedback.textContent = '';
    feedback.className = 'contact-feedback';

    const data = {
        name: document.getElementById('contactName').value.trim(),
        email: document.getElementById('contactEmail').value.trim(),
        message: document.getElementById('contactMessage').value.trim()
    };

    try {
        const res = await fetch('/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const json = await res.json();
        if (json.success) {
            feedback.textContent = '✅ ' + json.message;
            feedback.classList.add('feedback-success');
            document.getElementById('contactForm').reset();
        } else {
            feedback.textContent = 'X ' + (json.error || 'Something went wrong.');
            feedback.classList.add('feedback-error');
        }
    } catch (err) {
        feedback.textContent = 'Could not reach the server. Make sure it is running.';
        feedback.classList.add('feedback-error');
    }

    btnText.textContent = 'Send Message';
    btn.disabled = false;

});
