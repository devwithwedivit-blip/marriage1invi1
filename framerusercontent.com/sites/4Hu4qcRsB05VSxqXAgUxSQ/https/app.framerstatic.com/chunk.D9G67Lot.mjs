import React from "react";

//#region ../../shared/src/encodeSVGForURL.ts
function encodeSVGForURL(svg) {
	return `data:image/svg+xml,${svg.replaceAll("#", "%23").replaceAll("'", "%27").replaceAll("\"", "%22")}`;
}

//#endregion
//#region ../../library/src/utils/utils.ts
function isFunction(value) {
	return typeof value === "function";
}
function isBoolean(value) {
	return typeof value === "boolean";
}
function isString(value) {
	return typeof value === "string";
}
function isNumber(value) {
	return Number.isFinite(value);
}
function isArray(value) {
	return Array.isArray(value);
}
function isObject(value) {
	return value !== null && typeof value === "object" && !isArray(value);
}
function isEmptyObject(object) {
	for (const _ in object) return false;
	return true;
}
function isUndefined(value) {
	return typeof value === "undefined";
}
function isNull(value) {
	return value === null;
}
function isNullish(value) {
	return value == null;
}
function isValidDate(value) {
	return value instanceof Date && !Number.isNaN(value.getTime());
}
function isGenerator(value) {
	return isObject(value) && isFunction(value.return);
}
function isPromiseLike(value) {
	return isObject(value) && isFunction(value.then);
}
function isPromise(value) {
	return value instanceof Promise;
}
const noop = () => {};
const isWindow = typeof window !== "undefined";
/**
* Determines if the provided userAgent is a bot that likely executes JavaScript.
*
* @internal
*/
const isBot = /* @__PURE__ */ (() => isWindow && (navigator.webdriver || /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(navigator.userAgent)))();
const supportsRequestIdleCallback = /* @__PURE__ */ (() => isWindow && typeof window.requestIdleCallback === "function")();
const requestIdleCallback = /* @__PURE__ */ (() => supportsRequestIdleCallback ? window.requestIdleCallback : setTimeout)();
/**
* Returns a data URI for the given SVG string that can be used in CSS.
*
* Encodes only `#` (https://www.phpied.com/truth-encoding-svg-data-uris/) and `'` for use in `url('...')`.
*/
function encodeSVGForCSS(svg) {
	return `url('${encodeSVGForURL(svg)}')`;
}
function getPleaseReportMessage(message, error) {
	const formattedError = error instanceof Error ? error.stack ?? error.message : error;
	return `${message ? `${message}\n` : ""}In case the issue persists, report this to the Framer team via https://www.framer.com/contact/${formattedError ? `:\n${formattedError}` : "."}`;
}
const noopSubscribe = () => noop;
const returnTrue = () => true;
const returnFalse = () => false;

//#endregion
//#region ../../library/src/utils/assert.ts
/**
* Throws an error when the condition is falsy, optionally pass in a message to
* describe the error.
*
* Best to use asserts where data is about to be stored. Then errors are caught
* early, close to the cause. Otherwise data with broken expectation might hang
* around, only to cause errors when used later on, with no pointer back to what
* caused that bad state.
*
* Note that when an assert fails, consider that a fatal error caused by buggy
* code. The program should halt, or perhaps do some kind of high level
* recovery, and the bug should be reported and fixed. Asserts are not well
* suited to use as defensive programming, but are good to use to quickly
* highlight mistakes while writing new code.
*
* Also note asserts should not have side effects, the program should continue
* to work when asserts are compiled away. Because asserts might be compiled
* away in production code.
*
* And finally, the condition should be cheap, and the message should be a
* static string. For anything computed pass a side-effect-free function
* (e.g. `() => \`unexpected ${JSON.stringify(value)}\``), it only runs on
* failure.
*/
function assert(condition, message) {
	if (condition) return;
	if (typeof message === "function") try {
		message = message();
	} catch {
		message = "(assert message threw)";
	}
	if (typeof message === "string" && message.length > 2048) message = message.slice(0, 2048) + "…";
	const e = Error(message ? "Assertion Error: " + message : "Assertion Error");
	if (e.stack) try {
		const lines = e.stack.split("\n");
		if (lines[1]?.includes("assert")) {
			lines.splice(1, 1);
			e.stack = lines.join("\n");
		} else if (lines[0]?.includes("assert")) {
			lines.splice(0, 1);
			e.stack = lines.join("\n");
		}
	} catch {}
	throw e;
}
/**
* Asserts that a code path is never entered. Additionally, asserts that the provided
* value is evaluated to `never` by the type system, which means all possible discrete
* types have been exhaustively checked by the time this statement is reached.
*/
function assertNever(x, error) {
	if (error instanceof Error) throw error;
	if (error !== void 0) throw new Error(String(error));
	throw new Error(x ? `Unexpected value: ${x}` : "Application entered invalid state");
}

