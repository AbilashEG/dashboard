import { Mic, Send, Volume2 } from 'lucide-react';
import { useState } from 'react';

export default function VoiceAssistant() {
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [listening, setListening] = useState(false);

  // Example pseudo-handler for starting voice recognition (replace with real logic)
  function handleStartListening() {
    setListening(true);
    setTranscript('...');
    // Integrate your preferred STT system here (e.g., Sarvam, browser API)
  }

  function handleStopListening() {
    setListening(false);
    // Example: After stop, send transcript to your AI backend/API and fetch response
    setResponse('How can I help you today?');
  }

  function handleSend() {
    // Send text transcript to backend, get response (placeholder logic here)
    setResponse('Processing your request...');
  }

  return (
    <section className="flex flex-col mx-auto max-w-2xl min-h-[60vh] rounded-2xl shadow-xl bg-white p-8 mt-12">
      <h2 className="font-bold text-2xl text-gold mb-4">Voice Assistant</h2>
      <div className="flex gap-2 items-center mb-6">
        <button
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium shadow 
            ${listening ? 'bg-accentGreen text-dark' : 'bg-gold text-white'} 
            hover:bg-cream transition-all`}
          onClick={listening ? handleStopListening : handleStartListening}
        >
          <Mic className="w-6 h-6" />
          {listening ? 'Listening...' : 'Start Voice Input'}
        </button>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-white font-medium shadow hover:bg-accentGreen transition-all"
          onClick={handleSend}
        >
          <Send className="w-5 h-5" />
          Send
        </button>
      </div>
      <div className="mb-4">
        <label className="font-semibold text-dark mb-1 block">You said:</label>
        <div className="p-3 border rounded-xl min-h-[48px] bg-cream font-medium">{transcript}</div>
      </div>
      <div>
        <label className="font-semibold text-dark mb-1 block">Assistant Reply:</label>
        <div className="p-3 border rounded-xl min-h-[48px] bg-beige font-medium flex items-center gap-2">
          <Volume2 className="w-5 h-5 text-gold" />
          <span>{response}</span>
        </div>
      </div>
    </section>
  );
}
