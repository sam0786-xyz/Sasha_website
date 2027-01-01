// The site in Abu Dhabi that goes up as the visitor scrolls (animated by BuildSequence.tsx).
// Pure markup: with no JavaScript, or with "reduce motion" on, it simply shows the finished building.
// `data-b` marks the parts that are built during the sequence.

const GROUND = 780;
const X0 = 880;
const BAY = 105;
const BAYS = 4;
const FLOOR = 82;
const FLOORS = 5;
const X1 = X0 + BAY * BAYS;
const ROOF = GROUND - FLOOR * FLOORS;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const floorY = (f: number) => GROUND - FLOOR * f;

/** Bays left open until finishing, so the pipes and cables inside can be seen. */
const OPEN_BAYS = new Set([1, 2]);

function Worker({ x, y, id, flip, vest = "#f26b1d" }: { x: number; y: number; id: string; flip?: boolean; vest?: string }) {
  return (
    <g data-w={id} transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <g className="wk">
        <path d="M-5 -16 L-6 0 H-2.4 L-0.6 -11 L1.4 0 H5 L4.4 -16Z" fill="#12324a" />
        <path d="M-6 -30 Q0 -33.5 6 -30 L5.4 -15 H-5.4Z" fill={vest} />
        <path d="M-5.8 -22.6 H5.8 V-20.4 H-5.8Z" fill="#fff" opacity=".85" />
        <path d="M5 -29 L11 -20 L9 -18.6 L4 -24Z" fill={vest} />
        <circle cx="0" cy="-36" r="4" fill="#8a5a3c" />
        <path d="M-5.6 -37 A5.6 5.6 0 0 1 5.6 -37 L7.6 -36.6 V-35.6 H-5.6Z" fill="#fff" />
      </g>
    </g>
  );
}

/** Far shore: simplified Abu Dhabi skyline in haze. */
function Skyline() {
  return (
    <g className="skyline" >
      <path
        transform="translate(0 172.5) scale(1 .75)"
        fill="#9bbccc"
        d="M0 690V640h26v-34h22v34h20v-62h30v112h22v-40h24v-52h18v52h26v40h30V560h12l6-14 6 14h12v130h22v-70h30v70h16V500q18-34 40-40v230h10V470q22-30 44-36v256h10V520q18-26 38-32v202h22v-86h34v86h20v-58h24v58h34v-110h26v110h20v-48h30v48h26v-84h20v84h24v-32h30v32h40v-66h28v66h26v-42h26v42h34v-98h24v98h30v-50h28v50h40v-74h30v74h36v-40h30v40h44v-90h24v90h40v-54h28v54h38v-34h30v34h60v-70h26v70h60v-44h30v44h70v-60h26v60h80z"
      />
      <circle cx="664" cy="668" r="22" fill="#a9c6d3" />
      <g className="skyline-lights" fill="#ffdf9e">
        {range(58).map((i) => (
          <rect key={i} x={70 + ((i * 97) % 1460)} y={626 + ((i * 37) % 58)} width="3" height="4" />
        ))}
      </g>
    </g>
  );
}

