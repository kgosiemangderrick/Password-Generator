let savedPasswords = JSON.parse(localStorage.getItem('savedPasswords')) || [];

function generatePassword() {
    let length = document.getElementById('length').value;
    let includeUppercase = document.getElementById('uppercase').checked;
    let includeLowercase = document.getElementById('lowercase').checked;
    let includeNumbers = document.getElementById('numbers').checked;
    let includeSymbols = document.getElementById('symbols').checked;
    
    // Check if at least one option is selected
    if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols) {
        alert('Please select at least one character type!');
        return;
    }
    
    let uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    let numberChars = '0123456789';
    let symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    let allowedChars = '';
    let password = '';
    
    if (includeUppercase) allowedChars += uppercaseChars;
    if (includeLowercase) allowedChars += lowercaseChars;
    if (includeNumbers) allowedChars += numberChars;
    if (includeSymbols) allowedChars += symbolChars;
    
    // Generate password
    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }
    
    // Ensure at least one character from each selected type
    if (includeUppercase && !contains(password, uppercaseChars)) {
        password = replaceRandom(password, getRandomChar(uppercaseChars));
    }
    if (includeLowercase && !contains(password, lowercaseChars)) {
        password = replaceRandom(password, getRandomChar(lowercaseChars));
    }
    if (includeNumbers && !contains(password, numberChars)) {
        password = replaceRandom(password, getRandomChar(numberChars));
    }
    if (includeSymbols && !contains(password, symbolChars)) {
        password = replaceRandom(password, getRandomChar(symbolChars));
    }
    
    document.getElementById('password').value = password;
    checkStrength(password);
}

function contains(str, chars) {
    for (let char of chars) {
        if (str.includes(char)) return true;
    }
    return false;
}

function getRandomChar(chars) {
    return chars[Math.floor(Math.random() * chars.length)];
}

function replaceRandom(str, newChar) {
    let index = Math.floor(Math.random() * str.length);
    return str.substr(0, index) + newChar + str.substr(index + 1);
}

function checkStrength(password) {
    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    // Character type checks
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    
    let strengthBar = document.getElementById('strengthBar');
    strengthBar.className = 'strength-bar';
    
    if (strength <= 2) {
        strengthBar.classList.add('strength-weak');
    } else if (strength <= 4) {
        strengthBar.classList.add('strength-medium');
    } else {
        strengthBar.classList.add('strength-strong');
    }
}

function copyPassword() {
    let password = document.getElementById('password').value;
    
    if (password) {
        // Copy to clipboard
        navigator.clipboard.writeText(password).then(() => {
            let copyBtn = document.getElementById('copyBtn');
            copyBtn.textContent = '✅ Copied!';
            copyBtn.classList.add('copied');
            
            setTimeout(() => {
                copyBtn.textContent = '📋 Copy';
                copyBtn.classList.remove('copied');
            }, 2000);
            
            // Ask to save
            if (confirm('Password copied! Would you like to save it?')) {
                savePassword(password);
            }
        });
    } else {
        alert('Generate a password first!');
    }
}

function savePassword(password) {
    savedPasswords.push(password);
    if (savedPasswords.length > 5) {
        savedPasswords.shift(); // Keep only last 5
    }
    localStorage.setItem('savedPasswords', JSON.stringify(savedPasswords));
    displaySavedPasswords();
}

function displaySavedPasswords() {
    let savedList = document.getElementById('savedList');
    savedList.innerHTML = '';
    
    savedPasswords.forEach((pass, index) => {
        let item = document.createElement('div');
        item.className = 'saved-item';
        item.innerHTML = `
            <span>${pass}</span>
            <button onclick="usePassword('${pass}')">Use</button>
        `;
        savedList.appendChild(item);
    });
}

function usePassword(password) {
    document.getElementById('password').value = password;
    checkStrength(password);
}

function clearSaved() {
    savedPasswords = [];
    localStorage.removeItem('savedPasswords');
    displaySavedPasswords();
}

// Display saved passwords on load
window.onload = function() {
    displaySavedPasswords();
    generatePassword(); // Generate initial password
};