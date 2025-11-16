import { useState } from 'react';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export function FraudChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your Fraud Detection Assistant. Ask me about payment fraud detection questions or type 'help' for categories.",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const fraudQuestions = {
    'user behavior': [
      "Is the user attempting to make a payment from a new device or unrecognized IP address?",
      "Is the user logging in from a different location than usual (geo-location mismatch)?",
      "Has the user made multiple failed login attempts before payment?",
      "Is the payment being initiated at an unusual time (late night activity)?",
      "Is the account showing abnormal behavior compared to historical patterns?"
    ],
    'transaction patterns': [
      "Is the transaction amount significantly higher than the user's usual payments?",
      "Is the user making multiple small payments rapidly (possible card testing)?",
      "Is the payment frequency unusually high compared to normal?",
      "Is there a sudden spike in international payments?",
      "Is the user repeatedly trying to pay after card declines?"
    ],
    'device security': [
      "Is the payment happening through a VPN, proxy, or Tor network?",
      "Is the device displaying suspicious fingerprints (changed browser, OS, or system)?",
      "Has the user recently changed SIM card or mobile network?",
      "Is the device jailbroken/rooted?",
      "Is the account accessed using automation tools or bots?"
    ],
    'payment method': [
      "Is the card or UPI ID flagged in previous fraud attempts?",
      "Is the card used in this transaction already reported stolen or compromised?",
      "Does the transaction involve risky merchants or newly created accounts?",
      "Is the payer using multiple payment methods unusually quickly?",
      "Is the transaction coming from a high-risk country?"
    ],
    'fraud signals': [
      "Are there signs of account takeover (password reset, profile changes)?",
      "Has the user recently updated sensitive data (email, phone, address)?",
      "Is the customer avoiding two-factor authentication (2FA)?",
      "Is there evidence of suspicious linking of bank accounts/UPIs?",
      "Are multiple users using the same device to make payments?"
    ],
    'ml scoring': [
      "What is the fraud probability score for this transaction?",
      "Do ML models detect patterns similar to known fraud clusters?",
      "Does the transaction violate any anomaly detection thresholds?",
      "Is the risk score above the predefined cut-off to block the payment?",
      "Does the system require manual review?"
    ],
    'merchant checks': [
      "Is the merchant newly onboarded and making sudden high-value transactions?",
      "Are multiple refunds or chargebacks occurring for the merchant?",
      "Is the merchant receiving payments from multiple suspicious accounts?",
      "Is there a pattern of money laundering-like behavior?",
      "Are rapid signups leading directly to payments?"
    ],
    'post transaction': [
      "Are multiple refund requests being raised quickly after payment?",
      "Is there a pattern of chargebacks on the account?",
      "Does the transaction align with the user's purchase history?",
      "Are there follow-up transactions showing coordinated fraud?",
      "Did the system generate an alert requiring investigation?"
    ]
  };

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('help') || input.includes('categories')) {
      return "Here are the fraud detection categories:\n\n🔵 user behavior\n🔵 transaction patterns\n🔵 device security\n🔵 payment method\n🔵 fraud signals\n🔵 ml scoring\n🔵 merchant checks\n🔵 post transaction\n\nType any category name to see related questions!";
    }

    for (const [category, questions] of Object.entries(fraudQuestions)) {
      if (input.includes(category.replace(' ', ''))) {
        return `${category.toUpperCase()} Questions:\n\n${questions.map((q, i) => `${i + 1}. ${q}`).join('\n\n')}`;
      }
    }

    if (input.includes('fraud') || input.includes('detection')) {
      return "I can help you with fraud detection questions across 8 categories. Type 'help' to see all categories or ask about a specific area like 'user behavior' or 'transaction patterns'.";
    }

    return "I didn't understand that. Type 'help' to see available fraud detection categories, or ask about specific areas like 'user behavior', 'transaction patterns', etc.";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      isBot: false,
      timestamp: new Date()
    };

    const botResponse: Message = {
      id: messages.length + 2,
      text: getBotResponse(input),
      isBot: true,
      timestamp: new Date()
    };

    setMessages([...messages, userMessage, botResponse]);
    setInput('');
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-cyan-600 hover:bg-cyan-700 text-white p-4 rounded-full shadow-lg z-50"
      >
        🤖
      </button>

      {isOpen && (
        <div className="fixed bottom-20 right-6 w-96 h-96 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl z-50 flex flex-col">
          <div className="bg-slate-700 p-4 rounded-t-xl border-b border-slate-600">
            <div className="flex justify-between items-center">
              <h3 className="text-white font-semibold">Fraud Detection Assistant</h3>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-xs p-3 rounded-lg ${
                  message.isBot 
                    ? 'bg-slate-700 text-slate-200' 
                    : 'bg-cyan-600 text-white'
                }`}>
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-700">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about fraud detection..."
                className="flex-1 bg-slate-700 text-white px-3 py-2 rounded-lg text-sm"
              />
              <button
                onClick={sendMessage}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg text-sm"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}