//#endregion
//#region ../../library/src/utils/safeWindow.ts
const mockWindow = {
	addEventListener: () => {},
	removeEventListener: () => {},
	dispatchEvent: () => false,
	ResizeObserver: void 0,
	onpointerdown: false,
	onpointermove: false,
	onpointerup: false,
	ontouchstart: false,
	ontouchmove: false,
	ontouchend: false,
	onmousedown: false,
	onmousemove: false,
	onmouseup: false,
	devicePixelRatio: 1,
	scrollX: 0,
	scrollY: 0,
	location: {
		hash: "",
		hostname: "",
		href: "",
		origin: "",
		pathname: "",
		search: ""
	},
	document: {
		baseURI: "",
		cookie: "",
		referrer: null
	},
	setTimeout: () => 0,
	clearTimeout: () => {},
	setInterval: () => 0,
	clearInterval: () => {},
	requestAnimationFrame: () => 0,
	cancelAnimationFrame: () => {},
	requestIdleCallback: () => 0,
	getSelection: () => null,
	matchMedia: (query) => {
		return {
			matches: false,
			media: query,
			onchange: () => {},
			addEventListener: () => {},
			removeEventListener: () => {},
			addListener: () => {},
			removeListener: () => {},
			dispatchEvent: () => false
		};
	},
	innerHeight: 0,
	innerWidth: 0,
	SVGSVGElement: {},
	open: function(_url, _target, _features) {},
	__framer_events: []
};
/**
* Creates a server-safe reference to `window`, returning a mock if none is available.
*
* @internal
*/
const safeWindow = !isWindow ? mockWindow : window;

