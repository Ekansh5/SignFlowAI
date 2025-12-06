import { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Copy, Trash2, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TranslationLogProps {
  text: string;
  suggestion: string | null;
  onClear: () => void;
}

export function TranslationLog({ text, suggestion, onClear }: TranslationLogProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [text, suggestion]);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
  };

  const handleSpeak = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="h-full flex flex-col bg-card/50 backdrop-blur-md border border-border/50 rounded-lg overflow-hidden shadow-xl">
      <div className="flex items-center justify-between p-3 border-b border-border/50 bg-muted/20">
        <div className="flex items-center space-x-2 text-primary">
          <Terminal className="w-4 h-4" />
          <span className="text-xs font-mono font-bold tracking-wider">TRANSLATION_LOG</span>
        </div>
        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-primary" onClick={handleSpeak}>
            <Volume2 className="w-3 h-3" />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-primary" onClick={handleCopy}>
            <Copy className="w-3 h-3" />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive" onClick={onClear}>
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      </div>
      
      <div className="flex-1 p-4 font-mono text-sm overflow-auto" ref={scrollRef}>
        <div className="space-y-1">
          <div className="text-muted-foreground text-xs mb-4 opacity-50">
            &gt; Initializing language matrix...<br/>
            &gt; Waiting for input stream...
          </div>
          
          {text.split("").map((char, i) => (
             <motion.span
              key={i}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block text-primary/90 text-lg md:text-xl font-bold"
             >
               {char === " " ? "\u00A0" : char}
             </motion.span>
          ))}

          {/* Word Prediction Ghost Text */}
          {suggestion && (
            <span className="inline-block text-muted-foreground/40 text-lg md:text-xl font-bold ml-0.5">
              {suggestion}
              <span className="text-[10px] ml-1 align-super opacity-70">[SPACE]</span>
            </span>
          )}

          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block w-2 h-5 bg-primary ml-1 align-middle"
          />
        </div>
      </div>

      <div className="p-2 border-t border-border/50 bg-muted/10 text-[10px] font-mono text-muted-foreground flex justify-between">
        <span>BUFFER_SIZE: {text.length} CHARS</span>
        <span>ENCODING: UTF-8</span>
      </div>
    </div>
  );
}
