const sizes = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-13 px-7 text-base',
};

// The site's single button style. External links open in a new tab.
export default function Button({ href, external = false, size = 'md', className = '', children, ...rest }) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a
      href={href}
      {...externalProps}
      {...rest}
      className={`inline-flex items-center justify-center gap-3 rounded-md bg-teal font-semibold text-navy transition duration-200 ease-soft hover:-translate-y-0.5 hover:bg-aqua active:translate-y-0 active:scale-[0.98] ${sizes[size]} ${className}`}
    >
      {children}
    </a>
  );
}
