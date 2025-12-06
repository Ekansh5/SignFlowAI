import { useState, useEffect, useRef, useCallback } from "react";
import Webcam from "react-webcam";
import { motion, AnimatePresence } from "framer-motion";
import { Scan, Maximize, AlertCircle, Camera, Activity, Fingerprint } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ASLCameraProps {
  onDetect: (letter: string) => void;
  isScanning: boolean;
}

const MOCK_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ   ";

export function ASLCamera({ onDetect, isScanning }: ASLCameraProps) {
  const webcamRef = useRef<Webcam>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [landmarks, setLandmarks] = useState<{ x: number; y: number }[]>([]);

  // Simulate "Detection" loop
  useEffect(() => {
    if (!isScanning) {
      setLandmarks([]);
      return;
    }

    const interval = setInterval(() => {
      // Randomly "detect" a letter every 1-3 seconds
      if (Math.random() > 0.8) {
        const letter = MOCK_LETTERS[Math.floor(Math.random() * MOCK_LETTERS.length)];
        onDetect(letter);
      }
      
      // Update simulated landmarks
      const newLandmarks = Array.from({ length: 5 }).map(() => ({
        x: 40 + Math.random() * 20,
        y: 40 + Math.random() * 20,
      }));
      setLandmarks(newLandmarks);

    }, 200);

    return () => clearInterval(interval);
  }, [isScanning, onDetect]);

  const handleUserMedia = useCallback(() => {
    setHasPermission(true);
  }, []);

  const handleUserMediaError = useCallback(() => {
    setHasPermission(false);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[400px] bg-black rounded-lg overflow-hidden border border-border/50 shadow-2xl shadow-primary/5 group">
      {/* Grid Overlay */}
      <div className="absolute inset-0 z-10 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Camera Feed */}
      <Webcam
        ref={webcamRef}
        audio={false}
        screenshotFormat="image/jpeg"
        onUserMedia={handleUserMedia}
        onUserMediaError={handleUserMediaError}
        className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-screen grayscale-[0.3] contrast-125"
        videoConstraints={{
          facingMode: "user",
          width: 1280,
          height: 720
        }}
      />

      {/* No Permission State */}
      {hasPermission === false && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/90 z-50">
          <div className="text-center space-y-4 p-6 max-w-md">
            <AlertCircle className="w-12 h-12 text-destructive mx-auto" />
            <h3 className="text-xl font-display text-destructive">Camera Access Denied</h3>
            <p className="text-muted-foreground">
              Neural interface requires visual input. Please enable camera access in your browser settings to initialize detection protocols.
            </p>
          </div>
        </div>
      )}

      {/* HUD Elements */}
      <div className="absolute inset-0 z-20 pointer-events-none p-4 flex flex-col justify-between">
        {/* Top HUD */}
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-2 bg-black/40 backdrop-blur-sm p-2 rounded border border-primary/20">
            <Camera className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-xs font-mono text-primary/80">OPTICAL_SENSOR_01: ACTIVE</span>
          </div>
          <div className="flex flex-col items-end space-y-1">
            <span className="text-xs font-mono text-primary/60">LATENCY: 12ms</span>
            <span className="text-xs font-mono text-primary/60">CONFIDENCE: {(Math.random() * 10 + 85).toFixed(1)}%</span>
          </div>
        </div>

        {/* Center Reticle - only shows when scanning */}
        <AnimatePresence>
          {isScanning && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-primary/30 rounded-lg flex items-center justify-center"
            >
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />
              
              {/* Simulated Hand Skeleton */}
              <svg className="w-full h-full opacity-40 animate-pulse" viewBox="0 0 100 100">
                {landmarks.map((point, i) => (
                  <motion.circle
                    key={i}
                    cx={point.x}
                    cy={point.y}
                    r="1.5"
                    fill="currentColor"
                    className="text-primary"
                    animate={{
                      cx: point.x + Math.random() * 5 - 2.5,
                      cy: point.y + Math.random() * 5 - 2.5,
                    }}
                    transition={{ duration: 0.2 }}
                  />
                ))}
              </svg>

              <motion.div
                className="absolute w-full h-1 bg-primary/50 blur-[2px]"
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom HUD */}
        <div className="flex justify-between items-end">
          <div className="bg-black/40 backdrop-blur-sm p-2 rounded border border-primary/20">
             <div className="flex items-center space-x-2">
               <Fingerprint className="w-4 h-4 text-primary" />
               <span className="text-xs font-mono text-primary/80">HAND_TRACKING: {isScanning ? 'ENGAGED' : 'STANDBY'}</span>
             </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 justify-end">
              <Activity className="w-4 h-4 text-primary" />
              <span className="text-xs font-mono text-primary/80">SYSTEM_STATUS: NORMAL</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