//#endregion
//#region ../../library/src/render/types/RenderEnvironment.ts
/**
* The screenshot lambda runs the project on this host to force an export target state.
* RenderEnvironment can change at runtime, but this shouldn’t.
*
* @internal
*/
function isScreenshotFramerHost() {
	return safeWindow.location.origin === "https://screenshot.framer.invalid";
}
/**
* @internal
*/
const RenderEnvironment = /* @__PURE__ */ (() => ({
	target: isScreenshotFramerHost() ? "EXPORT" : "PREVIEW",
	zoom: 1
}))();
/**
* This is used to temporarily execute a task in a different render environment (for example during export)
* @internal
*/
function executeInRenderEnvironment(customEnvironment, task) {
	const previousEnvironment = Object.assign({}, RenderEnvironment);
	Object.assign(RenderEnvironment, customEnvironment);
	const result = task();
	Object.assign(RenderEnvironment, previousEnvironment);
	return result;
}
/**
* This function sets the global render environment Framer Core uses to render.
* Because it sets global state, there should be only one thing responsable for calling it in every react app (e.g. Vekter and Preview)
* @internal
*/
function setGlobalRenderEnvironment(environment) {
	Object.assign(RenderEnvironment, environment);
}
/**
* @internal
*/
function useRenderEnvironment(target, zoom) {
	let willChangeElements = false;
	if (RenderEnvironment.target !== target) {
		RenderEnvironment.target = target;
		willChangeElements = true;
	}
	if (RenderEnvironment.zoom !== zoom) RenderEnvironment.zoom = zoom;
	return { willChangeElements };
}
const RenderTarget = {
	/**
	* The component is to be rendered for the Framer canvas.
	*
	* @remarks
	* ```jsx
	* function App() {
	*   if (RenderTarget.current() === RenderTarget.canvas) {
	*     return <CanvasComponent />
	*   }
	*   return <DefaultComponent />
	* }
	* ```
	*/
	canvas: "CANVAS",
	/**
	* The component is to be rendered for export.
	*
	* @remarks
	* ```jsx
	* function App() {
	*   if (RenderTarget.current() === RenderTarget.export) {
	*     return <ExportComponent />
	*   }
	*   return <DefaultComponent />
	* }
	* ```
	*/
	export: "EXPORT",
	/**
	* The component is to be rendered as a preview thumbnail, for example in the
	* component panel.
	*
	* @remarks
	* ```jsx
	* function App() {
	*   if (RenderTarget.current() === RenderTarget.thumbnail) {
	*     return <Thumbnail />
	*   }
	*   return <DefaultComponent />
	* }
	* ```
	*/
	thumbnail: "THUMBNAIL",
	/**
	* The component is being rendered in the preview window.
	*
	* @remarks
	* ```jsx
	* function App() {
	*   React.useEffect(() => {
	*     if (RenderTarget.current() === RenderTarget.preview) {
	*       // Do something in preview.
	*     }
	*   })
	*   return <DefaultComponent />
	* }
	* ```
	*/
	preview: "PREVIEW",
	/**
	* Returns the current `RenderTarget` allowing components to apply
	* different behaviors depending on the environment.
	*
	* @remarks
	* ```jsx
	* function App() {
	*   if (RenderTarget.current() === RenderTarget.thumbnail) {
	*     return <PreviewIcon />
	*   }
	*   return <Frame>...</Frame>
	* }
	* ```
	*/
	current: () => RenderEnvironment.target,
	/**
	* Returns true if the current `RenderTarget` has performance restrictions.
	* Use this to avoid doing heavy work in these contexts because they may
	* bail on the rendering if the component takes too long.
	*
	* @remarks
	* ```jsx
	* function App() {
	*   if (RenderTarget.hasRestrictions()) {
	*     return <SomePlaceholder />
	*   }
	*   return <RichPreviewContent />
	* }
	* ```
	*/
	hasRestrictions: () => {
		const target = RenderEnvironment.target;
		if (target === "CANVAS") return true;
		if (target === "EXPORT") return true;
		return false;
	}
};

//#endregion
//#region ../../library/src/render/utils/setDocumentStyles.ts
const defaultCache = /* @__PURE__ */ new Set();
let defaultSheet;
/**
* Add CSS to the document.
*
* @param cssRule - CSS rule to add to the document
*/
function injectCSSRule(cssRule, sheet, cache = defaultCache) {
	if (!cssRule || cache.has(cssRule) || typeof document === "undefined") return;
	cache.add(cssRule);
	if (!sheet) {
		if (!defaultSheet) {
			const styleElement = document.createElement("style");
			styleElement.setAttribute("type", "text/css");
			styleElement.setAttribute("data-framer-css", "true");
			if (!document.head) {
				console.warn("not injecting CSS: the document is missing a <head> element");
				return;
			}
			document.head.appendChild(styleElement);
			if (styleElement.sheet) defaultSheet = styleElement.sheet;
			else {
				console.warn("not injecting CSS: injected <style> element does not have a sheet", styleElement);
				return;
			}
		}
		sheet = defaultSheet;
	}
	try {
		sheet.insertRule(cssRule, sheet.cssRules.length);
	} catch {}
}

