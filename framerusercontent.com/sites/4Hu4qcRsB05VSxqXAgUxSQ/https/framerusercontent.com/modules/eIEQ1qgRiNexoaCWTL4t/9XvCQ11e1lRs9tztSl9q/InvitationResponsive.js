import{jsx as _jsx,jsxs as _jsxs}from"react/jsx-runtime";import{forwardRef,useId,useLayoutEffect,useRef,useState}from"react";const BREAKPOINTS=[768,834,960,1280,1515,1920];// Phones: the 430px design is scaled with transform: scale() (GPU, smooth with
// parallax on iPhone). CSS zoom made scroll effects jitter in iOS Safari.
// Tablet/desktop keep zoom. These rules give the right size before JS runs.
// Tablet/desktop: runs while the HTML is parsed, so the first paint already has
// the right width and zoom (no visible resize when JS loads).
const PRE_SIZE_SCRIPT='(function(){try{var w=document.documentElement.clientWidth;if(!w||window.matchMedia("(max-width: 767.98px)").matches)return;if(document.getElementById("inv-presize"))return;var B=[768,834,960,1280,1515,1920],b=B[0];for(var i=0;i<B.length;i++){if(B[i]<=w)b=B[i];}var s=document.createElement("style");s.id="inv-presize";s.textContent="[data-invitation-layout] > [data-invitation-content]{width:"+b+"px;min-width:"+b+"px;max-width:"+b+"px;zoom:"+(w/b)+"}";document.head.appendChild(s);}catch(e){}})()';const PRE_SCALE_CSS=`
@media (min-width: 320px) and (max-width: 327.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.7535); transform-origin: 50% 0; } }
@media (min-width: 328px) and (max-width: 335.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.7721); transform-origin: 50% 0; } }
@media (min-width: 336px) and (max-width: 343.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.7907); transform-origin: 50% 0; } }
@media (min-width: 344px) and (max-width: 351.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.8093); transform-origin: 50% 0; } }
@media (min-width: 352px) and (max-width: 359.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.8279); transform-origin: 50% 0; } }
@media (min-width: 360px) and (max-width: 367.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.8465); transform-origin: 50% 0; } }
@media (min-width: 368px) and (max-width: 375.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.8651); transform-origin: 50% 0; } }
@media (min-width: 376px) and (max-width: 383.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.8837); transform-origin: 50% 0; } }
@media (min-width: 384px) and (max-width: 391.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.9023); transform-origin: 50% 0; } }
@media (min-width: 392px) and (max-width: 399.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.9209); transform-origin: 50% 0; } }
@media (min-width: 400px) and (max-width: 407.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.9395); transform-origin: 50% 0; } }
@media (min-width: 408px) and (max-width: 415.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.9581); transform-origin: 50% 0; } }
@media (min-width: 416px) and (max-width: 423.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.9767); transform-origin: 50% 0; } }
@media (min-width: 432px) and (max-width: 439.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.0140); transform-origin: 50% 0; } }
@media (min-width: 440px) and (max-width: 447.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.0326); transform-origin: 50% 0; } }
@media (min-width: 448px) and (max-width: 455.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.0512); transform-origin: 50% 0; } }
@media (min-width: 456px) and (max-width: 463.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.0698); transform-origin: 50% 0; } }
@media (min-width: 464px) and (max-width: 471.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.0884); transform-origin: 50% 0; } }
@media (min-width: 472px) and (max-width: 479.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.1070); transform-origin: 50% 0; } }
@media (min-width: 480px) and (max-width: 487.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.1256); transform-origin: 50% 0; } }
@media (min-width: 488px) and (max-width: 495.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.1442); transform-origin: 50% 0; } }
@media (min-width: 496px) and (max-width: 503.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.1628); transform-origin: 50% 0; } }
@media (min-width: 504px) and (max-width: 511.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.1814); transform-origin: 50% 0; } }
@media (min-width: 512px) and (max-width: 519.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.2000); transform-origin: 50% 0; } }
@media (min-width: 520px) and (max-width: 527.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.2186); transform-origin: 50% 0; } }
@media (min-width: 528px) and (max-width: 535.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.2372); transform-origin: 50% 0; } }
@media (min-width: 536px) and (max-width: 543.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.2558); transform-origin: 50% 0; } }
@media (min-width: 544px) and (max-width: 551.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.2744); transform-origin: 50% 0; } }
@media (min-width: 552px) and (max-width: 559.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.2930); transform-origin: 50% 0; } }
@media (min-width: 560px) and (max-width: 567.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.3116); transform-origin: 50% 0; } }
@media (min-width: 568px) and (max-width: 575.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.3302); transform-origin: 50% 0; } }
@media (min-width: 576px) and (max-width: 583.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.3488); transform-origin: 50% 0; } }
@media (min-width: 584px) and (max-width: 591.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.3674); transform-origin: 50% 0; } }
@media (min-width: 592px) and (max-width: 599.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.3860); transform-origin: 50% 0; } }
@media (min-width: 600px) and (max-width: 607.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.4047); transform-origin: 50% 0; } }
@media (min-width: 608px) and (max-width: 615.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.4233); transform-origin: 50% 0; } }
@media (min-width: 616px) and (max-width: 623.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.4419); transform-origin: 50% 0; } }
@media (min-width: 624px) and (max-width: 631.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.4605); transform-origin: 50% 0; } }
@media (min-width: 632px) and (max-width: 639.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.4791); transform-origin: 50% 0; } }
@media (min-width: 640px) and (max-width: 647.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.4977); transform-origin: 50% 0; } }
@media (min-width: 648px) and (max-width: 655.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.5163); transform-origin: 50% 0; } }
@media (min-width: 656px) and (max-width: 663.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.5349); transform-origin: 50% 0; } }
@media (min-width: 664px) and (max-width: 671.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.5535); transform-origin: 50% 0; } }
@media (min-width: 672px) and (max-width: 679.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.5721); transform-origin: 50% 0; } }
@media (min-width: 680px) and (max-width: 687.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.5907); transform-origin: 50% 0; } }
@media (min-width: 688px) and (max-width: 695.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.6093); transform-origin: 50% 0; } }
@media (min-width: 696px) and (max-width: 703.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.6279); transform-origin: 50% 0; } }
@media (min-width: 704px) and (max-width: 711.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.6465); transform-origin: 50% 0; } }
@media (min-width: 712px) and (max-width: 719.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.6651); transform-origin: 50% 0; } }
@media (min-width: 720px) and (max-width: 727.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.6837); transform-origin: 50% 0; } }
@media (min-width: 728px) and (max-width: 735.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.7023); transform-origin: 50% 0; } }
@media (min-width: 736px) and (max-width: 743.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.7209); transform-origin: 50% 0; } }
@media (min-width: 744px) and (max-width: 751.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.7395); transform-origin: 50% 0; } }
@media (min-width: 752px) and (max-width: 759.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.7581); transform-origin: 50% 0; } }
@media (min-width: 760px) and (max-width: 767.98px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.7767); transform-origin: 50% 0; } }
@media (width: 320px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.7442); transform-origin: 50% 0; } }
@media (width: 360px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.8372); transform-origin: 50% 0; } }
@media (width: 375px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.8721); transform-origin: 50% 0; } }
@media (width: 384px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.8930); transform-origin: 50% 0; } }
@media (width: 390px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.9070); transform-origin: 50% 0; } }
@media (width: 393px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.9140); transform-origin: 50% 0; } }
@media (width: 402px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.9349); transform-origin: 50% 0; } }
@media (width: 412px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.9581); transform-origin: 50% 0; } }
@media (width: 414px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.9628); transform-origin: 50% 0; } }
@media (width: 428px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(0.9953); transform-origin: 50% 0; } }
@media (width: 440px) { [data-invitation-layout] > [data-invitation-content] { transform: scale(1.0233); transform-origin: 50% 0; } }
`;export function withProportionalInvitation(Component){return /*#__PURE__*/forwardRef(function ProportionalInvitationOverride(props,forwardedRef){const wrapperRef=useRef(null);const contentRef=useRef(null);const id=useId().replace(/[^a-zA-Z0-9_-]/g,"");const[layout,setLayout]=useState(null);const[contentHeight,setContentHeight]=useState(0);useLayoutEffect(()=>{const wrapper=wrapperRef.current;const content=contentRef.current;if(!wrapper||!content)return;const update=()=>{const width=wrapper.clientWidth;if(!width)return;const mobile=window.matchMedia("(max-width: 767.98px)").matches;let base=430;if(!mobile){base=BREAKPOINTS[0];for(const point of BREAKPOINTS){if(point<=width)base=point;}}const zoom=width/base;setLayout(previous=>previous&&previous.width===base&&previous.mobile===mobile&&Math.abs(previous.zoom-zoom)<1e-4?previous:{width:base,zoom,mobile});};const measure=()=>{const h=content.offsetHeight;setContentHeight(previous=>Math.abs(previous-h)<1?previous:h);};update();measure();const observer=new ResizeObserver(update);observer.observe(wrapper);const contentObserver=new ResizeObserver(measure);contentObserver.observe(content);window.addEventListener("resize",update);return()=>{observer.disconnect();contentObserver.disconnect();window.removeEventListener("resize",update);};},[]);const incomingStyle=props.style??{};const mobile=layout?.mobile??false;const contentStyle={position:"relative",width:layout?layout.width:"100%",minWidth:layout?layout.width:0,maxWidth:layout?layout.width:"none",flexShrink:0};if(layout&&mobile&&Math.abs(layout.zoom-1)>.003){contentStyle.transform=`scale(${layout.zoom})`;contentStyle.transformOrigin="50% 0";}else if(layout&&!mobile){contentStyle.zoom=layout.zoom;}return /*#__PURE__*/_jsxs("div",{ref:wrapperRef,"data-invitation-layout":id,style:{width:"100%",position:"relative",display:"flex",justifyContent:"center",alignItems:"flex-start",overflow:"clip",background:"#FFF0E1",height:layout&&mobile&&contentHeight&&Math.abs(layout.zoom-1)>.003?Math.ceil(contentHeight*layout.zoom):undefined},children:[/*#__PURE__*/_jsx("style",{children:PRE_SCALE_CSS+`
                    @media (min-width: 768px) { html { overflow-y: scroll; } }
                    @media (max-width: 767.98px) {
                        [data-invitation-layout="${id}"] > [data-invitation-content] {
                            width: 430px !important;
                            min-width: 430px !important;
                            max-width: 430px !important;
                        }
                    }
                `}),/*#__PURE__*/_jsx("script",{dangerouslySetInnerHTML:{__html:PRE_SIZE_SCRIPT}}),/*#__PURE__*/_jsx("div",{ref:contentRef,"data-invitation-content":"",style:contentStyle,children:/*#__PURE__*/_jsx(Component,{...props,ref:forwardedRef,style:{...incomingStyle,width:"100%",minWidth:0,maxWidth:"none",height:"auto",flexShrink:0}})})]});});}
export const __FramerMetadata__ = {"exports":{"withProportionalInvitation":{"type":"reactHoc","name":"withProportionalInvitation","annotations":{"framerContractVersion":"1"}},"__FramerMetadata__":{"type":"variable"}}}
//# sourceMappingURL=./InvitationResponsive.map