import { useState, useEffect, useRef, useCallback } from "react";
import Webcam from "react-webcam";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, AlertCircle, Fingerprint, Activity, Loader2 } from "lucide-react";
import * as tf from "@tensorflow/tfjs";
import * as handpose from "@tensorflow-models/handpose";
import * as fp from "fingerpose";
import { Gestures } from "@/lib/gestures";

interface ASLCameraProps {
  onDetect: (letter: string) => void;
  isScanning: boolean;
}

export function ASLCamera({ onDetect, isScanning }: ASLCameraProps) {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isLoadingModel, setIsLoadingModel] = useState(true);
  const [model, setModel] = useState<handpose.HandPose | null>(null);
  const [detectedGesture, setDetectedGesture] = useState<string | null>(null);

  // Dwell Timer Refs
  const lastGestureRef = useRef<string | null>(null);
  const holdStartRef = useRef<number>(0);
  const [holdProgress, setHoldProgress] = useState(0);
  
  // Configuration
  const HOLD_DURATION = 1200; // ms to hold before confirming

  // Load Handpose Model
  useEffect(() => {
    const loadModel = async () => {
      try {
        console.log("Loading Handpose model...");
        await tf.ready();
        const net = await handpose.load();
        setModel(net);
        setIsLoadingModel(false);
        console.log("Handpose model loaded.");
      } catch (err) {
        console.error("Failed to load model", err);
        setIsLoadingModel(false);
      }
    };
    loadModel();
  }, []);

  // Detection Loop
  useEffect(() => {
    let animationFrameId: number;

    const detect = async () => {
      if (
        isScanning &&
        model &&
        webcamRef.current &&
        webcamRef.current.video?.readyState === 4
      ) {
        const video = webcamRef.current.video;
        const videoWidth = video.videoWidth;
        const videoHeight = video.videoHeight;

        // Set canvas dimensions to match video
        if (canvasRef.current) {
          canvasRef.current.width = videoWidth;
          canvasRef.current.height = videoHeight;
        }

        // Detect hand
        const hand = await model.estimateHands(video);

        if (hand.length > 0 && canvasRef.current) {
          const ctx = canvasRef.current.getContext("2d");
          if (ctx) {
            ctx.clearRect(0, 0, videoWidth, videoHeight);
            
            // Draw Skeleton
            drawHand(hand[0].landmarks, ctx);

            // Estimate Gesture
            const gestureEstimator = new fp.GestureEstimator(Gestures);
            // Lowered threshold to 7.5 from 8.5
            const gesture = await gestureEstimator.estimate(hand[0].landmarks, 7.5);

            if (gesture.gestures && gesture.gestures.length > 0) {
               // Find gesture with highest score
               const bestGesture = gesture.gestures.reduce((prev: any, current: any) => {
                 return (prev.score > current.score) ? prev : current;
               });
               
               // Log for debugging
               // console.log("Best match:", bestGesture.name, bestGesture.score);

               // Threshold for score
               if (bestGesture.score > 8) {
                 const currentName = bestGesture.name;
                 setDetectedGesture(currentName);

                 // Dwell Logic
                 if (currentName === lastGestureRef.current) {
                   const elapsed = Date.now() - holdStartRef.current;
                   const progress = Math.min((elapsed / HOLD_DURATION) * 100, 100);
                   setHoldProgress(progress);

                   if (elapsed > HOLD_DURATION) {
                     onDetect(currentName);
                     // Reset to prevent rapid fire of same letter (require release or wait)
                     // For now, just reset timer so it fires again if held (handled by debounce in parent)
                     // Or we can force a "release" logic.
                     // Let's just reset timer to allow re-triggering slowly
                     holdStartRef.current = Date.now(); 
                     setHoldProgress(0);
                   }
                 } else {
                   // New gesture detected
                   lastGestureRef.current = currentName;
                   holdStartRef.current = Date.now();
                   setHoldProgress(0);
                 }
               } else {
                 // Low confidence
                 setDetectedGesture(null);
                 setHoldProgress(0);
                 lastGestureRef.current = null;
               }
            } else {
               setDetectedGesture(null);
               setHoldProgress(0);
               lastGestureRef.current = null;
            }
          }
        } else if (canvasRef.current) {
           // Clear canvas if no hand detected
           const ctx = canvasRef.current.getContext("2d");
           ctx?.clearRect(0, 0, videoWidth, videoHeight);
           setDetectedGesture(null);
           setHoldProgress(0);
           lastGestureRef.current = null;
        }
      }
      animationFrameId = requestAnimationFrame(detect);
    };

    if (isScanning) {
      detect();
    } else {
       // Clear canvas when not scanning
       if (canvasRef.current) {
         const ctx = canvasRef.current.getContext("2d");
         ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
       }
       setHoldProgress(0);
       lastGestureRef.current = null;
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isScanning, model, onDetect]);

  const drawHand = (landmarks: number[][], ctx: CanvasRenderingContext2D) => {
    // Define finger connections
    const fingers = [
      [0, 1, 2, 3, 4], // Thumb
      [0, 5, 6, 7, 8], // Index
      [0, 9, 10, 11, 12], // Middle
      [0, 13, 14, 15, 16], // Ring
      [0, 17, 18, 19, 20], // Pinky
    ];

    // Draw connections
    ctx.strokeStyle = "#00FFFF"; // Cyan
    ctx.lineWidth = 2;

    fingers.forEach((finger) => {
      ctx.beginPath();
      ctx.moveTo(landmarks[finger[0]][0], landmarks[finger[0]][1]);
      for (let i = 1; i < finger.length; i++) {
        ctx.lineTo(landmarks[finger[i]][0], landmarks[finger[i]][1]);
      }
      ctx.stroke();
    });

    // Draw joints
    ctx.fillStyle = "#FF00FF"; // Magenta
    landmarks.forEach((point) => {
      ctx.beginPath();
      ctx.arc(point[0], point[1], 4, 0, 2 * Math.PI);
      ctx.fill();
    });
  };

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
        className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-normal grayscale-[0.2] contrast-110"
        videoConstraints={{
          facingMode: "user",
          width: 640,
          height: 480
        }}
      />

      {/* Canvas Overlay for Skeleton */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover z-20"
      />

      {/* Loading State */}
      {isLoadingModel && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-50">
          <div className="flex flex-col items-center space-y-2">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <p className="text-xs font-mono text-primary animate-pulse">LOADING NEURAL NETWORK...</p>
          </div>
        </div>
      )}

      {/* No Permission State */}
      {hasPermission === false && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/90 z-50">
          <div className="text-center space-y-4 p-6 max-w-md">
            <AlertCircle className="w-12 h-12 text-destructive mx-auto" />
            <h3 className="text-xl font-display text-destructive">Camera Access Denied</h3>
            <p className="text-muted-foreground">
              Neural interface requires visual input. Please enable camera access in your browser settings.
            </p>
          </div>
        </div>
      )}

      {/* HUD Elements */}
      <div className="absolute inset-0 z-30 pointer-events-none p-4 flex flex-col justify-between">
        {/* Top HUD */}
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-2 bg-black/40 backdrop-blur-sm p-2 rounded border border-primary/20">
            <Camera className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-xs font-mono text-primary/80">
               SENSOR: {hasPermission ? 'ONLINE' : 'OFFLINE'}
            </span>
          </div>
          <div className="flex flex-col items-end space-y-1">
            <span className="text-xs font-mono text-primary/60">MODEL: HANDPOSE_V1</span>
             {detectedGesture && (
               <div className="flex flex-col items-end gap-1">
                 <motion.div 
                   initial={{ scale: 0.8, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   className="bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-bold"
                 >
                   DETECTED: {detectedGesture}
                 </motion.div>
                 {/* Dwell Indicator */}
                 <div className="w-16 h-1 bg-primary/20 rounded overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all duration-100 ease-linear"
                      style={{ width: `${holdProgress}%` }}
                    />
                 </div>
               </div>
             )}
          </div>
        </div>

        {/* Center Reticle - Simplified */}
        <AnimatePresence>
          {isScanning && !isLoadingModel && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-dashed border-primary/50 rounded-full"
            >
               {/* Circular Progress for Dwell */}
               {detectedGesture && holdProgress > 0 && (
                 <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                   <circle 
                      cx="50" cy="50" r="48" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="1"
                      className="text-primary transition-all duration-100"
                      strokeDasharray="301.59" // 2 * PI * 48
                      strokeDashoffset={301.59 - (301.59 * holdProgress) / 100}
                   />
                 </svg>
               )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom HUD */}
        <div className="flex justify-between items-end">
          <div className="bg-black/40 backdrop-blur-sm p-2 rounded border border-primary/20">
             <div className="flex items-center space-x-2">
               <Fingerprint className={`w-4 h-4 ${isScanning ? 'text-primary' : 'text-muted-foreground'}`} />
               <span className="text-xs font-mono text-primary/80">
                 TRACKING: {isScanning ? 'ACTIVE' : 'STANDBY'}
               </span>
             </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 justify-end">
              <Activity className="w-4 h-4 text-primary" />
              <span className="text-xs font-mono text-primary/80">STATUS: {isLoadingModel ? 'INIT' : 'READY'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
