type StaggeredHeadingProps = {
  lines: string[];
  accentLines?: number[];
  as?: "h1" | "h2";
  size?: "lg" | "md";
};

export function StaggeredHeading({
  lines,
  accentLines = [],
  as = "h2",
  size = "md",
}: StaggeredHeadingProps) {
  const Tag = as;
  const sizeClasses =
    size === "lg"
      ? "text-[2.1rem] leading-[1.05] sm:text-5xl lg:text-6xl"
      : "text-2xl leading-[1.1] sm:text-4xl lg:text-5xl";

  return (
    <Tag className={`font-extrabold text-white ${sizeClasses}`}>
      {lines.map((line, index) => (
        <span
          key={`${line}-${index}`}
          className={`block ${
            accentLines.includes(index) ? "italic text-muted" : ""
          }`}
        >
          {line}
        </span>
      ))}
    </Tag>
  );
}
