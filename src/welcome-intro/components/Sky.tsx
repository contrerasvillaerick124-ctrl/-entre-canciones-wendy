interface SkyProps {
  phase: number;
}

export function Sky({ phase }: SkyProps) {
  return (
    <div className={`wi-sky wi-sky--phase-${phase}`} aria-hidden="true">
      <div className="wi-sky__base" />
      <div className="wi-sky__glow wi-sky__glow--moon" />
      <div className="wi-sky__glow wi-sky__glow--center" />
      <div className="wi-sky__mist" />
      <div className="wi-sky__lift" />
    </div>
  );
}