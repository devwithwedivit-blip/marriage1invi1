import{jsx as _jsx}from"react/jsx-runtime";import{forwardRef}from"react";import{LayoutGroup}from"framer-motion";// Performance overrides. They change nothing visually.
/**
 * Countdown isolation.
 *
 * The countdown's digits animate with AnimatePresence. When a digit's exit
 * animation finishes, AnimatePresence asks the nearest LayoutGroup to
 * re-render. Inside the big "Wedding Invitation" component that group is the
 * whole page, so every second the entire page re-rendered, which caused the
 * scroll stutter. Giving the countdown its own LayoutGroup keeps that
 * re-render inside the countdown.
 */export function withIsolatedLayoutGroup(Component){return /*#__PURE__*/forwardRef(function IsolatedLayoutGroup(props,ref){return /*#__PURE__*/_jsx(LayoutGroup,{id:"countdown-isolated",inherit:false,children:/*#__PURE__*/_jsx(Component,{...props,ref:ref})});});}
export const __FramerMetadata__ = {"exports":{"withIsolatedLayoutGroup":{"type":"reactHoc","name":"withIsolatedLayoutGroup","annotations":{"framerContractVersion":"1"}},"__FramerMetadata__":{"type":"variable"}}}
//# sourceMappingURL=./PerformanceOverrides.map