function Crane() {
  const mx = X1 + 82;
  const jibY = 250;
  return (
    <g className="crane" stroke="#d9560c" strokeWidth="3" fill="none">
      <path d={`M${mx - 13} ${GROUND}V${jibY}M${mx + 13} ${GROUND}V${jibY}`} />
      <path
        strokeWidth="1.8"
        d={range(20)
          .map((i) => `M${mx + (i % 2 ? 13 : -13)} ${GROUND - i * 26.5}L${mx + (i % 2 ? -13 : 13)} ${GROUND - (i + 1) * 26.5}`)
          .join("")}
      />
      <path d={`M${mx - 13} ${jibY}L${mx} 196L${mx + 13} ${jibY}`} />
      <path d={`M${mx - 530} ${jibY}H${mx + 108}M${mx - 506} ${jibY - 16}H${mx - 6}M${mx - 530} ${jibY}L${mx - 506} ${jibY - 16}`} />
      <path
        strokeWidth="1.6"
        d={range(19)
          .map((i) => `M${mx - 514 + i * 26} ${jibY}l13 -16l13 16`)
          .join("")}
      />
      <path strokeWidth="1.6" stroke="#12324a" d={`M${mx} 196L${mx - 380} ${jibY - 16}M${mx} 196L${mx + 98} ${jibY}`} />
      <rect x={mx + 64} y={jibY} width="40" height="34" fill="#7d8f9a" stroke="none" />
      <path d={`M${mx - 34} ${jibY + 4}h22v26h-22z`} fill="#eef3f5" stroke="#12324a" strokeWidth="2" />
      <rect x={mx - 30} y={GROUND - 12} width="60" height="14" fill="#b9bdb8" stroke="none" />
      {/* Trolley and load: moved by the timeline */}
      <g className="trolley" transform="translate(1000 0)">
        <rect x="-11" y={jibY + 1} width="22" height="7" fill="#12324a" stroke="none" />
        <g className="cable">
          <path className="rope" d={`M-4 ${jibY + 8}V340M4 ${jibY + 8}V340`} stroke="#12324a" strokeWidth="1.6" />
          <g className="hook">
            <path d="M0 338l-30 30M0 338l30 30" stroke="#12324a" strokeWidth="1.4" />
            <g className="load load--slab" stroke="none">
              <rect x="-38" y="368" width="76" height="10" fill="#c9ccc7" />
              <rect x="-38" y="375" width="76" height="3" fill="#9aa19f" />
            </g>
            <g className="load load--blocks" stroke="none">
              <rect x="-32" y="368" width="64" height="26" fill="#dcc9a3" />
              <path d="M-32 377h64M-32 386h64M-16 368v9M0 377v9M16 368v9M-8 386v8M12 386v8" stroke="#b59a68" strokeWidth="1.5" />
            </g>
            <g className="load load--pipes" stroke="#2f6690" strokeWidth="4">
              <path d="M-36 371h72M-36 378h72M-36 385h72" />
            </g>
            <g className="load load--glass" stroke="none">
              <rect x="-34" y="368" width="68" height="44" fill="#7fb0cc" />
              <path d="M-34 412L4 368H18L-20 412Z" fill="#fff" opacity=".35" />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

function Building() {
  return (
    <g>
      {/* Stage 1: footings and ground slab */}
      <g className="pit">
        <path d={`M${X0 - 34} ${GROUND}l16 40h${BAY * BAYS + 36}l16 -40z`} fill="#9c7f55" />
        <path d={`M${X0 - 18} ${GROUND + 40}h${BAY * BAYS + 36}l5 -12H${X0 - 23}z`} fill="#83683f" />
      </g>
      {range(BAYS + 1).map((i) => (
        <g key={i} data-b="foot">
          <rect x={X0 + i * BAY - 24} y={GROUND + 18} width="48" height="20" fill="#c4c8c3" />
          <rect x={X0 + i * BAY - 9} y={GROUND} width="18" height="20" fill="#d6d9d4" />
          <path d={`M${X0 + i * BAY - 6} ${GROUND}v-20M${X0 + i * BAY} ${GROUND}v-24M${X0 + i * BAY + 6} ${GROUND}v-20`} stroke="#12324a" strokeWidth="1.6" className="starter" />
        </g>
      ))}
      <rect data-b="ground" x={X0 - 30} y={GROUND - 6} width={BAY * BAYS + 60} height="12" fill="#c4c8c3" />

      {range(FLOORS).map((f) => {
        const base = floorY(f) - 6;
        const top = floorY(f + 1);
        return (
          <g key={f}>
            {/* Inside of each bay, seen while the walls are open */}
            <rect data-b="inside" data-f={f} x={X0} y={top} width={BAY * BAYS} height={FLOOR - 6} fill="#5f7e90" />

            {/* Stage 3: blockwork in the outer bays */}
            {range(BAYS).map((b) =>
              OPEN_BAYS.has(b) ? null : (
                <g key={b} data-b="wall" data-f={f}>
                  <rect x={X0 + b * BAY + 6} y={top + 6} width={BAY - 12} height={FLOOR - 12} fill="url(#blocks)" />
                  <rect x={X0 + b * BAY + 34} y={top + 22} width="37" height="34" fill="#4d6b7d" />
                </g>
              ),
            )}

            {/* Stage 4: services in the open bays */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path data-b="pipe" data-f={f} pathLength="1" d={`M${X0 + BAY + 22} ${base}V${top + 12}M${X0 + BAY + 22} ${top + 26}H${X0 + BAY * 2 - 16}V${top + 48}`} stroke="#9fd0ea" strokeWidth="5" />
              <path data-b="pipe" data-f={f} pathLength="1" d={`M${X0 + BAY + 36} ${base}V${top + 12}M${X0 + BAY + 36} ${top + 38}H${X0 + BAY * 2 - 34}`} stroke="#e8eef1" strokeWidth="4" />
              <path data-b="cable" data-f={f} pathLength="1" d={`M${X0 + BAY * 3 - 22} ${base}V${top + 18}H${X0 + BAY * 2 + 20}V${top + 34}M${X0 + BAY * 2 + 52} ${top + 18}V${top + 34}`} stroke="#ff9a4d" strokeWidth="3.4" />
              <g data-b="lamp" data-f={f} stroke="none" fill="#ffe2a3">
                <circle cx={X0 + BAY * 2 + 20} cy={top + 38} r="5" />
                <circle cx={X0 + BAY * 2 + 52} cy={top + 38} r="5" />
              </g>
            </g>

            {/* Stage 2: columns, slab, starter bars */}
            {range(BAYS + 1).map((i) => (
              <g key={i} data-b="col" data-f={f}>
                <rect x={X0 + i * BAY - 7} y={top} width="14" height={FLOOR - 6} fill="#d3d7d2" />
                <rect x={X0 + i * BAY + 3} y={top} width="4" height={FLOOR - 6} fill="#aeb5b2" />
              </g>
            ))}
            <g data-b="slab" data-f={f}>
              <rect x={X0 - 16} y={top - 6} width={BAY * BAYS + 32} height="12" fill="#dfe2dd" />
              <rect x={X0 - 16} y={top + 3} width={BAY * BAYS + 32} height="3" fill="#aeb5b2" />
            </g>

            {/* Stage 5: glazing, fins and lit rooms */}
            {range(BAYS).map((b) => (
              <g key={b} data-b="glass" data-f={f}>
                <rect x={X0 + b * BAY} y={top - 4} width={BAY} height={FLOOR} fill="#2f6690" />
                <rect x={X0 + b * BAY + 8} y={top + 8} width="42" height={FLOOR - 24} fill="#5e97ba" />
                <rect x={X0 + b * BAY + 55} y={top + 8} width="42" height={FLOOR - 24} fill="#5e97ba" />
                <path d={`M${X0 + b * BAY + 8} ${top + FLOOR - 16}L${X0 + b * BAY + 40} ${top + 8}h10v8L${X0 + b * BAY + 22} ${top + FLOOR - 16}Z`} fill="#fff" opacity=".22" />
                <g className="lit" style={{ transitionDelay: `${((f * 5 + b * 3) % 9) * 90}ms` }} fill="#ffd27d">
                  {(f + b) % 3 !== 0 && <rect x={X0 + b * BAY + 8} y={top + 8} width="42" height={FLOOR - 24} />}
                  {(f * 2 + b) % 4 !== 1 && <rect x={X0 + b * BAY + 55} y={top + 8} width="42" height={FLOOR - 24} />}
                </g>
              </g>
            ))}
            <rect data-b="band" data-f={f} x={X0 - 18} y={top - 8} width={BAY * BAYS + 36} height="13" fill="#f3ead8" />
          </g>
        );
      })}

      {/* Roof line and entrance, last of all */}
      <g data-b="cap">
        <rect x={X0 - 18} y={ROOF - 26} width={BAY * BAYS + 36} height="20" fill="#f3ead8" />
        <rect x={X0 + 120} y={ROOF - 46} width="110" height="22" fill="#d3c6aa" />
        <rect x={X0 + 146} y={GROUND - 60} width="128" height="60" fill="#12324a" />
        <rect x={X0 + 154} y={GROUND - 52} width="54" height="52" fill="#ffd27d" opacity=".9" />
        <rect x={X0 + 212} y={GROUND - 52} width="54" height="52" fill="#ffd27d" opacity=".9" />
        <rect x={X0 + 128} y={GROUND - 70} width="164" height="11" fill="#f26b1d" />
      </g>

      {/* Scaffolding: up with the frame, down before handover */}
      {range(FLOORS).map((f) => (
        <g key={f} data-b="scaf" data-f={f} stroke="#12324a" strokeWidth="2.2" fill="none">
          <path d={`M${X0 - 60} ${floorY(f)}V${floorY(f + 1) - 14}M${X0 - 24} ${floorY(f)}V${floorY(f + 1) - 14}M${X0 - 60} ${floorY(f)}L${X0 - 24} ${floorY(f + 1)}`} />
          <path d={`M${X0 - 66} ${floorY(f + 1)}H${X0 - 18}`} stroke="#f26b1d" strokeWidth="5" />
          <path d={`M${X0 - 66} ${floorY(f + 1) - 14}H${X0 - 18}`} strokeWidth="1.6" />
        </g>
      ))}
    </g>
  );
}

/** `viewBox` crops the drawing, for the stills on the service pages. */
export function BuildScene({ viewBox = "0 0 1600 900" }: { viewBox?: string }) {
  return (
    <div className="scene" aria-hidden="true">
      <div className="sky sky--1" />
      <div className="sky sky--2" />
      <div className="sky sky--3" />
      <svg className="scene__svg" viewBox={viewBox} preserveAspectRatio="xMidYMax slice" focusable="false">
        <defs>
          <pattern id="blocks" width="28" height="16" patternUnits="userSpaceOnUse">
            <rect width="28" height="16" fill="#dcc9a3" />
            <path d="M0 0H28M0 8H28M8 0V8M22 8V16" stroke="#bfa678" strokeWidth="1.4" />
          </pattern>
        </defs>
        <circle className="sun" cx="1500" cy="330" r="44" fill="#fff4d6" />
        <Skyline />
        <rect x="-2400" y="690" width="6400" height="60" fill="#7fa6bb" />
        <path className="ripples" d="M60 706h90M260 716h140M520 704h70M640 722h110M1210 708h120M1400 718h90M130 730h70M430 734h90" stroke="#cfe3ec" strokeWidth="2.4" />
        <rect x="-2400" y="742" width="6400" height="170" fill="#e3cfa6" />
        <path d="M-2400 742h6400v12H-2400z" fill="#d6bf92" />

        <Building />
        <Crane />

        {/* Barriers either side of the plot; the ground in front stays clear for the stage labels */}
        {[-60, 50, 160, 270, 380, 490].map((x, i) => (
          <g key={x} transform={`translate(${x} 792) scale(.8)`}>
            <path d="M0 40L10 0H112L122 40Z" fill={i % 2 ? "#eef0ec" : "#f26b1d"} />
            <path d="M0 40L4 24H118L122 40Z" fill="#12324a" opacity=".14" />
          </g>
        ))}
        <g>
          <path d="M650 812h110M646 804h118M652 796h108" stroke="#12324a" strokeWidth="4" />
          <rect x={X1 + 150} y="778" width="92" height="38" fill="url(#blocks)" />
        </g>

        <Worker id="0" x={X0 - 96} y={806} />
        <Worker id="0" x={X0 - 66} y={808} flip vest="#ffd23f" />
        <Worker id="1" x={X0 + 60} y={GROUND - 6} />
        <Worker id="1" x={X0 + 262} y={GROUND - 6} flip />
        <Worker id="2" x={X0 - 42} y={floorY(1) - 3} />
        <Worker id="2" x={X0 + 158} y={GROUND - 6} flip vest="#ffd23f" />
        <Worker id="2" x={X0 + 372} y={GROUND - 6} />
        <Worker id="3" x={X0 + 54} y={floorY(5) - 6} />
        <Worker id="3" x={X0 - 42} y={floorY(4) - 3} />
        <Worker id="4" x={X0 + 158} y={floorY(1) - 6} vest="#ffd23f" />
        <Worker id="4" x={X0 + 250} y={floorY(3) - 6} flip />
        <Worker id="5" x={X0 + 330} y={808} flip />
        <Worker id="5" x={X0 + 300} y={810} vest="#ffd23f" />
      </svg>
      <div className="dusk" />
    </div>
  );
}
