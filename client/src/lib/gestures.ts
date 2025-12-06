import * as fp from "fingerpose";

// Define "Thumbs Up" as "A"
const thumbsUpGesture = new fp.GestureDescription('A');
thumbsUpGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
thumbsUpGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.0);
thumbsUpGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 0.9);
thumbsUpGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 0.9);
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  thumbsUpGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  thumbsUpGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}

// Define "Open Palm" as "B" (Standard ASL B is open palm with thumb tucked, but open palm is often used loosely)
const bGesture = new fp.GestureDescription('B');
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  bGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
  bGesture.addDirection(finger, fp.FingerDirection.VerticalUp, 1.0);
}
// Thumb needs to be tucked in for proper B, but we'll be lenient
bGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.9);
bGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 0.5); // Allow some extension

// Define "C" (Curved fingers)
const cGesture = new fp.GestureDescription('C');
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring]) {
  cGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 1.0);
  cGesture.addCurl(finger, fp.FingerCurl.NoCurl, 0.5);
}
cGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.HalfCurl, 0.9);
cGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.FullCurl, 0.5);

// Define "Index Pointing Up" as "D"
const dGesture = new fp.GestureDescription('D');
dGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
dGesture.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
for(let finger of [fp.Finger.Thumb, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  dGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  dGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}

// Define "Fist" as "S" (or "E" or "A" depending on thumb, but "S" is safe for fist)
const sGesture = new fp.GestureDescription('S');
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  sGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  sGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}

// Define "Index + Thumb (Gun shape)" as "L"
const lGesture = new fp.GestureDescription('L');
lGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
lGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalLeft, 1.0);
lGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalRight, 1.0);

lGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
lGesture.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);

for(let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  lGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  lGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}


// Define "Victory/Peace" as "V"
const vGesture = new fp.GestureDescription('V');
vGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
vGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
vGesture.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
vGesture.addDirection(fp.Finger.Middle, fp.FingerDirection.VerticalUp, 1.0);
for(let finger of [fp.Finger.Ring, fp.Finger.Pinky]) {
  vGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  vGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
vGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.5); // Thumb over fingers usually
vGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 0.5);


// Define "Index + Pinky + Thumb" as "I_LOVE_YOU" or "Y" (Pinky + Thumb)
const yGesture = new fp.GestureDescription('Y');
yGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
yGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring]) {
  yGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  yGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}

// Define "Space" (Open Palm with 5 fingers spread)
const spaceGesture = new fp.GestureDescription(' ');
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  spaceGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
}

export const Gestures = [
  thumbsUpGesture,
  bGesture,
  cGesture,
  dGesture,
  sGesture,
  lGesture,
  vGesture,
  yGesture,
  spaceGesture
];
