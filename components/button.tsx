type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** cheio: ação principal. leve: secundária. claro: ação principal em cima do roxo. */
  variant?: "cheio" | "leve" | "claro";
  arrow?: "down" | "out";
  size?: "md" | "sm";
};

const arrows = {
  down: "M12 5v14M6 13l6 6 6-6",
  out: "M7 17 17 7M9 7h8v8",
};

export function ButtonLink({ variant = "cheio", arrow, size = "md", children, className = "", ...props }: Props) {
  return (
    <a className={`btn btn-${variant} btn-${size} foco ${className}`} {...props}>
      {children}
      {arrow && (
        <svg className={`btn-arrow btn-arrow-${arrow}`} viewBox="0 0 24 24" aria-hidden="true">
          <path d={arrows[arrow]} />
        </svg>
      )}
    </a>
  );
}
