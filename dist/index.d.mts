import type { XOR } from 'ts-xor';

export declare function $$<K extends keyof HTMLElementTagNameMap>(selector: string, parentElement?: HTMLElement | Document): NodeListOf<HTMLElementTagNameMap[K]>;

export declare function $<K extends keyof HTMLElementTagNameMap>(selector: string, parentElement?: HTMLElement | Document): HTMLElementTagNameMap[K];

declare type AppendExtraProperties = XOR<AppendTo, InsertBefore, InsertAfter>;

declare interface AppendTo {
    elementToAppend: HTMLElement;
}

/**
 * Returns an element when it arrives, or immediately if it is already in the DOM.
 * @param selector - CSS selector for the element to wait for.
 * @returns A promise that resolves to the matching element.
 */
export declare function arrive(selector: string): Promise<HTMLElement>;

declare interface BaseExtraProperties {
    classes?: string[];
    style?: Partial<CSSStyleDeclaration>;
    eventListeners?: Record<EventType, () => void>;
    innerElement?: HTMLElement;
}

export declare function clamp(value: number, lowerBound: number, upperBound: number): number;

export declare function clearElementStyle(el: HTMLElement): void;

export declare function cloneElement<T extends HTMLElement>(element: T): T;

export declare function createElement<K extends keyof HTMLElementTagNameMap>(defaultProperties: Partial<HTMLElementTagNameMap[K]> & {
    tagName: string;
}, extraProperties?: ExtraProperties): HTMLElementTagNameMap[K];

export declare function createVariable(property: Property, syn: string, val: string): void;

export declare function deDuplicateArray<T>(array: T[]): T[];

export declare function defineElement(): void;

declare type EventType = "click" | "etc";

declare type ExtraProperties = BaseExtraProperties & AppendExtraProperties;

/**
 * Warning: the return value MUST BE cloned to be unique!
 * @public
 * @param HTMLString - description
 * @returns - description
 */
export declare function getElementFromString<K extends keyof HTMLElementTagNameMap>(HTMLString: string): HTMLElementTagNameMap[K];

export declare function getInheritedStyleValue(el: HTMLElement, style: string): string;

export declare function getInlineStyle(el: HTMLElement): string;

export declare function getStyleValue(el: HTMLElement, style: string): CSSStyleValue | undefined;

export declare function hasText(string: string): boolean;

export declare function hasWhiteSpace(string: string): boolean;

export declare function injectCSS(css: string): void;

declare interface InsertAfter {
    elementToInsertAfter: HTMLElement;
}

declare interface InsertBefore {
    elementToInsertBefore: HTMLElement;
}

export declare function mergeArrays<T>(...arrays: (T | T[])[]): T[];

declare type Property = `${'--'}${string}`;

export declare function removeStyleProperty(el: HTMLElement, style: string): void;

export declare function setStyleValue(el: HTMLElement, style: string, value: string | number | CSSStyleValue): void;

export declare function setVariable(properties: VariableProperties): void;

declare interface VariableProperties {
    property: Property;
    value: string | number | boolean;
    unit?: string;
    element: HTMLElement | SVGElement;
}

export { }
