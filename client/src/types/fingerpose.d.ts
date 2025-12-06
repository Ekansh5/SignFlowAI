declare module 'fingerpose' {
  export class GestureDescription {
    constructor(name: string);
    addCurl(finger: any, curl: any, contribution?: number): void;
    addDirection(finger: any, direction: any, contribution?: number): void;
  }

  export class GestureEstimator {
    constructor(gestures: GestureDescription[]);
    estimate(landmarks: any[], minConfidence: number): Promise<{
      poseData: any;
      gestures: Array<{ name: string; score: number; confidence: number }>;
    }>;
  }

  export const Finger: {
    Thumb: number;
    Index: number;
    Middle: number;
    Ring: number;
    Pinky: number;
  };

  export const FingerCurl: {
    NoCurl: number;
    HalfCurl: number;
    FullCurl: number;
  };

  export const FingerDirection: {
    VerticalUp: number;
    VerticalDown: number;
    HorizontalLeft: number;
    HorizontalRight: number;
    DiagonalUpRight: number;
    DiagonalUpLeft: number;
    DiagonalDownRight: number;
    DiagonalDownLeft: number;
  };
}
