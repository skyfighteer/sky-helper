# sky-helper

A small collection of TypeScript helpers for arrays, CSS, DOM elements, strings, and numbers.

## Build and test

```sh
npm install
npm run build
npm test
```

## Functions

### Arrays

- `mergeArrays(...arrays)` recursively flattens nested arrays into one array.
- `deDuplicateArray(array)` removes duplicate values while preserving their first-occurrence order.

### CSS

- `getInlineStyle(element)` returns the element's inline CSS text.
- `getInheritedStyleValue(element, property)` reads a computed CSS property value.
- `setStyleValue(element, property, value)` sets a CSS Typed OM property value.
- `getStyleValue(element, property)` reads a CSS Typed OM property value.
- `removeStyleProperty(element, property)` removes one inline style property.
- `clearElementStyle(element)` removes all inline styles.
- `createVariable(property, syntax, initialValue)` registers a CSS custom property.
- `setVariable({ property, value, unit, element })` sets a CSS custom property on an element. `unit` is optional.
- `injectCSS(css)` adds a stylesheet to the document's adopted stylesheets.

### DOM elements

- `getElementFromString(html)` parses HTML and returns its first element; throws if none exists.
- `cloneElement(element)` returns a deep clone of an element.
- `createElement(properties, options?)` creates an element, optionally applying classes, styles, an event listener, a child, or an insertion target.
- `$(selector, parentElement?)` returns the first matching element; throws if there is no match.
- `$$(selector, parentElement?)` returns all matching elements; throws if there are no matches.
- `arrive(selector)` returns a promise that resolves when a matching element is present in the document.
- `defineElement()` is currently a placeholder and does not perform an operation.

### Strings

- `hasText(value)` returns `true` when the string contains non-whitespace characters.
- `hasWhiteSpace(value)` returns `true` when the string contains whitespace.

### Math

- `clamp(value, lowerBound, upperBound)` constrains a number to the given bounds; the bounds may be passed in either order.

DOM and CSS helpers require a browser environment.
