import { Loader2, Plus } from "lucide-react";

export function Button({
    children,
    variant = 'primary',
    isLoading,
    className = '',
    ...props
}) {
    const baseClass = `btn-${variant}`;

    return (
        <button
            className={`${baseClass} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            {children}
        </button>
    );
}
