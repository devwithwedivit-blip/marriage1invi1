import{jsx as _jsx,jsxs as _jsxs}from"react/jsx-runtime";import{useRef,useEffect}from"react";import{motion,useMotionValue,useSpring,useTransform,useAnimationFrame}from"framer-motion";import{addPropertyControls,ControlType,useIsStaticRenderer}from"framer";/**
 * Hanging Bell / Chime — cursor-reactive pendulum, with sound
 *
 * - Top anchor is fixed (transform-origin: top center)
 * - At rest, the bell sways continuously with a very slow, gentle
 *   ambient motion (like a light breeze) — it's never fully still.
 * - Desktop: when the cursor comes near, it swings further (bigger
 *   amplitude) and plays a single "Ting" on entry.
 * - Mobile / touch: hover proximity doesn't exist, so a tap on the
 *   bell triggers the same bigger swing + "Ting" sound.
 * - Motion is spring-based (slow, heavy, a few decaying oscillations),
 *   not a fixed keyframe animation — it responds fluidly to input.
 * - A second, slightly lazier spring drives the flower cluster so it
 *   trails the bell for a layered, natural feel.
 *
 * Drop this onto the canvas, then in the panel:
 *   - set "Image" to your own bell/flower asset (a tall PNG/SVG with
 *     the string cropped to the top of the frame works best)
 *   - set "Sound" to an mp3/wav/ogg chime sound
 */export default function HangingBellChime(props){const{image,proximityRadius,maxAngle,stiffness,damping,mass,flowerLag,width,height,sound,soundEnabled,volume,soundCooldown,idleAmplitude,idlePeriod,tapImpulseMs}=props;const containerRef=useRef(null);const isStatic=useIsStaticRenderer();const inViewRef=useRef(true);const audioElRef=useRef(null);const lastPlayedRef=useRef(0);const wasInRangeRef=useRef(false);const unlockedRef=useRef(false);const tapTimeoutRef=useRef(null);// Two additive contributions combine into the final spring target:
//  - idleAngle: a continuous slow sine wave (the "resting" sway)
//  - interactiveAngle: extra swing from cursor proximity or a tap
const idleAngle=useMotionValue(0);const interactiveAngle=useMotionValue(0);const targetAngle=useMotionValue(0);// Continuously drive the idle sway — this never stops, so the bell
// is always gently moving even when nobody is interacting with it.
useAnimationFrame(t=>{// Skip all work on the editor canvas and whenever the bell is
// scrolled out of view — the sway is invisible then anyway.
if(isStatic||!inViewRef.current)return;const periodMs=Math.max(idlePeriod,.5)*1e3;const phase=t%periodMs/periodMs;const sway=Math.sin(phase*Math.PI*2)*idleAmplitude;idleAngle.set(sway);targetAngle.set(sway+interactiveAngle.get());});// Spring-smoothed rotation for the main bell body.
// Low stiffness + low damping = slow period, visible decaying swing.
const bellRotation=useSpring(targetAngle,{stiffness,damping,mass});// Flowers lag slightly behind the bell (overlapping-action feel)
const flowerRotation=useSpring(bellRotation,{stiffness:stiffness*.7,damping:damping*.9,mass:mass*flowerLag});// Subtle flower "trail" translate for extra life
const flowerX=useTransform(flowerRotation,[-maxAngle,maxAngle],[-6,6]);// Only run the sway / cursor-proximity work while the bell is
// actually on screen (plus a little margin).
useEffect(()=>{const el=containerRef.current;if(!el||typeof IntersectionObserver==="undefined"){inViewRef.current=true;return;}const io=new IntersectionObserver(([entry])=>{inViewRef.current=entry.isIntersecting;},{rootMargin:"200px"});io.observe(el);return()=>io.disconnect();},[]);// Create/refresh the audio element whenever the sound asset changes
useEffect(()=>{if(!sound){audioElRef.current=null;return;}const el=new Audio(sound);el.preload="none";audioElRef.current=el;},[sound]);// Browsers block audio until the page has seen a real user gesture.
// Unlock on the first click/keydown anywhere, so the desktop
// cursor-proximity chime (which isn't a gesture on its own) is free
// to play automatically later.
//
// Touch is deliberately excluded: mobile only ever plays sound via a
// direct tap on the bell (handleTap below), which is already a real
// gesture and needs no priming. Priming here on touch is not just
// unnecessary — on iOS Safari/WebKit it's actively harmful: `volume`
// is not respected on <audio> elements there (it always plays at
// full/system volume), and pausing immediately after play() commonly
// rejects the play promise, so `unlockedRef` never gets set and the
// "silent" priming clip audibly retries on every touch, including
// the start of every scroll gesture.
useEffect(()=>{function unlock(e){if("pointerType"in e&&e.pointerType==="touch")return;if(unlockedRef.current||!audioElRef.current)return;const el=audioElRef.current;el.muted=true;el.play().then(()=>{el.pause();el.currentTime=0;el.muted=false;unlockedRef.current=true;}).catch(()=>{el.muted=false;/* will retry unlock on next gesture */});}window.addEventListener("pointerdown",unlock);window.addEventListener("keydown",unlock);return()=>{window.removeEventListener("pointerdown",unlock);window.removeEventListener("keydown",unlock);};},[sound]);function playChime(){if(!soundEnabled||!audioElRef.current)return;const now=performance.now();if(now-lastPlayedRef.current<soundCooldown)return;lastPlayedRef.current=now;// Clone the node so overlapping/rapid triggers don't cut each
// other off — each play gets its own instance.
const base=audioElRef.current;const instance=base.cloneNode(true);instance.volume=volume;instance.play().catch(()=>{/* ignored — likely still pre-gesture on first load */});}// DESKTOP: cursor proximity. Hover near the bell -> bigger swing +
// one "Ting" on entry. Move away -> extra swing fades, leaving just
// the idle sway. Mouse-only: touch pointers don't hover, so they
// never fire this and rely on the tap handler below instead.
useEffect(()=>{function handlePointerMove(e){if(!inViewRef.current)return;if(e.pointerType&&e.pointerType!=="mouse")return;const el=containerRef.current;if(!el)return;const rect=el.getBoundingClientRect();const anchorX=rect.left+rect.width/2;const centerY=rect.top+rect.height*.55;const dx=e.clientX-anchorX;const dy=e.clientY-centerY;const distance=Math.sqrt(dx*dx+dy*dy);if(distance<proximityRadius){// Closer cursor = stronger nudge. Normalize 0..1
const intensity=1-distance/proximityRadius;const direction=dx===0?0:dx/Math.abs(dx);interactiveAngle.set(direction*intensity*maxAngle);// Edge-triggered chime: play once on entering range, not
// continuously while the cursor lingers inside it.
if(!wasInRangeRef.current){playChime();}wasInRangeRef.current=true;}else{// Outside radius: fade the extra swing back to zero —
// the idle sway (driven separately) keeps going regardless.
interactiveAngle.set(0);wasInRangeRef.current=false;}}window.addEventListener("pointermove",handlePointerMove);return()=>window.removeEventListener("pointermove",handlePointerMove);},[proximityRadius,maxAngle,interactiveAngle,soundEnabled,volume,soundCooldown]);// MOBILE / TOUCH (and desktop click as a bonus): tapping the bell
// gives it a one-off push — bigger swing + one "Ting" — then it
// settles back into its idle sway, same as the hover case.
function handleTap(e){const el=containerRef.current;if(!el)return;const rect=el.getBoundingClientRect();const anchorX=rect.left+rect.width/2;const dx=e.clientX-anchorX;const direction=dx===0?1:dx/Math.abs(dx);interactiveAngle.set(direction*maxAngle);playChime();if(tapTimeoutRef.current)clearTimeout(tapTimeoutRef.current);tapTimeoutRef.current=setTimeout(()=>{interactiveAngle.set(0);},tapImpulseMs);}useEffect(()=>{return()=>{if(tapTimeoutRef.current)clearTimeout(tapTimeoutRef.current);};},[]);return /*#__PURE__*/_jsx("div",{ref:containerRef,onPointerDown:handleTap,role:"img","aria-label":"Hanging bell with flowers",style:{width,height,display:"flex",justifyContent:"center",alignItems:"flex-start",cursor:"pointer",touchAction:"manipulation"},children:/*#__PURE__*/_jsxs(motion.div,{style:{width:"100%",height:"100%",transformOrigin:"50% 0%",rotate:bellRotation,willChange:"transform"},children:[/*#__PURE__*/_jsx(motion.div,{style:{width:"100%",height:"100%",transformOrigin:"50% 0%"},children:image?/*#__PURE__*/_jsx("img",{src:image,alt:"Hanging bell",draggable:false,style:{width:"100%",height:"100%",objectFit:"contain",userSelect:"none",pointerEvents:"none"}}):/*#__PURE__*/_jsx(PlaceholderBell,{})}),/*#__PURE__*/_jsx(motion.div,{style:{position:"absolute",left:"50%",bottom:"10%",x:flowerX,translateX:"-50%",pointerEvents:"none"}})]})});}// Simple inline placeholder so the component renders something
// before you swap in your real bell/flower artwork.
function PlaceholderBell(){return /*#__PURE__*/_jsxs("svg",{viewBox:"0 0 200 400",width:"100%",height:"100%",children:[/*#__PURE__*/_jsx("line",{x1:"100",y1:"0",x2:"100",y2:"120",stroke:"#8a7a63",strokeWidth:"3"}),/*#__PURE__*/_jsx("circle",{cx:"100",cy:"120",r:"6",fill:"#8a7a63"}),/*#__PURE__*/_jsx("path",{d:"M100 130 C 60 160, 55 230, 75 260 L125 260 C145 230, 140 160, 100 130 Z",fill:"#c9a86a",stroke:"#8a7a63",strokeWidth:"2"}),/*#__PURE__*/_jsx("circle",{cx:"100",cy:"270",r:"8",fill:"#8a7a63"}),/*#__PURE__*/_jsxs("g",{transform:"translate(100,275)",children:[/*#__PURE__*/_jsx("circle",{r:"14",cx:"-18",cy:"8",fill:"#e58fb0"}),/*#__PURE__*/_jsx("circle",{r:"14",cx:"18",cy:"8",fill:"#e58fb0"}),/*#__PURE__*/_jsx("circle",{r:"14",cx:"0",cy:"-16",fill:"#e58fb0"}),/*#__PURE__*/_jsx("circle",{r:"8",cy:"0",fill:"#f6d94a"})]})]});}addPropertyControls(HangingBellChime,{image:{type:ControlType.Image,title:"Image"},width:{type:ControlType.Number,title:"Width",defaultValue:200,min:50,max:800},height:{type:ControlType.Number,title:"Height",defaultValue:400,min:50,max:1e3},proximityRadius:{type:ControlType.Number,title:"Trigger Radius",defaultValue:220,min:50,max:600,step:10},maxAngle:{type:ControlType.Number,title:"Max Angle (deg)",defaultValue:18,min:2,max:45,step:1},stiffness:{type:ControlType.Number,title:"Stiffness",defaultValue:40,min:5,max:200,step:1,description:"Lower = slower, heavier swing"},damping:{type:ControlType.Number,title:"Damping",defaultValue:6,min:1,max:40,step:.5,description:"Lower = more oscillations before settling"},mass:{type:ControlType.Number,title:"Mass",defaultValue:1.5,min:.2,max:5,step:.1},flowerLag:{type:ControlType.Number,title:"Flower Lag",defaultValue:1.6,min:1,max:4,step:.1,description:"How much the flower cluster trails the bell"},sound:{type:ControlType.File,title:"Sound",allowedFileTypes:["mp3","wav","ogg"],description:"Chime sound played when the cursor first nudges the bell"},soundEnabled:{type:ControlType.Boolean,title:"Sound On",defaultValue:true},volume:{type:ControlType.Number,title:"Volume",defaultValue:.6,min:0,max:1,step:.05},soundCooldown:{type:ControlType.Number,title:"Sound Cooldown (ms)",defaultValue:500,min:0,max:3e3,step:50,description:"Minimum time between chime plays"},idleAmplitude:{type:ControlType.Number,title:"Idle Sway (deg)",defaultValue:2.5,min:0,max:15,step:.5,description:"How far it gently sways at rest, with nobody nearby"},idlePeriod:{type:ControlType.Number,title:"Idle Period (s)",defaultValue:5,min:1,max:20,step:.5,description:"Seconds per full idle sway cycle — higher is slower"},tapImpulseMs:{type:ControlType.Number,title:"Tap Impulse (ms)",defaultValue:180,min:50,max:1e3,step:10,description:"How long a mobile tap holds the extra swing before releasing"}});
export const __FramerMetadata__ = {"exports":{"default":{"type":"reactComponent","name":"HangingBellChime","slots":[],"annotations":{"framerContractVersion":"1"}},"__FramerMetadata__":{"type":"variable"}}}
//# sourceMappingURL=./Bell.map