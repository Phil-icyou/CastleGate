# 🏰 CastleGate

CastleGate is a minimalistic, privacy-friendly browser app for encrypting and decrypting files – all client-side, no data ever leaves your device.

## Features

- **Encrypt files** with a custom key, directly in your browser
- **Decrypt files** with the correct key
- **Drag & Drop** support for easy file selection
- **Minimalist UI** with light colors and clear structure
- **Language switch:** English & German
- **Open Source** – we love contributions!

## How it works

- Files are encrypted using a simple XOR algorithm and saved with the `.castlegate` extension.
- Decryption checks for a special header to verify the key.
- All operations happen locally in your browser – nothing is uploaded or stored on any server.

## Usage

1. Open `index.html` in your browser (no installation needed).
2. Select the language (top right).
3. Drag & drop a file, enter a key, and click **Encrypt & Download**.
4. To decrypt, switch to the decrypt tab, drop a `.castlegate` file, enter the key, and click **Decrypt & Download**.

## Security Notice

CastleGate uses a simple XOR method for demonstration purposes. For real security, use established cryptographic tools.

## License

MIT

## We love open source!  
[GitHub Repository](https://github.com/Phil-icyou/CastleGate)
