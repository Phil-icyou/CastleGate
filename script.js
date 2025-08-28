// Tab switching
const encryptTab = document.getElementById('encryptTab');
const decryptTab = document.getElementById('decryptTab');
const encryptSection = document.getElementById('encryptSection');
const decryptSection = document.getElementById('decryptSection');

encryptTab.onclick = () => {
    encryptTab.classList.add('active');
    decryptTab.classList.remove('active');
    encryptSection.style.display = '';
    decryptSection.style.display = 'none';
};
decryptTab.onclick = () => {
    decryptTab.classList.add('active');
    encryptTab.classList.remove('active');
    decryptSection.style.display = '';
    encryptSection.style.display = 'none';
};

// Drag & Drop for encryption
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
let fileToEncrypt = null;

dropZone.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('dragover', e => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
dropZone.addEventListener('drop', e => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
        fileToEncrypt = e.dataTransfer.files[0];
        dropZone.textContent = fileToEncrypt.name;
    }
});
fileInput.addEventListener('change', e => {
    if (e.target.files.length) {
        fileToEncrypt = e.target.files[0];
        dropZone.textContent = fileToEncrypt.name;
    }
});

// Simple XOR encryption
function xorEncrypt(buffer, key) {
    const keyBytes = new TextEncoder().encode(key);
    const data = new Uint8Array(buffer);
    for (let i = 0; i < data.length; i++) {
        data[i] ^= keyBytes[i % keyBytes.length];
    }
    return data;
}

const HEADER = 'CASTLEGATE';

function addHeader(buffer) {
    const headerBytes = new TextEncoder().encode(HEADER);
    const data = new Uint8Array(buffer);
    const combined = new Uint8Array(headerBytes.length + data.length);
    combined.set(headerBytes, 0);
    combined.set(data, headerBytes.length);
    return combined.buffer;
}
function checkHeader(buffer) {
    const headerBytes = new TextEncoder().encode(HEADER);
    const data = new Uint8Array(buffer);
    for (let i = 0; i < headerBytes.length; i++) {
        if (data[i] !== headerBytes[i]) return false;
    }
    return true;
}
function removeHeader(buffer) {
    const headerBytes = new TextEncoder().encode(HEADER);
    return buffer.slice(headerBytes.length);
}

// Sprachdaten
const translations = {
    de: {
        'tab-encrypt': 'Verschlüsseln',
        'tab-decrypt': 'Entschlüsseln',
        'encrypt-title': 'Datei verschlüsseln',
        'decrypt-title': 'Datei entschlüsseln',
        'drop-encrypt': 'Datei hierher ziehen oder klicken',
        'drop-decrypt': '.castlegate Datei hierher ziehen oder klicken',
        'btn-encrypt': 'Verschlüsseln & Herunterladen',
        'btn-decrypt': 'Entschlüsseln & Herunterladen',
        'btn-reset': 'Reset',
        'keyInput': 'Schlüssel eingeben',
        'keyInputDecrypt': 'Schlüssel eingeben',
        'alert-file-key': 'Bitte Datei und Schlüssel wählen!',
        'alert-wrong-key': 'Falscher Schlüssel oder Datei beschädigt!'
    },
    en: {
        'tab-encrypt': 'Encrypt',
        'tab-decrypt': 'Decrypt',
        'encrypt-title': 'Encrypt file',
        'decrypt-title': 'Decrypt file',
        'drop-encrypt': 'Drag & drop or click to select file',
        'drop-decrypt': 'Drag & drop or click .castlegate file',
        'btn-encrypt': 'Encrypt & Download',
        'btn-decrypt': 'Decrypt & Download',
        'btn-reset': 'Reset',
        'keyInput': 'Enter key',
        'keyInputDecrypt': 'Enter key',
        'alert-file-key': 'Please select file and key!',
        'alert-wrong-key': 'Wrong key or file corrupted!'
    }
};
function setLanguage(lang) {
    document.querySelector('.tab-encrypt').textContent = translations[lang]['tab-encrypt'];
    document.querySelector('.tab-decrypt').textContent = translations[lang]['tab-decrypt'];
    document.querySelector('.encrypt-title').textContent = translations[lang]['encrypt-title'];
    document.querySelector('.decrypt-title').textContent = translations[lang]['decrypt-title'];
    document.querySelector('.drop-encrypt').textContent = translations[lang]['drop-encrypt'];
    document.querySelector('.drop-decrypt').textContent = translations[lang]['drop-decrypt'];
    document.querySelector('.btn-encrypt').textContent = translations[lang]['btn-encrypt'];
    document.querySelector('.btn-decrypt').textContent = translations[lang]['btn-decrypt'];
    document.querySelectorAll('.btn-reset').forEach(e => e.textContent = translations[lang]['btn-reset']);
    document.getElementById('keyInput').placeholder = translations[lang]['keyInput'];
    document.getElementById('keyInputDecrypt').placeholder = translations[lang]['keyInputDecrypt'];
}
document.getElementById('languageSelect').addEventListener('change', e => {
    setLanguage(e.target.value);
});
setLanguage(document.getElementById('languageSelect').value);

