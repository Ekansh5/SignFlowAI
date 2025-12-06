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

// Define "Open Palm" as "B"
const bGesture = new fp.GestureDescription('B');
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  bGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
  bGesture.addDirection(finger, fp.FingerDirection.VerticalUp, 1.0);
}
bGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.9);
bGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 0.5);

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

// Define "Fist" as "E" or "S" 
// S is Thumb over fingers (fist)
const sGesture = new fp.GestureDescription('S');
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  sGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  sGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}

// Define "F" (OK sign)
const fGesture = new fp.GestureDescription('F');
fGesture.addCurl(fp.Finger.Index, fp.FingerCurl.FullCurl, 1.0);
fGesture.addCurl(fp.Finger.Index, fp.FingerCurl.HalfCurl, 0.9);
fGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);
fGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.9);
for(let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  fGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
  fGesture.addDirection(finger, fp.FingerDirection.VerticalUp, 1.0);
}

// Define "H" (Index and Middle horizontal) - tricky for static, assume horizontal
const hGesture = new fp.GestureDescription('H');
hGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
hGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
hGesture.addDirection(fp.Finger.Index, fp.FingerDirection.HorizontalLeft, 1.0);
hGesture.addDirection(fp.Finger.Index, fp.FingerDirection.HorizontalRight, 1.0);
hGesture.addDirection(fp.Finger.Middle, fp.FingerDirection.HorizontalLeft, 1.0);
hGesture.addDirection(fp.Finger.Middle, fp.FingerDirection.HorizontalRight, 1.0);
for(let finger of [fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
  hGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// Define "I" (Pinky Up)
const iGesture = new fp.GestureDescription('I');
iGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
iGesture.addDirection(fp.Finger.Pinky, fp.FingerDirection.VerticalUp, 1.0);
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring]) {
  iGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  iGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}

// Define "K" (Peace sign with thumb in between - hard to distinguish from V, but let's try)
const kGesture = new fp.GestureDescription('K');
kGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
kGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
kGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0); // Thumb up/forward
kGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 0.9);
for(let finger of [fp.Finger.Ring, fp.Finger.Pinky]) {
  kGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// Define "L"
const lGesture = new fp.GestureDescription('L');
lGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
lGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalLeft, 1.0);
lGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalRight, 1.0);
lGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
lGesture.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
for(let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  lGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// Define "O"
const oGesture = new fp.GestureDescription('O');
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  oGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 1.0);
  oGesture.addCurl(finger, fp.FingerCurl.FullCurl, 0.5); // Tighter O
}

// Define "R" (Crossed fingers - approximated as Index/Middle straight and close)
const rGesture = new fp.GestureDescription('R');
rGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
rGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
// Fingers crossed is hard, so we rely on them being up and close together without thumb out
for(let finger of [fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
  rGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// Define "U" (Index + Middle together straight up)
const uGesture = new fp.GestureDescription('U');
uGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
uGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
uGesture.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
uGesture.addDirection(fp.Finger.Middle, fp.FingerDirection.VerticalUp, 1.0);
for(let finger of [fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
  uGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// Define "V"
const vGesture = new fp.GestureDescription('V');
vGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
vGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
vGesture.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpLeft, 0.9);
vGesture.addDirection(fp.Finger.Index, fp.FingerDirection.DiagonalUpRight, 0.9);
vGesture.addDirection(fp.Finger.Middle, fp.FingerDirection.DiagonalUpLeft, 0.9);
vGesture.addDirection(fp.Finger.Middle, fp.FingerDirection.DiagonalUpRight, 0.9);
for(let finger of [fp.Finger.Ring, fp.Finger.Pinky, fp.Finger.Thumb]) {
  vGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// Define "W" (3 fingers up)
const wGesture = new fp.GestureDescription('W');
wGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
wGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
wGesture.addCurl(fp.Finger.Ring, fp.FingerCurl.NoCurl, 1.0);
for(let finger of [fp.Finger.Thumb, fp.Finger.Pinky]) {
  wGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// Define "Y" (Pinky + Thumb)
const yGesture = new fp.GestureDescription('Y');
yGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
yGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring]) {
  yGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// Define "Space" (Open Palm)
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
  fGesture,
  hGesture,
  iGesture,
  kGesture,
  lGesture,
  oGesture,
  rGesture,
  uGesture,
  vGesture,
  wGesture,
  yGesture,
  spaceGesture
];
