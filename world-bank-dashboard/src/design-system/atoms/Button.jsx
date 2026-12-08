export default function Button({
    as: Component = "button",
    variant = "secondary",
    size = "md",
    className = "",
    selected,
    type = "button",
    disabled = false,
    ...props
}) {
    const isButton = Component === "button";
    return (
        <Component
            {...(isButton ? { type, disabled } : {})}
            {...props}
            {...(!isButton && disabled
                ? {
                      "aria-disabled": true,
                      tabIndex: -1,
                      onClick: (event) => {
                          event.preventDefault();
                          event.stopPropagation();
                      },
                  }
                : {})}
            data-variant={variant}
            data-size={size}
            data-selected={selected}
            className={`ds-button ${className}`}
        />
    );
}