//#endregion
//#region ../../library/src/render/presentation/Forms/formData.ts
const HONEYPOT_FIELD_NAME = "__framer";
function isBlankFormValue(value) {
	return /^\p{White_Space}*$/u.test(value);
}
/**
* Form field names in DOM order, including fields the browser omits from FormData (e.g. unchecked
* checkboxes). Call while honeypot fields still use their `__framer`-prefixed submission names.
*
* NOTE: form-fields-header-stability — Only fields mounted at submit time are reported. Variant /
* visibility conditionals that unmount inputs still produce different Framer-Form-Fields headers
* across submissions; fixing that needs a design-time field list, not a smarter DOM walk.
*/
function getFormFieldNames(form) {
	const names = /* @__PURE__ */ new Set();
	for (const element of form.elements) {
		if (!isFormField(element) || element.disabled || !element.name) continue;
		if (element.name.startsWith("__framer")) continue;
		names.add(element.name);
	}
	return Array.from(names);
}
function isFormField(element) {
	if (element instanceof HTMLSelectElement || element instanceof HTMLTextAreaElement) return true;
	return element instanceof HTMLInputElement && ![
		"file",
		"submit",
		"reset",
		"button",
		"image"
	].includes(element.type);
}
function getEncodedFormFieldsHeader(fieldNames, data) {
	const additionalKeys = Array.from(data.keys()).filter((key) => !fieldNames.includes(key));
	return [...fieldNames, ...additionalKeys].map(encodeURIComponent).join(",");
}
/**
Includes UTM tags from the `framerFormsUTMTags` cookie, that is set in
src/app/vekter/src/export/bundled/captureFormsUTMTagsInCookie.ts
*/
function addUTMTagsToFormData(data, document) {
	try {
		const matches = document.cookie.match("(^|;) ?framerFormsUTMTags=([^;]*)(;|$)");
		if (matches !== null && matches[2]) {
			const parsed = JSON.parse(decodeURIComponent(matches[2]));
			if (!parsed || typeof parsed !== "object") return;
			[
				"utm_source",
				"utm_medium",
				"utm_campaign",
				"utm_term",
				"utm_content",
				"gclid"
			].forEach((key) => {
				if (typeof parsed[key] === "string") data.append(key, parsed[key]);
			});
		}
	} catch (e) {}
}

