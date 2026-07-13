window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new window.SpeechRecognition();
recognition.lang = 'pt-BR';
recognition.interimResults = false;

recognition.onresult = (event) => {
    const speechResult = event.results[0][0].transcript.toLowerCase();
    console.log('Comando recebido: ', speechResult);
    
    if (speechResult.includes('nova ordem')) {
        alert('Comando para nova ordem de serviço recebido!');
    }
};

recognition.onerror = (event) => {
    console.error('Erro no reconhecimento de fala: ', event.error);
};

recognition.start();
