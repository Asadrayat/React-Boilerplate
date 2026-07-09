import './Button.css'

/**
 * Button — the base interactive button used throughout the app.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children - Button label/content.
 * @param {'primary'|'secondary'|'outline'} [props.variant='primary'] - Visual style.
 * @param {'sm'|'md'|'lg'} [props.size='md'] - Button size.
 * @param {'button'|'submit'|'reset'} [props.type='button'] - Native button type.
 * @param {boolean} [props.disabled=false] - Disables the button.
 * @param {() => void} [props.onClick] - Click handler.
 *
 * @example
 * <Button onClick={() => console.log('clicked')}>Click me</Button>
 *
 * @example
 * <Button variant="outline" size="sm">Cancel</Button>
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  onClick,
  ...rest
}) {
  return (
    <button
      type={type}
      className={`button button--${variant} button--${size}`}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