//#endregion
//#region ../../library/src/render/presentation/Forms/FormInputStyleVariableNames.ts
/**
* FormInputStyleVariableNames represents all of the known
* CSS variables available to be set for inputs within a form.
* @internal
*/
let FormInputStyleVariableNames = /* @__PURE__ */ function(FormInputStyleVariableNames) {
	FormInputStyleVariableNames["Padding"] = "--framer-input-padding";
	FormInputStyleVariableNames["BorderRadiusTopLeft"] = "--framer-input-border-radius-top-left";
	FormInputStyleVariableNames["BorderRadiusTopRight"] = "--framer-input-border-radius-top-right";
	FormInputStyleVariableNames["BorderRadiusBottomRight"] = "--framer-input-border-radius-bottom-right";
	FormInputStyleVariableNames["BorderRadiusBottomLeft"] = "--framer-input-border-radius-bottom-left";
	FormInputStyleVariableNames["CornerShape"] = "--framer-input-corner-shape";
	FormInputStyleVariableNames["BorderColor"] = "--framer-input-border-color";
	FormInputStyleVariableNames["BorderTopWidth"] = "--framer-input-border-top-width";
	FormInputStyleVariableNames["BorderRightWidth"] = "--framer-input-border-right-width";
	FormInputStyleVariableNames["BorderBottomWidth"] = "--framer-input-border-bottom-width";
	FormInputStyleVariableNames["BorderLeftWidth"] = "--framer-input-border-left-width";
	FormInputStyleVariableNames["BorderStyle"] = "--framer-input-border-style";
	FormInputStyleVariableNames["Background"] = "--framer-input-background";
	FormInputStyleVariableNames["FontFamily"] = "--framer-input-font-family";
	FormInputStyleVariableNames["FontWeight"] = "--framer-input-font-weight";
	FormInputStyleVariableNames["FontSize"] = "--framer-input-font-size";
	FormInputStyleVariableNames["FontColor"] = "--framer-input-font-color";
	FormInputStyleVariableNames["FontStyle"] = "--framer-input-font-style";
	FormInputStyleVariableNames["FontLetterSpacing"] = "--framer-input-font-letter-spacing";
	FormInputStyleVariableNames["FontTextAlignment"] = "--framer-input-font-text-alignment";
	FormInputStyleVariableNames["FontLineHeight"] = "--framer-input-font-line-height";
	FormInputStyleVariableNames["FontOpenType"] = "--framer-input-font-open-type-features";
	FormInputStyleVariableNames["FontVariationAxes"] = "--framer-input-font-variation-axes";
	FormInputStyleVariableNames["PlaceholderColor"] = "--framer-input-placeholder-color";
	FormInputStyleVariableNames["BoxShadow"] = "--framer-input-box-shadow";
	FormInputStyleVariableNames["FocusedBorderColor"] = "--framer-input-focused-border-color";
	FormInputStyleVariableNames["FocusedBorderWidth"] = "--framer-input-focused-border-width";
	FormInputStyleVariableNames["FocusedBorderStyle"] = "--framer-input-focused-border-style";
	FormInputStyleVariableNames["FocusedBackground"] = "--framer-input-focused-background";
	FormInputStyleVariableNames["FocusedBoxShadow"] = "--framer-input-focused-box-shadow";
	FormInputStyleVariableNames["FocusedTransition"] = "--framer-input-focused-transition";
	FormInputStyleVariableNames["BooleanCheckedBackground"] = "--framer-input-boolean-checked-background";
	FormInputStyleVariableNames["BooleanCheckedBorderColor"] = "--framer-input-boolean-checked-border-color";
	FormInputStyleVariableNames["BooleanCheckedBorderWidth"] = "--framer-input-boolean-checked-border-width";
	FormInputStyleVariableNames["BooleanCheckedBorderStyle"] = "--framer-input-boolean-checked-border-style";
	FormInputStyleVariableNames["BooleanCheckedBoxShadow"] = "--framer-input-boolean-checked-box-shadow";
	FormInputStyleVariableNames["BooleanCheckedTransition"] = "--framer-input-boolean-checked-transition";
	FormInputStyleVariableNames["InvalidTextColor"] = "--framer-input-invalid-text-color";
	FormInputStyleVariableNames["IconBackgroundImage"] = "--framer-input-icon-image";
	FormInputStyleVariableNames["IconMaskImage"] = "--framer-input-icon-mask-image";
	FormInputStyleVariableNames["IconColor"] = "--framer-input-icon-color";
	FormInputStyleVariableNames["IconContent"] = "--framer-input-icon-content";
	FormInputStyleVariableNames["WrapperHeight"] = "--framer-input-wrapper-height";
	return FormInputStyleVariableNames;
}({});

