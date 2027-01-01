/* Hilo fino con ligera caída, dibujado en SVG y estirado al ancho del tendedero. */

interface ClotheslineProps {
  className?: string;
}

export function Clothesline({ className = '' }: ClotheslineProps) {
  return (
    <svg
      className={`mem-clothesline ${className}`}
      viewBox="0 0 1000 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 12 Q500 38 1000 12"
        fill="none"
        stroke="rgba(52, 48, 68, 0.10)"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
        transform="translate(0 2)"
      />
      <path
        d="M0 12 Q500 38 1000 12"
        fill="none"
        stroke="#b9a994"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
