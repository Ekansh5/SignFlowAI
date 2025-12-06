import * as fp from "fingerpose";

// Define "Thumbs Up" as "A" (Simulation for demo)
const thumbsUpGesture = new fp.GestureDescription('A');
thumbsUpGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl);
thumbsUpGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.0);
thumbsUpGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 0.25);
thumbsUpGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 0.25);
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  thumbsUpGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  thumbsUpGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}

// Define "Open Palm" as "Space"
const openPalmGesture = new fp.GestureDescription(' ');
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  openPalmGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
}

// Define "Victory/Peace" as "V"
const victoryGesture = new fp.GestureDescription('V');
victoryGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
victoryGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
victoryGesture.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
victoryGesture.addDirection(fp.Finger.Middle, fp.FingerDirection.VerticalUp, 1.0);
victoryGesture.addCurl(fp.Finger.Ring, fp.FingerCurl.FullCurl, 1.0);
victoryGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.FullCurl, 1.0);
victoryGesture.addCurl(fp.Finger.Ring, fp.FingerCurl.HalfCurl, 0.9);
victoryGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.HalfCurl, 0.9);

// Define "Index Pointing Up" as "D" (Rough approximation)
const pointUpGesture = new fp.GestureDescription('D');
pointUpGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
pointUpGesture.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
for(let finger of [fp.Finger.Thumb, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  pointUpGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  pointUpGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}

// Define "Fist" as "S"
const fistGesture = new fp.GestureDescription('S');
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  fistGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  fistGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}

export const Gestures = [
  thumbsUpGesture,
  openPalmGesture,
  victoryGesture,
  pointUpGesture,
  fistGesture
];
