// DOM Elements
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const encryptBtn = document.getElementById('encrypt-btn');
const decryptBtn = document.getElementById('decrypt-btn');
const copyBtn = document.getElementById('copy-btn');
const messageInput = document.getElementById('message-input');
const encryptedOutput = document.getElementById('encrypted-output');
const encryptedInput = document.getElementById('encrypted-input');
const decryptedOutput = document.getElementById('decrypted-output');
const keysDisplay = document.getElementById('keys-display');
const key1Input = document.getElementById('key1');
const key2Input = document.getElementById('key2');
const key3Input = document.getElementById('key3');
const encryptMessageEl = document.getElementById('encrypt-message');
const decryptMessageEl = document.getElementById('decrypt-message');

// Global variables to store current keys
let currentKeys = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    updateCopyButtonState();
});

// Event Listeners
function initializeEventListeners() {
    // Tab switching
    tabButtons.forEach(button => {
        button.addEventListener('click', () => switchTab(button.dataset.tab));
    });

    // Encryption
    encryptBtn.addEventListener('click', encryptMessage);
    messageInput.addEventListener('input', clearEncryptMessages);

    // Decryption
    decryptBtn.addEventListener('click', decryptMessage);
    encryptedInput.addEventListener('input', clearDecryptMessages);
    [key1Input, key2Input, key3Input].forEach(input => {
        input.addEventListener('input', clearDecryptMessages);
    });

    // Copy functionality
    copyBtn.addEventListener('click', copyToClipboard);
    encryptedOutput.addEventListener('input', updateCopyButtonState);
}

// Tab Switching
function switchTab(tabName) {
    // Update tab buttons
    tabButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    // Update tab content
    tabContents.forEach(content => {
        content.classList.toggle('active', content.id === `${tabName}-section`);
    });

    // Clear messages when switching tabs
    clearAllMessages();
}

// Simple encryption algorithm
function encrypt(message) {
    if (!message || message.trim() === '') {
        throw new Error('Message cannot be empty');
    }

    // Generate random keys
    const key1 = Math.floor(Math.random() * 9) + 1;
    const key2 = Math.floor(Math.random() * 9) + 1;
    const key3 = Math.floor(Math.random() * 9) + 1;
    
    currentKeys = [key1, key2, key3];
    
    let encrypted = '';
    
    for (let i = 0; i < message.length; i++) {
        const char = message[i];
        const charCode = char.charCodeAt(0);
        
        // Apply different transformations based on position
        let transformedCode;
        const keyIndex = i % 3;
        const key = currentKeys[keyIndex];
        
        if (char === ' ') {
            // Handle spaces specially
            encrypted += 'w';
        } else if (char.match(/[a-zA-Z]/)) {
            // Handle letters
            const isUpperCase = char === char.toUpperCase();
            const baseCode = isUpperCase ? 65 : 97; // A or a
            const letterIndex = charCode - baseCode;
            const shiftedIndex = (letterIndex + key) % 26;
            const newCharCode = baseCode + shiftedIndex;
            
            // Convert to hex-like representation
            const hexValue = newCharCode.toString(16).toUpperCase();
            encrypted += hexValue + (i % 2 === 0 ? 'G' : 'J');
        } else {
            // Handle other characters
            transformedCode = charCode + key;
            const hexValue = transformedCode.toString(16).toUpperCase();
            encrypted += hexValue + (i % 2 === 0 ? 'C' : 'B');
        }
        
        // Add separator for readability
        if (i < message.length - 1 && i % 3 === 2) {
            encrypted += ' ';
        }
    }
    
    return encrypted;
}

