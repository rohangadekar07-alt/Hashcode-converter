# CyberCrypt

A high-performance, secure message encryption tool with a futuristic cyberpunk interface.

## Features
- **Encryption**: Convert text to secure AES hashmaps.
- **Decryption**: Restore original text from hashmaps using the secret key.
- **UI/UX**: Glassmorphism design, neon accents, and smooth animations.
- **Security**: Uses `crypto-js` for AES encryption.

## How to Run
1. Install dependencies (if not already done):
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the link shown in the terminal (usually `http://localhost:5173`).

## Technologies
- React
- Framer Motion (Animations)
- Lucide React (Icons)
- Crypto-JS (Encryption)
- Vanilla CSS (Styling)

## Usage
- **Encrypt Mode**: Type your message and click "Generate Hash". Copy the hash.
- **Decrypt Mode**: Paste the hash and click "Reveal Text" to see the original message.