//#endregion
//#region ../../library/src/render/presentation/Forms/shared.ts
const Var = FormInputStyleVariableNames;
const inputClassName = "framer-form-input";
const inputWrapperClassName = "framer-form-input-wrapper";
const emptyValueClassName = "framer-form-input-empty";
const forcedFocusClassName = "framer-form-input-forced-focus";
const forcedCheckedClassName = "framer-form-input-forced-checked";
function cssValue(value) {
	if (typeof value === "number") return value;
	if (value.startsWith("--")) return css.variable(value);
	if (value === "") return "\"\"";
	return value;
}
/** Tools for generating css for form inputs. */
const css = /* @__PURE__ */ (() => {
	/**
	* A lightweight camelCase to kebab-case CSS templating function. References to a css variable
	* will be automatically wrapped in var().
	*/
	function css(selector, declaration) {
		let output = " ";
		for (const key in declaration) {
			const value = declaration[key];
			assert(value !== void 0, "Encountered `undefined` in CSSDeclaration");
			output += `${key.replace(/([A-Z])/gu, "-$1").toLowerCase()}: ${cssValue(value)}; `;
		}
		return selector + " {" + output + "}";
	}
	/**
	* Create a reference to a css variable with optional fallbacks. Variable fallbacks will be
	* nested as expected.
	*/
	css.variable = (...variables) => {
		const lastItem = variables[variables.length - 1];
		assert(lastItem !== void 0, "Zero variables passed to `css.variable`");
		let value = lastItem.startsWith("--") ? `var(${lastItem})` : lastItem;
		for (let index = variables.length - 2; index >= 0; index--) value = `var(${variables[index]}, ${value})`;
		return value;
	};
	return css;
})();
const sharedInputCSS = /* @__PURE__ */ (() => [css(`.${inputClassName}`, {
	padding: css.variable(Var.Padding),
	background: "transparent",
	fontFamily: css.variable(Var.FontFamily),
	fontWeight: css.variable(Var.FontWeight),
	fontSize: css.variable(Var.FontSize),
	fontStyle: css.variable(Var.FontStyle),
	color: css.variable(Var.FontColor),
	fontFeatureSettings: css.variable(Var.FontOpenType),
	fontVariationSettings: css.variable(Var.FontVariationAxes),
	border: "none",
	textOverflow: "ellipsis",
	whiteSpace: "nowrap",
	overflow: "hidden",
	width: "100%",
	height: css.variable(Var.WrapperHeight, "100%"),
	letterSpacing: css.variable(Var.FontLetterSpacing),
	textAlign: css.variable(Var.FontTextAlignment),
	lineHeight: css.variable(Var.FontLineHeight)
}), css(`.${inputClassName}:focus-visible`, { outline: "none" })])();
const inputWrapperCSS = /* @__PURE__ */ (() => [css(`.${inputWrapperClassName}`, { overflow: "hidden" })])();
const inputBorderAllSides = /* @__PURE__ */ (() => `var(${Var.BorderTopWidth}) var(${Var.BorderRightWidth}) var(${Var.BorderBottomWidth}) var(${Var.BorderLeftWidth})`)();
const inputBorderCSS = /* @__PURE__ */ (() => [`.${inputWrapperClassName}:after {
        content: "";
        pointer-events: none;
        box-sizing: border-box;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-top-left-radius: var(${Var.BorderRadiusTopLeft});
        border-top-right-radius: var(${Var.BorderRadiusTopRight});
        border-bottom-right-radius: var(${Var.BorderRadiusBottomRight});
        border-bottom-left-radius: var(${Var.BorderRadiusBottomLeft});
        corner-shape: var(${Var.CornerShape});
        border-color: var(${Var.BorderColor});
        border-top-width: var(${Var.BorderTopWidth});
        border-right-width: var(${Var.BorderRightWidth});
        border-bottom-width: var(${Var.BorderBottomWidth});
        border-left-width: var(${Var.BorderLeftWidth});
        border-style: var(${Var.BorderStyle});
        transition: var(${Var.FocusedTransition});
        transition-property: border-color, border-width, border-style, border-top-left-radius, border-top-right-radius, border-bottom-right-radius, border-bottom-left-radius, corner-shape;
    }`])();
