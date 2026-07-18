import zxcvbn from 'zxcvbn';
import './index.css';

const passwordInput = document.getElementById('password-input') as HTMLInputElement;
const togglePassword = document.getElementById('toggle-password') as HTMLButtonElement;
const copyPassword = document.getElementById('copy-password') as HTMLButtonElement;
const strengthMeter = document.getElementById('strength-meter')!.children;
const strengthLabel = document.getElementById('strength-label')!;
const passwordScoreCircle = document.getElementById('password-score-circle')!;
const suggestionsBox = document.getElementById('suggestions-box')!;
const suggestionsList = document.getElementById('suggestions-list')!;
const generateButton = document.getElementById('generate-password')!;

const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-lime-500', 'bg-green-600'];
const borderColors = ['border-red-500', 'border-orange-500', 'border-yellow-500', 'border-lime-500', 'border-green-600'];
const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];

passwordInput.addEventListener('input', () => {
  const result = zxcvbn(passwordInput.value);
  
  // Update meter
  for (let i = 0; i < strengthMeter.length; i++) {
    strengthMeter[i].className = `h-2 flex-1 rounded-full ${i <= result.score ? strengthColors[result.score] : 'bg-slate-100'} transition-all`;
  }
  
  // Update labels
  passwordScoreCircle.textContent = `${result.score}/4`;
  passwordScoreCircle.className = `w-16 h-16 rounded-full border-4 ${borderColors[result.score]} flex items-center justify-center font-bold text-lg text-slate-700`;
  strengthLabel.textContent = strengthLabels[result.score];
  
  // Update suggestions
  if (result.feedback.suggestions.length > 0) {
    suggestionsList.innerHTML = result.feedback.suggestions.map(s => `<li>${s}</li>`).join('');
    suggestionsBox.classList.remove('hidden');
  } else {
    suggestionsBox.classList.add('hidden');
  }
});

togglePassword.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  togglePassword.textContent = isPassword ? 'Hide' : 'Show';
});

copyPassword.addEventListener('click', () => {
  if (passwordInput.value) {
    navigator.clipboard.writeText(passwordInput.value);
    copyPassword.textContent = 'Copied!';
    setTimeout(() => {
      copyPassword.textContent = 'Copy';
    }, 2000);
  }
});

generateButton.addEventListener('click', () => {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~';
  let retVal = '';
  for (let i = 0; i < 16; ++i) {
    retVal += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  passwordInput.value = retVal;
  passwordInput.dispatchEvent(new Event('input'));
});
