'use client';

import { useState, useRef, useEffect } from 'react';
import { nanoid } from 'nanoid';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Bot, Send, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AnalyzeQuizAnswersInput } from '@/ai/flows/analyze-quiz-answers';
import { chatWithMentor, type ChatWithMentorInput } from '@/ai/flows/chat-with-mentor';
import { Avatar, AvatarFallback } from './ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { useLanguageStore } from '@/stores/language-store';

type ChatDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userProfile: AnalyzeQuizAnswersInput['userProfile'];
};

type Message = {
  id: string;
  role: 'user' | 'model';
  content: string;
};

export default function ChatDialog({ open, onOpenChange, userProfile }: ChatDialogProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const { text } = useLanguageStore();

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);
  
  useEffect(() => {
    // Greet the user when the chat opens for the first time
    if (open && messages.length === 0) {
      setIsLoading(true);
      chatWithMentor({
        history: [],
        userProfile: {
          name: userProfile.name,
          age: userProfile.age,
          education: userProfile.education,
          interest: userProfile.interest,
        }
      }).then(response => {
        setMessages([{ id: nanoid(), role: 'model', content: response }]);
      }).catch(error => {
        console.error("Error with initial greeting:", error);
        toast({
            variant: 'destructive',
            title: text.chatError,
            description: text.chatErrorDescription,
        });
      }).finally(() => {
        setIsLoading(false);
      });
    }
  }, [open, messages.length, userProfile, toast, text]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: nanoid(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const chatHistory = [...messages, userMessage].map(({ role, content }) => ({ role, content }));
      const response = await chatWithMentor({
        history: chatHistory,
        userProfile: {
          name: userProfile.name,
          age: userProfile.age,
          education: userProfile.education,
          interest: userProfile.interest,
        },
      });
      setMessages(prev => [...prev, { id: nanoid(), role: 'model', content: response }]);
    } catch (error) {
      console.error("Error chatting with mentor:", error);
      toast({
        variant: 'destructive',
        title: text.chatError,
        description: text.chatSendMessageError,
      });
      // Optional: remove the user's message if the API call fails
      setMessages(prev => prev.filter(msg => msg.id !== userMessage.id));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg h-[70vh] flex flex-col p-0 gap-0">
        <DialogHeader className="p-4 border-b">
          <DialogTitle className="flex items-center gap-2 font-headline text-accent">
            <Bot className="h-6 w-6" />
            {text.chatWithAiMentor}
          </DialogTitle>
          <DialogDescription>
            {text.chatDescription}
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map(message => (
              <div
                key={message.id}
                className={cn(
                  'flex items-start gap-3',
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {message.role === 'model' && (
                  <Avatar className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center">
                    <Bot className="h-5 w-5" />
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-[75%] rounded-lg p-3 text-sm',
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary'
                  )}
                >
                  {message.content}
                </div>
                {message.role === 'user' && (
                  <Avatar className="w-8 h-8 bg-muted text-muted-foreground flex items-center justify-center">
                     <User className="h-5 w-5" />
                  </Avatar>
                )}
              </div>
            ))}
             {isLoading && (
              <div className="flex items-start gap-3 justify-start">
                <Avatar className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center">
                  <Bot className="h-5 w-5" />
                </Avatar>
                <div className="bg-secondary rounded-lg p-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse delay-0"></span>
                    <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse delay-150"></span>
                    <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse delay-300"></span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="p-4 border-t">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={text.askYourMentor}
              className="flex-1"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
