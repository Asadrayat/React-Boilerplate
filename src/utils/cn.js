/**
 * cn — joins class names, skipping falsy values. Useful for conditional
 * BEM modifiers without reaching for a utility library.
 *
 * @param {...(string|false|null|undefined)} classes
 * @returns {string}
 *
 * @example
 * cn('button', isPrimary && 'button--primary', disabled && 'button--disabled')
 * // -> 'button button--primary' (when isPrimary is true, disabled is false)
 */
function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default cn
