
Built by https://www.blackbox.ai

---

# Secret Message Generator

## Project Overview
The Secret Message Generator is a web application that allows users to encrypt and decrypt messages easily. It provides a user-friendly interface where users can input their messages for encryption and provide keys for decryption. The application employs a custom encryption algorithm to transform the text and display respective keys for decryption.

## Installation
To run the Secret Message Generator locally, follow these steps:

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/secret-message-generator.git
   ```
2. Navigate to the project directory:
   ```bash
   cd secret-message-generator
   ```
3. Open `index.html` in your preferred web browser:
   ```bash
   open index.html  # on macOS
   # or
   start index.html # on Windows
   ```

## Usage
1. **Encrypt a Message**:
   - Enter your message in the "Message" textarea.
   - Click the **ENCRYPT** button to generate the encrypted message.
   - The keys used for encryption will be displayed; note them down for decryption.
   - You can copy the encrypted message to your clipboard using the **COPY ENCRYPTED MESSAGE** button.

2. **Decrypt a Message**:
   - Paste your encrypted message in the "Encrypted Message" textarea.
   - Enter the three keys used during encryption.
   - Click the **DECRYPT** button to get the original message back in the output textarea.

## Features
- **Two-way encryption**: Easily encrypt and decrypt messages with custom keys.
- **User-friendly interface**: Simple navigation tabs for encryption and decryption functionalities.
- **Dynamic message display**: Clear success and error messages for user actions.
- **Clipboard functionality**: Effortlessly copy encrypted messages to the clipboard.

## Dependencies
This project does not utilize any external libraries or frameworks. The functionality is implemented using vanilla JavaScript and basic HTML/CSS.

## Project Structure
```
/secret-message-generator
│
├── index.html       # The main HTML file for the application interface
├── style.css        # CSS styles for the layout and design
├── script.js        # JavaScript file that implements functionality
```

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments
Special thanks to developers contributing to web technologies and providing platforms for collaborative coding and deployment.