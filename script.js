const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const progress = document.getElementById('progress');

function nextStep() {
    step1.classList.add('hidden');
    step2.classList.remove('hidden');
    progress.style.width = '100%';
}

function prevStep() {
    step2.classList.add('hidden');
    step1.classList.remove('hidden');
    progress.style.width = '50%';
}

// Handle final form submission
document.getElementById('multiStepForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    console.log('Form Data Collected:', data);
    alert('Form Submitted! Check the console (F12) to see your data.');
});