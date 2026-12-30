import Figure from "./Figure";

/** Made-up shares, only there to show the shape. */
const provinces = [
  { share: 5, before: 48, now: 78, offices: [3, 2] },
  { share: 4, before: 62, now: 54, offices: [2, 1, 1] },
  { share: 3, before: 30, now: 66, offices: [2, 1] },
];

function Records({ removed, ghost }: { removed: number; ghost: boolean }) {
  return (
    <div className="records" aria-hidden="true">
      {["Uploads", "Documents"].map((table) => (
        <div key={table}>
          <span>{table}</span>
          {[0, 1, 2, 3].map((index) => {
            const gone = index === removed;
            const state = !gone ? "kept" : ghost && table === "Documents" ? "ghost" : "gone";
            return <i key={index} data-state={state} />;
          })}
        </div>
      ))}
    </div>
  );
}

export default function DashboardDiagrams() {
  return (
    <>
      <Figure
        title="One number, opened up"
        caption="Staff used to see a single page count. Now they can follow it down to a province, an office and a person."
      >
        <div className="split">
          <p className="split-label">Before</p>
          <div className="split-row"><span className="split-total">Pages uploaded</span></div>
          <p className="split-label">Now: by province</p>
          <div className="split-row" aria-hidden="true">
            {provinces.map(({ share }, index) => (
              <span key={index} style={{ flexGrow: share }} data-followed={index === 0} />
            ))}
          </div>
          <p className="split-label">by office</p>
          <div className="split-row" aria-hidden="true">
            {provinces.map(({ share, offices }, index) => (
              <span className="split-group" key={index} style={{ flexGrow: share }}>
                {offices.map((size, office) => (
                  <span key={office} style={{ flexGrow: size }} data-followed={index === 0 && office === 0} />
                ))}
              </span>
            ))}
          </div>
          <p className="split-label">by person</p>
          <div className="split-row" aria-hidden="true">
            {provinces.map(({ share, offices }, index) => (
              <span className="split-group" key={index} style={{ flexGrow: share }}>
                {offices.map((size, office) => (
                  <span className="split-group" key={office} style={{ flexGrow: size }}>
                    {Array.from({ length: size }, (_, person) => (
                      <span key={person} data-followed={index === 0 && office === 0 && person === 1} />
                    ))}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </Figure>

      <Figure
        title="Each period next to the last one"
        caption="The same view shows who moved forward and who slowed down. The bars here are examples, not real data."
      >
        <div className="periods" role="img" aria-label="Example bars comparing three provinces between the last period and this one.">
          {provinces.map(({ before, now }, index) => (
            <div key={index}>
              <span className="periods-bars">
                <i style={{ height: `${before}%` }} />
                <i data-now="true" style={{ height: `${now}%` }} />
              </span>
              <span>Province {"ABC"[index]}</span>
            </div>
          ))}
        </div>
        <ul className="periods-key">
          <li>Last period</li>
          <li data-now="true">This period</li>
        </ul>
      </Figure>

      <Figure
        title="The ghosts in the count"
        caption="Uploads and documents lived in separate tables. Deleting an upload could leave its document behind, still being counted."
      >
        <div className="ghosts">
          <div>
            <h3>Before the fix</h3>
            <Records removed={2} ghost />
            <p>One upload deleted, but statistics still count <strong>4</strong> documents.</p>
          </div>
          <div>
            <h3>After the fix</h3>
            <Records removed={2} ghost={false} />
            <p>Both go together, and statistics count <strong>3</strong>.</p>
          </div>
        </div>
      </Figure>
    </>
  );
}
