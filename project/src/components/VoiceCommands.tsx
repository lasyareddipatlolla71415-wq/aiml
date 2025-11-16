import { useState } from 'react';
import { Mic, MicOff, MessageSquare } from 'lucide-react';

export function VoiceCommands() {
  const [isListening, setIsListening] = useState(false);
  const [lastCommand, setLastCommand] = useState('');

  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Mock voice recognition
      setTimeout(() => {
        const commands = [
          'Show high risk transactions',
          'Block all transactions from New York',
          'Generate fraud report',
          'Set risk threshold to 85%'
        ];
        setLastCommand(commands[Math.floor(Math.random() * commands.length)]);
        setIsListening(false);
      }, 2000);
    }
  };

  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
        <MessageSquare className="w-5 h-5 text-green-400" />
        Voice Commands
      </h3>
      
      <div className="text-center">
        <button
          onClick={toggleListening}
          className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
            isListening 
              ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
              : 'bg-green-500 hover:bg-green-600'
          }`}
        >
          {isListening ? <MicOff className="w-8 h-8 text-white" /> : <Mic className="w-8 h-8 text-white" />}
        </button>
        
        <p className="text-slate-400 text-sm mt-2">
          {isListening ? 'Listening...' : 'Click to start voice command'}
        </p>
        
        {lastCommand && (
          <div className="mt-3 p-2 bg-slate-700/50 rounded text-sm text-slate-300">
            Last: "{lastCommand}"
          </div>
        )}
      </div>
    </div>
  );
}