// Simple decryption algorithm
function decrypt(encryptedMessage, keys) {
    if (!encryptedMessage || encryptedMessage.trim() === '') {
        throw new Error('Encrypted message cannot be empty');
    }
    
    if (!keys || keys.length !== 3 || keys.some(k => !k || isNaN(k))) {
        throw new Error('All three keys are required and must be numbers');
    }
    
    const numKeys = keys.map(k => parseInt(k));
    let decrypted = '';
    
    // Remove spaces and process the encrypted string
    const cleanEncrypted = encryptedMessage.replace(/\s/g, '');
    let i = 0;
    let charIndex = 0;
    
    while (i < cleanEncrypted.length) {
        const key = numKeys[charIndex % 3];
        
        if (cleanEncrypted[i] === 'w') {
            // Handle spaces
            decrypted += ' ';
            i++;
        } else {
            // Find the end marker (G, J, C, or B)
            let endMarker = '';
            let hexPart = '';
            let j = i;
            
            while (j < cleanEncrypted.length) {
                const char = cleanEncrypted[j];
                if (char === 'G' || char === 'J' || char === 'C' || char === 'B') {
                    endMarker = char;
                    hexPart = cleanEncrypted.substring(i, j);
                    break;
                }
                j++;
            }
            
            if (hexPart && endMarker) {
                try {
                    const charCode = parseInt(hexPart, 16);
                    
                    if (endMarker === 'G' || endMarker === 'J') {
                        // Handle letters
                        const isUpperCase = charCode < 97;
                        const baseCode = isUpperCase ? 65 : 97;
                        const letterIndex = charCode - baseCode;
                        const originalIndex = (letterIndex - key + 26) % 26;
                        const originalCharCode = baseCode + originalIndex;
                        decrypted += String.fromCharCode(originalCharCode);
                    } else {
                        // Handle other characters
                        const originalCharCode = charCode - key;
                        decrypted += String.fromCharCode(originalCharCode);
                    }
                } catch (e) {
                    throw new Error('Invalid encrypted message format');
                }
                
                i = j + 1;
            } else {
                throw new Error('Invalid encrypted message format');
            }
        }
        
        charIndex++;
    }
    
    return decrypted;
}

// Encrypt message function
function encryptMessage() {
    try {
        const message = messageInput.value;
        const encrypted = encrypt(message);
        
        encryptedOutput.value = encrypted;
        keysDisplay.textContent = `Key #1: ${currentKeys[0]}  Key #2: ${currentKeys[1]}  Key #3: ${currentKeys[2]}`;
        keysDisplay.classList.add('show');
        
        updateCopyButtonState();
        showMessage(encryptMessageEl, 'Encryption successful!', 'success');
        
    } catch (error) {
        showMessage(encryptMessageEl, error.message, 'error');
        encryptedOutput.value = '';
        keysDisplay.classList.remove('show');
        updateCopyButtonState();
    }
}

// Decrypt message function
function decryptMessage() {
    try {
        const encrypted = encryptedInput.value;
        const keys = [key1Input.value, key2Input.value, key3Input.value];
        
        const decrypted = decrypt(encrypted, keys);
        decryptedOutput.value = decrypted;
        
        showMessage(decryptMessageEl, 'Decryption successful!', 'success');
        
    } catch (error) {
        showMessage(decryptMessageEl, error.message, 'error');
        decryptedOutput.value = '';
    }
}

// Copy to clipboard function
async function copyToClipboard() {
    try {
        const textToCopy = encryptedOutput.value;
        
        if (!textToCopy) {
            showMessage(encryptMessageEl, 'No encrypted message to copy', 'error');
            return;
        }
        
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(textToCopy);
            showMessage(encryptMessageEl, 'Copied to clipboard!', 'success');
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = textToCopy;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            textArea.style.top = '-999999px';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            
            try {
                document.execCommand('copy');
                showMessage(encryptMessageEl, 'Copied to clipboard!', 'success');
            } catch (err) {
                showMessage(encryptMessageEl, 'Failed to copy to clipboard', 'error');
            }
            
            document.body.removeChild(textArea);
        }
        
    } catch (error) {
        console.error('Copy failed:', error);
        showMessage(encryptMessageEl, 'Failed to copy to clipboard', 'error');
    }
}

// Update copy button state
function updateCopyButtonState() {
    const hasContent = encryptedOutput.value.trim() !== '';
    copyBtn.disabled = !hasContent;
}

// Show message function
function showMessage(element, text, type) {
    element.textContent = text;
    element.className = `message ${type}`;
    
    // Auto-hide success messages after 3 seconds
    if (type === 'success') {
        setTimeout(() => {
            element.className = 'message';
        }, 3000);
    }
}

// Clear message functions
function clearEncryptMessages() {
    encryptMessageEl.className = 'message';
    keysDisplay.classList.remove('show');
    updateCopyButtonState();
}

function clearDecryptMessages() {
    decryptMessageEl.className = 'message';
}

function clearAllMessages() {
    encryptMessageEl.className = 'message';
    decryptMessageEl.className = 'message';
}

// Utility function to handle textarea auto-resize
function autoResize(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
}

// Add auto-resize functionality to textareas
document.querySelectorAll('textarea').forEach(textarea => {
    textarea.addEventListener('input', () => autoResize(textarea));
});
