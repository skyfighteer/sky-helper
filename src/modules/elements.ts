import type { XOR } from 'ts-xor'

////////////////////
// CREATE ELEMENT //
///////////////////

/**
 * Warning: the return value MUST BE cloned to be unique!
 * @public
 * @param HTMLString - description
 * @returns - description
 */
export function getElementFromString<K extends keyof HTMLElementTagNameMap>(HTMLString: string) {
    const parser = new DOMParser();
    const document = parser.parseFromString(HTMLString, 'text/html');
    const element = document.body.firstElementChild;

    if (element) {
      return element as HTMLElementTagNameMap[K];
    } else {
      throw new ReferenceError(`The provided string does not contain valid HTML content: ${HTMLString}`);
    }
}

export function cloneElement<T extends HTMLElement>(element: T) {
  return element.cloneNode(true) as T;
}

// using ts-xor to make the append methods mutually exclusive
interface AppendTo {
  elementToAppend: HTMLElement;
}

interface InsertBefore {
  elementToInsertBefore: HTMLElement;
}

interface InsertAfter {
  elementToInsertAfter: HTMLElement;
}

type AppendExtraProperties = XOR<AppendTo, InsertBefore, InsertAfter>;

type EventType = "click" | "etc";

interface BaseExtraProperties {
  classes?: string[];
  style?: Partial<CSSStyleDeclaration>;
  eventListeners?: Record<EventType, () => void>; // todo: options
  innerElement?: HTMLElement;
}

type ExtraProperties = BaseExtraProperties & AppendExtraProperties;

export function createElement<K extends keyof HTMLElementTagNameMap>(
  defaultProperties: Partial<HTMLElementTagNameMap[K]> & { tagName: string },
  extraProperties?: ExtraProperties
) {
  // avoid setting the tagname directly
  const { tagName, ...otherProperties } = defaultProperties;
  const newEl = document.createElement(tagName) as HTMLElementTagNameMap[K];
  Object.assign(newEl, otherProperties);
  
  const { classes, style, innerElement, elementToAppend, elementToInsertBefore, elementToInsertAfter, eventListeners } = extraProperties || {};

  if (classes) {
    newEl.classList.add(...classes);
  }

  if (style) {
    Object.assign(newEl.style, style);
  }

  if (eventListeners) {
    for (const [evt, fn] of Object.entries(eventListeners)) {
      newEl.addEventListener(evt, fn)
    }
  }

  if (innerElement) {
    newEl.appendChild(innerElement);
  }

  if (elementToAppend) {
    elementToAppend.appendChild(newEl);
  } else if (elementToInsertBefore) {
    elementToInsertBefore.before(newEl);
  } else if (elementToInsertAfter) {
    elementToInsertAfter.after(newEl);
  }

  return newEl;
}

export function defineElement() {

}


///////////////
// SELECTORS //
///////////////

export function $<K extends keyof HTMLElementTagNameMap>(selector: string, parentElement: HTMLElement | Document = document) {
  const element = parentElement.querySelector<HTMLElementTagNameMap[K]>(selector);
  if (element === null) {
    throw new ReferenceError(`Element with the selector '${selector}' does not exist.`);
  }

  return element;
}

export function $$<K extends keyof HTMLElementTagNameMap>(selector: string, parentElement: HTMLElement | Document = document) {
  const elements = parentElement.querySelectorAll<HTMLElementTagNameMap[K]>(selector);

  if (elements.length === 0) {
    throw new ReferenceError(`Elements with the selector '${selector}' do not exist.`);
  }

  return elements;
}

/**
 * Returns an element when it arrives, or immediately if it is already in the DOM.
 * @param selector - CSS selector for the element to wait for.
 * @returns A promise that resolves to the matching element.
 */
export function arrive(selector: string): Promise<HTMLElement> {
    return new Promise((resolve) => {
        // maybe we already have the element in the DOM
        const element = document.querySelector<HTMLElement>(selector);
        if (element !== null) {
            return resolve(element);
        }
        
        const observer = new MutationObserver(() => {
            const element = document.querySelector<HTMLElement>(selector);
            if (element) {
                observer.disconnect();
                resolve(element);
            }
        });
        
        observer.observe(document.documentElement, { childList: true, subtree: true });
    });
}