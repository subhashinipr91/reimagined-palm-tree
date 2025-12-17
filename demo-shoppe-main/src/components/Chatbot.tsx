import { useState, useRef, useEffect } from 'react';
import { Send, X, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const botResponses: Record<string, string> = {
  'default': "I'm here to help with questions about our products and services. Could you please rephrase or ask something else?",
  'what products do you offer?': 'We offer a wide range of Siddha and herbal formulations including:\n\n• Capsules for various health conditions\n• Thailam (medicated oils) for external application\n• Kudineer herbal decoctions\n• Syrups for respiratory and digestive health\n• Traditional formulations passed down through generations\n\nBrowse our Shop section to explore our full product range.',
  'how can i place an order?': 'Placing an order is simple:\n\n1. Browse our products in the Shop\n2. Add items to your cart\n3. Proceed to checkout\n4. Enter your shipping details\n5. Complete payment\n\nYou\'ll receive an order confirmation email once your order is placed.',
  'what is siddha medicine?': 'Siddha medicine is one of the oldest traditional medicine systems, originating in South India. It focuses on:\n\n• Balance of body, mind, and spirit\n• Natural healing using herbs and minerals\n• Long-term health rather than temporary relief\n• Prevention and holistic wellness\n\nAt Crescent Siddha Pharma, we follow authentic Siddha principles in all our formulations.',
  'do you ship internationally?': 'Yes, we offer international shipping to select countries. Shipping costs and delivery times vary by destination.\n\nDuring checkout, you can enter your address to see if we ship to your location and view the shipping costs.',
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Welcome to Crescent Siddha Pharma! 🌿\n\nHow can I help you today with your wellness journey?',
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase().trim();
    
    for (const [key, response] of Object.entries(botResponses)) {
      if (key !== 'default' && lowerMessage.includes(key.replace('?', ''))) {
        return response;
      }
    }
    
    if (lowerMessage.includes('product') || lowerMessage.includes('offer') || lowerMessage.includes('sell')) {
      return botResponses['what products do you offer?'];
    }
    if (lowerMessage.includes('order') || lowerMessage.includes('buy') || lowerMessage.includes('purchase')) {
      return botResponses['how can i place an order?'];
    }
    if (lowerMessage.includes('siddha') || lowerMessage.includes('traditional') || lowerMessage.includes('ayurved')) {
      return botResponses['what is siddha medicine?'];
    }
    if (lowerMessage.includes('ship') || lowerMessage.includes('deliver') || lowerMessage.includes('international')) {
      return botResponses['do you ship internationally?'];
    }
    
    return botResponses['default'];
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(inputValue);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        isBot: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {isOpen ? (
        <Card className="fixed bottom-24 right-4 w-80 h-96 shadow-2xl z-50 border-border bg-background">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="font-medium">Crescent Siddha Pharma Assistant</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <CardContent className="p-0 h-[calc(100%-4rem)] flex flex-col">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                      message.isBot
                        ? 'bg-secondary text-secondary-foreground'
                        : 'bg-primary text-primary-foreground'
                    }`}
                  >
                    {message.text.split('\n').map((line, i) => (
                      <p key={i} className={i > 0 ? 'mt-2' : ''}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            <div className="border-t border-border p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
                <Button
                  onClick={handleSend}
                  size="icon"
                  className="h-10 w-10"
                  disabled={!inputValue.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 h-12 w-12 rounded-full shadow-lg z-50"
          size="icon"
        >
          <MessageCircle className="h-5 w-5" />
        </Button>
      )}
    </>
  );
}