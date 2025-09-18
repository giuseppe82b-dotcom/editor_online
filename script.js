const htmlCode = document.getElementById('html-code');
const cssCode = document.getElementById('css-code');
const jsCode = document.getElementById('js-code');
const outputFrame = document.getElementById('output-frame');

const loadButtons = document.querySelectorAll('.load-btn');
const downloadButtons = document.querySelectorAll('.download-btn');

// Funzione principale per aggiornare l'output
function updateOutput() {
    const combinedCode = `
        <html>
            <head>
                <style>${cssCode.value}</style>
            </head>
            <body>
                ${htmlCode.value}
                <script>${jsCode.value}</script>
            </body>
        </html>
    `;
    outputFrame.contentWindow.document.open();
    outputFrame.contentWindow.document.write(combinedCode);
    outputFrame.contentWindow.document.close();
}

// Funzione per il download di un file
function downloadFile(filename, content, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type }));
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// Funzione per gestire il caricamento dei file
function handleFileUpload(editorId) {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = `.${editorId}`; // Imposta il tipo di file accettato (.html, .css, .js)
    
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const content = event.target.result;
                switch (editorId) {
                    case 'html':
                        htmlCode.value = content;
                        break;
                    case 'css':
                        cssCode.value = content;
                        break;
                    case 'js':
                        jsCode.value = content;
                        break;
                }
                updateOutput();
            };
            reader.readAsText(file);
        }
    };
    fileInput.click();
}

// Ascoltatori di eventi per i pulsanti di caricamento
loadButtons.forEach(button => {
    button.addEventListener('click', () => {
        const editorId = button.dataset.editor;
        handleFileUpload(editorId);
    });
});

// Ascoltatori di eventi per i pulsanti di download
downloadButtons.forEach(button => {
    button.addEventListener('click', () => {
        const editorId = button.dataset.editor;
        let content, filename, type;

        switch (editorId) {
            case 'html':
                content = htmlCode.value;
                filename = 'index.html';
                type = 'text/html';
                break;
            case 'css':
                content = cssCode.value;
                filename = 'style.css';
                type = 'text/css';
                break;
            case 'js':
                content = jsCode.value;
                filename = 'script.js';
                type = 'text/javascript';
                break;
        }
        downloadFile(filename, content, type);
    });
});

// Ascolta i cambiamenti nelle textarea per aggiornare l'output in tempo reale
htmlCode.addEventListener('input', updateOutput);
cssCode.addEventListener('input', updateOutput);
jsCode.addEventListener('input', updateOutput);

// Chiamata iniziale per mostrare qualcosa al caricamento della pagina
updateOutput();