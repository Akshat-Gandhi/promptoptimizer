// API Configuration
// Use relative URL in production (same domain), localhost in development
const API_BASE_URL = window.location.hostname === 'localhost'
    ? 'http://localhost:8000'
    : window.location.origin;

// DOM Elements
const promptInput = document.getElementById('promptInput');
const charCount = document.getElementById('charCount');
const clearBtn = document.getElementById('clearBtn');
const optimizeBtn = document.getElementById('optimizeBtn');
const vendorSelect = document.getElementById('vendorSelect');
const resultsSection = document.getElementById('resultsSection');
const loadingOverlay = document.getElementById('loadingOverlay');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const dismissError = document.getElementById('dismissError');
const copyBtn = document.getElementById('copyBtn');
const apiStatus = document.getElementById('apiStatus');

// Result elements
const tokensBefore = document.getElementById('tokensBefore');
const tokensAfter = document.getElementById('tokensAfter');
const savingsPct = document.getElementById('savingsPct');
const optimizedOutput = document.getElementById('optimizedOutput');
const stepsList = document.getElementById('stepsList');
const warningsContainer = document.getElementById('warningsContainer');
const warningsList = document.getElementById('warningsList');

// State
let currentOptimizedText = '';

// ===== Event Listeners =====

// Character counter
promptInput.addEventListener('input', () => {
    const count = promptInput.value.length;
    charCount.textContent = `${count} character${count !== 1 ? 's' : ''}`;
});

// Clear button
clearBtn.addEventListener('click', () => {
    promptInput.value = '';
    charCount.textContent = '0 characters';
    resultsSection.style.display = 'none';
});

// Optimize button
optimizeBtn.addEventListener('click', handleOptimize);

// Copy button
copyBtn.addEventListener('click', handleCopy);

// Dismiss error
dismissError.addEventListener('click', () => {
    errorMessage.style.display = 'none';
});

// Allow Enter to submit (with Shift+Enter for new line)
promptInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleOptimize();
    }
});

// ===== Main Functions =====

async function handleOptimize() {
    const prompt = promptInput.value.trim();

    // Validation
    if (!prompt) {
        showError('Please enter a prompt to optimize');
        return;
    }

    // Get selected mode
    const mode = document.querySelector('input[name="mode"]:checked').value;

    // Get vendor if selected
    const vendor = vendorSelect.value || null;

    // Show loading
    loadingOverlay.style.display = 'flex';
    resultsSection.style.display = 'none';
    errorMessage.style.display = 'none';

    try {
        // Call API
        const result = await optimizePrompt(prompt, mode, vendor);

        // Display results
        displayResults(result);

        // Hide loading
        loadingOverlay.style.display = 'none';

    } catch (error) {
        loadingOverlay.style.display = 'none';
        showError(error.message || 'Failed to optimize prompt. Please check if the server is running.');
    }
}

async function optimizePrompt(prompt, mode, vendor) {
    const payload = {
        prompt: prompt,
        mode: mode
    };

    if (vendor) {
        payload.vendor = vendor;
    }

    const response = await fetch(`${API_BASE_URL}/api/optimize`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Optimization failed');
    }

    return await response.json();
}

function displayResults(result) {
    // Debug logging
    console.log('API Response:', result);
    console.log('Savings %:', result.savings_pct);

    // Store optimized text for copying
    currentOptimizedText = result.compressed;

    // Update metrics with animation
    animateValue(tokensBefore, 0, result.tokens_before, 800);
    animateValue(tokensAfter, 0, result.tokens_after, 800);
    animateValue(savingsPct, 0, result.savings_pct, 1000, '%');

    // Display optimized text
    optimizedOutput.textContent = result.compressed;

    // Display steps
    stepsList.innerHTML = '';
    result.steps.forEach(step => {
        const badge = document.createElement('span');
        badge.className = 'step-badge';
        badge.textContent = step;
        stepsList.appendChild(badge);
    });

    // Display warnings if any
    if (result.warnings && result.warnings.length > 0) {
        warningsContainer.style.display = 'flex';
        warningsList.innerHTML = result.warnings.map(w => `• ${w}`).join('<br>');
    } else {
        warningsContainer.style.display = 'none';
    }

    // Show results section
    resultsSection.style.display = 'block';

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function animateValue(element, start, end, duration, suffix = '') {
    const range = end - start;
    const increment = range / (duration / 16); // 60fps
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }

        // Format number
        const value = Math.round(current * 10) / 10;
        element.textContent = value + suffix;
    }, 16);
}

async function handleCopy() {
    if (!currentOptimizedText) return;

    try {
        await navigator.clipboard.writeText(currentOptimizedText);

        // Visual feedback
        const originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path fill-rule="evenodd" d="M13.854 3.146a.5.5 0 010 .708l-7 7a.5.5 0 01-.708 0l-3.5-3.5a.5.5 0 11.708-.708L6.5 9.793l6.646-6.647a.5.5 0 01.708 0z"/>
            </svg>
        `;
        copyBtn.style.color = 'var(--accent)';

        setTimeout(() => {
            copyBtn.innerHTML = originalHTML;
            copyBtn.style.color = '';
        }, 2000);

    } catch (error) {
        showError('Failed to copy to clipboard');
    }
}

function showError(message) {
    errorText.textContent = message;
    errorMessage.style.display = 'flex';

    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

// ===== Health Check =====

async function checkApiHealth() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/health`);
        if (response.ok) {
            apiStatus.style.color = 'var(--accent)';
            apiStatus.title = 'API is online';
        } else {
            apiStatus.style.color = '#EF4444';
            apiStatus.title = 'API is offline';
        }
    } catch (error) {
        apiStatus.style.color = '#EF4444';
        apiStatus.title = 'API is offline';
    }
}

// Check API health on load and every 30 seconds
checkApiHealth();
setInterval(checkApiHealth, 30000);

// ===== Sample Prompts Feature =====

const samplePrompts = [
    "Please kindly help me understand how to optimize prompts. Thank you very much for your assistance!",
    "Here's what you asked for: Please create a Python function that adds two numbers. Keep in mind that it should handle edge cases. I really appreciate your help!",
    "As an AI assistant, I would really like to help you create a sorting algorithm. Please note that efficiency is very important. Thank you!",
    "Could you please explain the concept of recursion in programming? I would very much appreciate a clear and detailed explanation. Thanks!"
];

// Add sample prompt selector (optional feature)
function loadSamplePrompt() {
    const randomPrompt = samplePrompts[Math.floor(Math.random() * samplePrompts.length)];
    promptInput.value = randomPrompt;
    promptInput.dispatchEvent(new Event('input'));
}

// Add keyboard shortcut for sample prompts (Ctrl/Cmd + K)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        loadSamplePrompt();
    }
});

// ===== Analytics (Optional) =====

let optimizationCount = 0;
let totalSavings = 0;

function trackOptimization(result) {
    optimizationCount++;
    totalSavings += result.savings_pct;

    // Store in localStorage
    localStorage.setItem('optimizationCount', optimizationCount);
    localStorage.setItem('totalSavings', totalSavings);
}

// Load stats from localStorage
optimizationCount = parseInt(localStorage.getItem('optimizationCount') || '0');
totalSavings = parseFloat(localStorage.getItem('totalSavings') || '0');

console.log('🚀 Prompt Optimizer initialized');
console.log(`📊 Total optimizations: ${optimizationCount}`);
console.log(`💰 Average savings: ${optimizationCount > 0 ? (totalSavings / optimizationCount).toFixed(1) : 0}%`);
console.log('💡 Tip: Press Ctrl/Cmd + K to load a sample prompt');