const customValidityKey = "customError";
const validKey = "valid";
function isRelevantValidityStateKey(key) {
	return key !== customValidityKey && key !== validKey;
}
/**
* Check the native validity of an input returning true as soon as we detect an
* invalid state, skipping "valid", and "customError" which will always be true
* because we set an empty string custom error to hide native warnings.
*/
function isInvalid(validity) {
	for (const key in validity) {
		if (!isRelevantValidityStateKey(key)) continue;
		if (validity?.[key] === true) return true;
	}
	return false;
}
function hasRequiredWhitespaceValue(element) {
	return element.required && element.willValidate && element.type !== "checkbox" && element.type !== "radio" && element.value !== "" && isBlankFormValue(element.value);
}
function requiredValidationMessage(element) {
	const empty = element.ownerDocument.createElement(element.tagName === "SELECT" ? "select" : "input");
	empty.required = true;
	return empty.validationMessage;
}
/**
* In some browsers, when a form is submitted, inputs with invalid values will
* show a native warning. This is great for simple inputs. However in the case
* where a designer has designed their own invalid state, these warnings can be
* overwhelming. To avoid them, this hook allows setting a custom validity
* warning when the form is submitted and the calling input is invalid. Then the
* input will listen to onChange, and as soon as the input becomes valid again,
* will call a provided onValid callback. This allows designers to control the
* complete lifecycle of an input.
*/
function useCustomValidity({ controlRef, onValid, onInvalid, onChange, onBlur, onFocus }) {
	const invalidRef = React.useRef(false);
	const ownedMessageRef = React.useRef();
	const updateValidity = React.useCallback((element, markInvalid = false) => {
		if (!element.willValidate) return false;
		const previous = ownedMessageRef.current;
		const hasExternalError = element.validity.customError && !(previous?.element === element && previous.message === element.validationMessage);
		const wasInvalid = invalidRef.current;
		const hasWhitespace = hasRequiredWhitespaceValue(element);
		invalidRef.current = markInvalid || wasInvalid && (hasWhitespace || hasExternalError || isInvalid(element.validity));
		if (hasExternalError) ownedMessageRef.current = void 0;
		else {
			const message = invalidRef.current ? " " : hasWhitespace ? requiredValidationMessage(element) : "";
			if (message || element.validity.customError) element.setCustomValidity(message);
			ownedMessageRef.current = message ? {
				element,
				message
			} : void 0;
		}
		return wasInvalid && !invalidRef.current;
	}, []);
	React.useEffect(() => {
		const element = controlRef.current;
		if (element && updateValidity(element)) onValid?.();
	});
	const handleInvalid = React.useCallback((e) => {
		if (!onInvalid) return;
		if (invalidRef.current) return;
		updateValidity(e.currentTarget, true);
		e.currentTarget.reportValidity();
		onInvalid(e);
	}, [onInvalid, updateValidity]);
	const handleChange = React.useCallback((e) => {
		const becameValid = updateValidity(e.currentTarget);
		onChange?.(e);
		if (becameValid) {
			e.target.reportValidity();
			onValid?.();
		}
	}, [
		onValid,
		onChange,
		updateValidity
	]);
	const handleBlur = React.useCallback((e) => {
		if (!onInvalid) {
			onBlur?.(e);
			return;
		}
		if (invalidRef.current) return;
		const validity = e.currentTarget.validity;
		if (isInvalid(validity) || hasRequiredWhitespaceValue(e.currentTarget)) {
			handleInvalid(e);
			return;
		}
		onBlur?.(e);
	}, [
		handleInvalid,
		onBlur,
		onInvalid
	]);
	return React.useMemo(() => {
		return {
			onInvalid: handleInvalid,
			onChange: handleChange,
			onBlur: handleBlur,
			onFocus
		};
	}, [
		handleInvalid,
		handleChange,
		handleBlur,
		onFocus
	]);
}
const iconSize = 16;
const iconImageCSS = /* @__PURE__ */ (() => ({
	backgroundRepeat: "no-repeat",
	backgroundSize: `${16}px`,
	maskRepeat: "no-repeat",
	maskSize: `${16}px`,
	backgroundColor: css.variable(Var.IconColor)
}))();
const inputIconCSSDeclaration = /* @__PURE__ */ (() => ({
	content: "",
	display: "block",
	position: "absolute",
	right: 0,
	top: 0,
	bottom: 0,
	width: `${16}px`,
	boxSizing: "content-box",
	padding: css.variable(Var.Padding),
	border: "none",
	pointerEvents: "none",
	...iconImageCSS
}))();

