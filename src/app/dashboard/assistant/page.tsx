"use client";

import { useState, useRef, useEffect, FormEvent } from 'react';
import { useActions, useUIState } from 'ai/rsc';
import { nanoid } from 'nanoid';
import { User, Bot, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { EmergencyChatbotInput } from '@/ai/flows/chatbot';
import { emergencyChatbot } from '@/ai/flows/chatbot';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input || isLoading) return;

    const userMessage: Message = { id: nanoid(), role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Prepare history for the API call
      const historyForApi = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        content: msg.content
      }));

      const chatbotInput: EmergencyChatbotInput = {
        query: input,
        history: historyForApi
      };
      
      const result = await emergencyChatbot(chatbotInput);
      
      const assistantMessage: Message = {
        id: nanoid(),
        role: 'assistant',
        content: result.response,
      };
      setMessages((prev) => [...prev, assistantMessage]);

    } catch (error) {
      console.error("Error calling chatbot AI:", error);
      const errorMessage: Message = {
        id: nanoid(),
        role: 'assistant',
        content: "I'm sorry, I'm having trouble connecting right now. Please try again later.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="assistant" className="py-12 md:py-24 h-[calc(100vh-10rem)]">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 h-full">
        <Card className="h-full flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot /> AI Assistant
            </CardTitle>
            <CardDescription>
              Ask for immediate guidance on first aid and emergency situations.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col gap-4 overflow-hidden">
            <ScrollArea className="flex-grow pr-4" ref={scrollAreaRef}>
              <div className="space-y-6">
                {messages.map((m) => (
                  <div key={m.id} className={`flex items-start gap-4 ${m.role === 'user' ? 'justify-end' : ''}`}>
                    {m.role === 'assistant' && (
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>AI</AvatarFallback>
                      </Avatar>
                    )}
                    <div className={`rounded-lg p-3 max-w-[80%] ${m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                      <p className="text-sm whitespace-pre-wrap">{m.content}</p>
                    </div>
                    {m.role === 'user' && (
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                 {messages.length === 0 && (
                    <div className="text-center text-muted-foreground pt-12">
                      <p>Welcome to the LifeLine GH Assistant.</p>
                      <p className="text-sm">You can ask questions like "What are the symptoms of a heart attack?" or "How do I help someone who is choking?".</p>
                       <p className="text-xs mt-4">For immediate danger, please use the SOS button.</p>
                    </div>
                 )}
              </div>
            </ScrollArea>
            <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t pt-4">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask for help..."
                className="flex-grow"
                disabled={isLoading}
              />
              <Button type="submit" size="icon" disabled={isLoading || !input}>
                {isLoading ? <Loader2 className="animate-spin" /> : <Send />}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
