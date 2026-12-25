export function getInlineStyle(el: HTMLElement) {
	return el.style.cssText;
}

export function getInheritedStyleValue(el: HTMLElement, style: string) {
	const computedStyles = window.getComputedStyle(el);
	return computedStyles.getPropertyValue(style);
}

export function setStyleValue(el: HTMLElement, style: string, value: string | number | CSSStyleValue) {
	return el.attributeStyleMap.set(style, value);
}

// FROM INLINE STYLE, get one attribute
export function getStyleValue(el: HTMLElement, style: string) {
	return el.attributeStyleMap.get(style);
}

// remove one style prop
export function removeStyleProperty(el: HTMLElement, style: string) {
	el.attributeStyleMap.delete(style);
}

// remove entire style
export function clearElementStyle(el: HTMLElement) {
	el.attributeStyleMap.clear();
	// remove empty style attribute
	el.removeAttribute('style');
}

type Property = `${'--'}${string}`;
export function createVariable(property: Property, syn: string, val: string) {
	try {
		CSS.registerProperty({
			name: property,
			syntax: `<${syn}>`,
			inherits: true,
			initialValue: val
		});
	} catch (error) {
		throw error;
	}
}

interface VariableProperties {
	property: Property;
	value: string | number | boolean;
	unit?: string;
	element: HTMLElement | SVGElement;
}
export function setVariable(properties: VariableProperties) {
	const {	property, value, unit = '',	element } = properties;
	
	try {
		const cssValue = `${value}${unit}`;
		// property for a CSS variable must be converted into CSSUnparsedValue first
		const unparsedValue = new CSSUnparsedValue([cssValue]);
		element.attributeStyleMap.set(property, unparsedValue);
	} catch (error) {
		throw error;
	}
}

export function injectCSS(css: string) {
    const styleSheet = new CSSStyleSheet();
    styleSheet.replaceSync(css);
    document.adoptedStyleSheets.push(styleSheet);
}