//#endregion
//#region ../../library/src/render/utils/richTextContainerStyle.ts
const defaultRichTextContainerStyle = {
	display: "flex",
	flexDirection: "column",
	justifyContent: "flex-start"
};

//#endregion
//#region ../../library/src/render/utils/richTextListStyles.ts
const listStyleTypeProperty = "--list-style-type";
const maxListDigitsProperty = "--max-list-digits";
function getMaxListDigits(start, itemCount, listStyleType) {
	const lastListNumber = start + Math.max(itemCount, 1) - 1;
	switch (listStyleType) {
		case "decimal": return decimalMaxListDigits(lastListNumber);
		case "lower-alpha":
		case "upper-alpha":
		case "lower-latin":
		case "upper-latin": return alphaMaxListDigits(lastListNumber);
		case "lower-roman":
		case "upper-roman": return romanMaxListDigits(lastListNumber);
		default: return decimalMaxListDigits(lastListNumber);
	}
}
function decimalMaxListDigits(lastListNumber) {
	return String(lastListNumber).length;
}
function alphaMaxListDigits(lastListNumber) {
	let nextCharacters = 1;
	while (letterPermutations(nextCharacters) < lastListNumber) nextCharacters++;
	return nextCharacters;
}
function letterPermutations(characters) {
	let permutations = 0;
	for (let i = 0; i < characters; i++) permutations += 26 ** (i + 1);
	return permutations;
}
const romanNumeralLengthThresholds = [
	1,
	2,
	3,
	8,
	18,
	28,
	38,
	88,
	188,
	288,
	388,
	888
];
function romanMaxListDigits(lastListNumber) {
	let maxLength = 0;
	for (const threshold of romanNumeralLengthThresholds) {
		if (lastListNumber < threshold) return maxLength;
		maxLength++;
	}
	const thousands = Math.floor((lastListNumber - 888) / 1e3);
	if (thousands >= 1) return Math.max(maxLength, thousands + 12);
	return maxLength;
}

//#endregion
export { noopSubscribe as $, useRenderEnvironment as A, isFunction as B, getFormFieldNames as C, executeInRenderEnvironment as D, RenderTarget as E, getPleaseReportMessage as F, isObject as G, isNull as H, isArray as I, isString as J, isPromise as K, isBoolean as L, assert as M, assertNever as N, isScreenshotFramerHost as O, encodeSVGForCSS as P, noop as Q, isBot as R, getEncodedFormFieldsHeader as S, RenderEnvironment as T, isNullish as U, isGenerator as V, isNumber as W, isValidDate as X, isUndefined as Y, isWindow as Z, sharedInputCSS as _, css as a, HONEYPOT_FIELD_NAME as b, forcedFocusClassName as c, inputBorderAllSides as d, requestIdleCallback as et, inputBorderCSS as f, inputWrapperClassName as g, inputWrapperCSS as h, defaultRichTextContainerStyle as i, safeWindow as j, setGlobalRenderEnvironment as k, hasRequiredWhitespaceValue as l, inputIconCSSDeclaration as m, listStyleTypeProperty as n, returnTrue as nt, emptyValueClassName as o, inputClassName as p, isPromiseLike as q, maxListDigitsProperty as r, supportsRequestIdleCallback as rt, forcedCheckedClassName as s, getMaxListDigits as t, returnFalse as tt, iconImageCSS as u, useCustomValidity as v, injectCSSRule as w, addUTMTagsToFormData as x, FormInputStyleVariableNames as y, isEmptyObject as z };
//# sourceMappingURL=chunk.D9G67Lot.mjs.map