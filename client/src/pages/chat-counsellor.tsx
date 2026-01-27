import { useState, useRef, useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { CHAT_INITIAL_MESSAGES, generateAIResponse } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Bot, User } from "lucide-react";
import { motion } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatCounsellor() {
  const { profile } = useAppStore();
  const [messages, setMessages] = useState<Message[]>(CHAT_INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const response = generateAIResponse(userMsg.content, profile);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">AI Counsellor</h1>
          <p className="text-muted-foreground">Reasoning based on your profile and goals.</p>
        </div>
      </div>

      <Card className="flex-1 flex flex-col shadow-md overflow-hidden border-primary/20">
        <CardContent className="flex-1 p-0 overflow-hidden relative bg-muted/10">
          <ScrollArea className="h-full p-6">
            <div className="space-y-6">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm
                      ${msg.role === "assistant" 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-white dark:bg-slate-700 text-foreground"
                      }`}
                  >
                    {msg.role === "assistant" ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
                  </div>
                  <div
                    className={`max-w-[80%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed
                      ${msg.role === "assistant"
                        ? "bg-white dark:bg-slate-800 border border-border rounded-tl-none"
                        : "bg-primary text-primary-foreground rounded-tr-none"
                      }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <Bot className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="bg-white dark:bg-slate-800 border border-border p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce delay-75" />
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce delay-150" />
                  </div>
                </motion.div>
              )}
              <div ref={scrollRef} />
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="p-4 bg-white dark:bg-slate-900 border-t border-border">
          <form onSubmit={handleSend} className="flex w-full gap-2">
            <Input
              placeholder="Ask about universities, visa risks, or curriculum fit..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 h-12 bg-muted/20"
            />
            <Button type="submit" size="icon" className="h-12 w-12 shadow-md" disabled={!input.trim() || isTyping}>
              <Send className="w-5 h-5" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
