/** Material Symbols (Outlined) icon by ligature name, e.g. <Icon name="videocam" />. */
export function Icon({
  name,
  className,
  style,
}: {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span className={"material-symbols-outlined" + (className ? " " + className : "")} style={style} aria-hidden="true">
      {name}
    </span>
  );
}