// Encrypt & Download
const encryptBtn = document.getElementById('encryptBtn');
encryptBtn.onclick = async () => {
    const key = document.getElementById('keyInput').value;
    if (!fileToEncrypt || !key) {
        alert(translations[document.getElementById('languageSelect').value]['alert-file-key']);
        return;
    }
    const arrayBuffer = await fileToEncrypt.arrayBuffer();
    const withHeader = addHeader(arrayBuffer);
    const encrypted = xorEncrypt(withHeader, key);
    const blob = new Blob([encrypted], { type: 'application/octet-stream' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fileToEncrypt.name + '.castlegate';
    a.click();
};

// Drag & Drop for decryption
const dropZoneDecrypt = document.getElementById('dropZoneDecrypt');
const fileInputDecrypt = document.getElementById('fileInputDecrypt');
let fileToDecrypt = null;

dropZoneDecrypt.addEventListener('click', () => fileInputDecrypt.click());
dropZoneDecrypt.addEventListener('dragover', e => {
    e.preventDefault();
    dropZoneDecrypt.classList.add('dragover');
});
dropZoneDecrypt.addEventListener('dragleave', () => dropZoneDecrypt.classList.remove('dragover'));
dropZoneDecrypt.addEventListener('drop', e => {
    e.preventDefault();
    dropZoneDecrypt.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
        fileToDecrypt = e.dataTransfer.files[0];
        dropZoneDecrypt.textContent = fileToDecrypt.name;
    }
});
fileInputDecrypt.addEventListener('change', e => {
    if (e.target.files.length) {
        fileToDecrypt = e.target.files[0];
        dropZoneDecrypt.textContent = fileToDecrypt.name;
    }
});

// Decrypt & Download
const decryptBtn = document.getElementById('decryptBtn');
decryptBtn.onclick = async () => {
    const key = document.getElementById('keyInputDecrypt').value;
    if (!fileToDecrypt || !key) {
        alert(translations[document.getElementById('languageSelect').value]['alert-file-key']);
        return;
    }
    const arrayBuffer = await fileToDecrypt.arrayBuffer();
    const decrypted = xorEncrypt(arrayBuffer, key); // XOR ist reversibel
    if (!checkHeader(decrypted.buffer)) {
        alert(translations[document.getElementById('languageSelect').value]['alert-wrong-key']);
        return;
    }
    const fileContent = removeHeader(decrypted.buffer);
    const blob = new Blob([fileContent], { type: 'application/octet-stream' });
    let originalName = fileToDecrypt.name.replace(/\.castlegate$/, '');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = originalName || 'entschlüsselt';
    a.click();
};

// Reset Encrypt
const resetEncryptBtn = document.getElementById('resetEncryptBtn');
resetEncryptBtn.onclick = () => {
    fileToEncrypt = null;
    dropZone.textContent = 'Datei hierher ziehen oder klicken';
    document.getElementById('keyInput').value = '';
    fileInput.value = '';
};
// Reset Decrypt
const resetDecryptBtn = document.getElementById('resetDecryptBtn');
resetDecryptBtn.onclick = () => {
    fileToDecrypt = null;
    dropZoneDecrypt.textContent = '.castlegate Datei hierher ziehen oder klicken';
    document.getElementById('keyInputDecrypt').value = '';
    fileInputDecrypt.value = '';
};
