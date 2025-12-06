import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Scan, Settings, Info, Play, Pause, Hand, Keyboard } from "lucide-react";
import { ASLCamera } from "@/components/ASLCamera";
import { TranslationLog } from "@/components/TranslationLog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import logo from "@assets/generated_images/futuristic_glowing_wireframe_hand_logo.png";
import { predictWord } from "@/lib/predict";

export default function Home() {
  const [isScanning, setIsScanning] = useState(false);
  const [translation, setTranslation] = useState("");
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [lastDetectedTime, setLastDetectedTime] = useState(0);
  const [suggestion, setSuggestion] = useState<string | null>(null);

  // Update suggestion whenever translation changes
  useEffect(() => {
    const nextWord = predictWord(translation);
    setSuggestion(nextWord);
  }, [translation]);

  const handleDetect = (letter: string) => {
    const now = Date.now();
    // Debounce inputs (prevent spamming the same letter too fast)
    // Set to 1000ms (1 second) per user request
    if (now - lastDetectedTime > 1000) {
      if (letter === "Space") {
         // If space is detected and we have a suggestion, accept it first
         if (suggestion) {
           setTranslation(prev => prev + suggestion + " ");
           setSuggestion(null);
         } else {
           setTranslation(prev => prev + " ");
         }
      } else {
        setTranslation(prev => prev + letter);
      }
      setLastDetectedTime(now);
    }
  };

  // Listen for Spacebar to accept suggestion
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" && suggestion) {
        e.preventDefault();
        setTranslation(prev => prev + suggestion + " ");
        setSuggestion(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [suggestion]);

  const handleClear = () => {
    setTranslation("");
    setSuggestion(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden flex flex-col font-sans selection:bg-primary/30">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/5 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
             <div className="w-8 h-8 rounded border border-primary/50 overflow-hidden relative group">
               <img src={logo} alt="SignFlow AI" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
               <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
             </div>
             <div>
               <h1 className="text-xl font-display font-bold tracking-wider text-primary">SIGNFLOW<span className="text-foreground/80">.AI</span></h1>
               <div className="flex items-center space-x-1">
                 <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                 <span className="text-[10px] font-mono text-muted-foreground uppercase">System Online</span>
               </div>
             </div>
          </div>

          <div className="flex items-center space-x-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="hidden md:flex font-mono text-xs">
                  <Info className="w-4 h-4 mr-2" />
                  GESTURES
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 bg-card/95 backdrop-blur border-primary/20">
                <div className="space-y-2">
                  <h4 className="font-display font-bold text-primary">Supported Gestures</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li className="flex justify-between"><span>👍 Thumbs Up</span> <span className="font-mono text-white">A</span></li>
                    <li className="flex justify-between"><span>✌️ Victory</span> <span className="font-mono text-white">V</span></li>
                    <li className="flex justify-between"><span>☝️ Index Up</span> <span className="font-mono text-white">D</span></li>
                    <li className="flex justify-between"><span>✊ Fist</span> <span className="font-mono text-white">S</span></li>
                    <li className="flex justify-between"><span>✋ Open Palm</span> <span className="font-mono text-white">Space</span></li>
                  </ul>
                </div>
              </PopoverContent>
            </Popover>

            <Button variant="outline" size="sm" className="border-primary/20 hover:border-primary/50 hover:bg-primary/10">
              <Settings className="w-4 h-4 mr-2" />
              CONFIG
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 container mx-auto px-4 py-6 md:py-8 overflow-hidden flex flex-col md:flex-row gap-6">
        
        {/* Left Column: Camera Feed */}
        <div className="flex-1 flex flex-col space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-display text-foreground/90 flex items-center">
              <Scan className="w-5 h-5 mr-2 text-primary" />
              VISUAL INPUT
            </h2>
            <div className="flex items-center space-x-3">
               <div className="flex items-center space-x-2">
                 <Switch 
                    id="scanning-mode" 
                    checked={isScanning}
                    onCheckedChange={setIsScanning}
                 />
                 <Label htmlFor="scanning-mode" className={`font-mono text-xs ${isScanning ? 'text-primary' : 'text-muted-foreground'}`}>
                   {isScanning ? 'LIVE_TRACKING' : 'IDLE'}
                 </Label>
               </div>
            </div>
          </div>

          <div className="flex-1 min-h-[400px] md:min-h-[500px] relative">
            <ASLCamera 
              onDetect={handleDetect} 
              isScanning={isScanning}
            />
            {/* Cooldown Indicator */}
            {isScanning && (
              <div className="absolute bottom-0 left-0 w-full h-1 bg-primary/20">
                <div 
                  key={lastDetectedTime}
                  className="h-full bg-primary origin-left"
                  style={{
                    animation: lastDetectedTime ? "cooldown 1s linear forwards" : "none"
                  }}
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
             <Card className="p-4 bg-card/40 border-primary/10 hover:border-primary/30 transition-colors">
               <div className="text-muted-foreground text-xs font-mono mb-1">GESTURE MODEL</div>
               <div className="text-primary font-display text-xl">TENSORFLOW.JS</div>
             </Card>
             <Card className="p-4 bg-card/40 border-primary/10 hover:border-primary/30 transition-colors">
               <div className="text-muted-foreground text-xs font-mono mb-1">TRACKING ENGINE</div>
               <div className="text-secondary font-display text-xl">HANDPOSE</div>
             </Card>
          </div>
        </div>

        {/* Right Column: Output & Controls */}
        <div className="w-full md:w-96 flex flex-col space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-display text-foreground/90 flex items-center">
              <Hand className="w-5 h-5 mr-2 text-secondary" />
              DECODER OUTPUT
            </h2>
          </div>

          <div className="flex-1 min-h-[300px]">
            <TranslationLog 
              text={translation} 
              suggestion={suggestion}
              onClear={handleClear} 
            />
          </div>

          <Card className="p-4 bg-card/50 backdrop-blur border-border/50">
            <h3 className="text-sm font-bold text-muted-foreground mb-4 uppercase tracking-widest font-mono">Control Panel</h3>
            
            <div className="space-y-4">
               <div className="flex items-center justify-between">
                 <Label className="text-sm">Auto-Speak</Label>
                 <Switch checked={autoSpeak} onCheckedChange={setAutoSpeak} />
               </div>
               <Separator className="bg-border/50" />
               
               {/* Manual Input Override */}
               <div className="space-y-2">
                  <Label className="text-xs font-mono text-muted-foreground">MANUAL_OVERRIDE</Label>
                  <div className="flex space-x-2">
                    <Input 
                      placeholder="Type to inject..." 
                      className="h-8 text-xs bg-background/50 font-mono border-primary/20"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          setTranslation(prev => prev + e.currentTarget.value);
                          e.currentTarget.value = '';
                        }
                      }}
                    />
                    <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                       <Keyboard className="w-3 h-3" />
                    </Button>
                  </div>
               </div>

               <Separator className="bg-border/50" />
               
               <Button 
                 className={`w-full font-mono font-bold ${isScanning ? 'bg-destructive hover:bg-destructive/90' : 'bg-primary hover:bg-primary/90 text-primary-foreground'}`}
                 onClick={() => setIsScanning(!isScanning)}
               >
                 {isScanning ? (
                   <>
                     <Pause className="w-4 h-4 mr-2" /> TERMINATE SCAN
                   </>
                 ) : (
                   <>
                     <Play className="w-4 h-4 mr-2" /> INITIATE SCAN
                   </>
                 )}
               </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
