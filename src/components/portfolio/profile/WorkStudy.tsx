const years = [2023, 2024, 2025, 2026, 2027];
const tracks = [
  { label: "Computer Engineering", dates: "2023 to 2027 (expected)", start: 0, end: 48, openUntil: 60 },
  { label: "Fuyabe Software", dates: "May 2025 to May 2026", start: 28, end: 41 },
  { label: "Fabrikod", dates: "June 2026 to present", start: 41, end: 48, openUntil: 60 },
  { label: "Full-time availability", dates: "From June 2027", start: 53, end: 53, openUntil: 60 },
];

const position = (month: number) => `${month / 60 * 100}%`;

export default function WorkStudy() {
  return (
    <figure className="profile-chart">
      <div className="profile-chart-axis" aria-hidden="true">
        {years.map((year) => <span key={year}>{year}</span>)}
      </div>
      <ul role="list">
        {tracks.map(({ label, dates, start, end, openUntil }) => (
          <li key={label}>
            <div>
              <strong>{label}</strong>
              <span>{dates}</span>
            </div>
            <div className="profile-chart-track" aria-hidden="true">
              {years.map((year) => <i key={year} />)}
              {end > start && <b style={{ left: position(start), width: position(end - start) }} />}
              {openUntil && (
                <b className="profile-chart-open" style={{ left: position(end), width: position(openUntil - end) }} />
              )}
            </div>
          </li>
        ))}
      </ul>
      <figcaption>Dashed lines show expected study, ongoing work beyond December 2026, and future availability.</figcaption>
    </figure>
  );
}
