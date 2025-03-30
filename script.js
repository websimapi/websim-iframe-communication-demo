// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    const messageInput = document.getElementById('messageInput');
    const sendButton = document.getElementById('sendButton');
    const messageHistory = document.getElementById('messageHistory');
    const iframeContainer = document.getElementById('iframeContainer');
    
    // 1. Create iframe
    const iframe = document.createElement('iframe');
    iframe.src = 'https://6bxig1fct4_e08y0ddwf.c.websim.ai/?v=1&__websim_origin=https%3A%2F%2Fwebsim.ai';
    iframe.width = '100%';
    iframe.height = '400px';
    iframeContainer.appendChild(iframe);
    
    // Function to add message to the message history
    function addMessage(text, type) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', type);
        messageElement.textContent = text;
        messageHistory.appendChild(messageElement);
        messageHistory.scrollTop = messageHistory.scrollHeight;
    }
    
    // Function to send message to iframe
    function sendMessage() {
        const messageText = messageInput.value.trim();
        if (!messageText) return;
        
        // Send message to iframe
        iframe.contentWindow.postMessage({
            type: 'message',
            text: messageText
        }, 'https://6bxig1fct4_e08y0ddwf.c.websim.ai');
        
        // Add message to history
        addMessage(`You: ${messageText}`, 'sent');
        
        // Clear input
        messageInput.value = '';
    }
    
    // Event listeners
    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    
    // 2. Listen for messages from iframe
    window.addEventListener('message', (event) => {
        // Check origin for security
        if (event.origin !== 'https://6bxig1fct4_e08y0ddwf.c.websim.ai') return;
        
        console.log('Message from iframe:', event.data);
        
        // Handle different message types
        if (event.data.type === 'message') {
            addMessage(`Iframe: ${event.data.text}`, 'received');
            
            // Send response back
            iframe.contentWindow.postMessage({
                type: 'response',
                text: 'Message received by parent: ' + event.data.text
            }, 'https://6bxig1fct4_e08y0ddwf.c.websim.ai');
        } else if (event.data.type === 'response') {
            addMessage(`Iframe response: ${event.data.text}`, 'received');
        }
    });
    
    // Initial instruction
    addMessage('Welcome! Send a message to the iframe below.', 'received');
});

