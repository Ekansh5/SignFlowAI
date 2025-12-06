import { useState } from "react";
import { motion } from "framer-motion";
import { Scan, Settings, Info, Play, Pause, Hand } from "lucide-react";
import { ASLCamera } from "@/components/ASLCamera";
import { TranslationLog } from "@/components/TranslationLog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import logo from "@assets/generated_images/futuristic_glowing_wireframe_hand_logo.png";

export default function Home() {
  const [isScanning, setIsScanning] = useState(false);
  const [translation, setTranslation] = useState("");
  const [autoSpeak, setAutoSpeak] = useState(false);

  const handleDetect = (letter: string) => {
    setTranslation(prev => {
      // Logic to prevent duplicate rapid inputs or handle spacing
      if (prev.endsWith(letter) && letter !== " ") return prev;
      return prev + letter;
    });
  };

  const handleClear = () => {
    setTranslation("");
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
            <Button variant="ghost" size="sm" className="hidden md:flex font-mono text-xs">
              <Info className="w-4 h-4 mr-2" />
              DOCS
            </Button>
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
          </div>

          <div className="grid grid-cols-2 gap-4">
             <Card className="p-4 bg-card/40 border-primary/10 hover:border-primary/30 transition-colors">
               <div className="text-muted-foreground text-xs font-mono mb-1">GESTURE MODEL</div>
               <div className="text-primary font-display text-xl">ASL-V4.2</div>
             </Card>
             <Card className="p-4 bg-card/40 border-primary/10 hover:border-primary/30 transition-colors">
               <div className="text-muted-foreground text-xs font-mono mb-1">FPS</div>
               <div className="text-secondary font-display text-xl">60.0</div>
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
            <TranslationLog text={translation} onClear={handleClear} />
          </div>

          <Card className="p-4 bg-card/50 backdrop-blur border-border/50">
            <h3 className="text-sm font-bold text-muted-foreground mb-4 uppercase tracking-widest font-mono">Control Panel</h3>
            
            <div className="space-y-4">
               <div className="flex items-center justify-between">
                 <Label className="text-sm">Auto-Speak</Label>
                 <Switch checked={autoSpeak} onCheckedChange={setAutoSpeak} />
               </div>
               <Separator className="bg-border/50" />
               <div className="flex items-center justify-between">
                 <Label className="text-sm">High Contrast</Label>
                 <Switch />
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
