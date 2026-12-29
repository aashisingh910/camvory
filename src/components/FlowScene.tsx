import { BellRing, CalendarRange, Check, Clock, DoorOpen, LogIn, LogOut, Megaphone, Receipt, ShieldCheck, Smartphone, Trophy, TriangleAlert, Users, Wrench, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/* One drawing per capability, left to right: what the camera sees, what happens, what comes out. */

const at = (Icon: LucideIcon, x: number, y: number, size = 24, cls = "fs-ink") => <Icon x={x - size / 2} y={y - size / 2} width={size} height={size} className={cls} aria-hidden="true" />;

/** A dot travelling along a path, again and again. */
const Mover = ({ d, dur = 3, delay = 0, r = 5, cls = "fs-dot" }: { d: string; dur?: number; delay?: number; r?: number; cls?: string }) => (
  <circle r={r} className={`${cls} fs-move`}>
    <animateMotion path={d} dur={`${dur}s`} begin={`-${delay}s`} repeatCount="indefinite" />
  </circle>
);

const Wire = ({ d }: { d: string }) => <path d={d} className="fs-wire" />;
const Label = ({ x, y, children, cls = "fs-label" }: { x: number; y: number; children: string; cls?: string }) => <text x={x} y={y} className={cls} textAnchor="middle">{children}</text>;
const Box = ({ x, y, w, h, cls = "fs-box", r = 10 }: { x: number; y: number; w: number; h: number; cls?: string; r?: number }) => <rect x={x} y={y} width={w} height={h} rx={r} className={cls} />;
const Tag = ({ x, y, children, w = 72, dark = false }: { x: number; y: number; children: string; w?: number; dark?: boolean }) => (
  <g>
    <Box x={x - w / 2} y={y - 9} w={w} h={18} r={9} cls={dark ? "fs-node-dark" : "fs-tag"} />
    <Label x={x} y={y + 3.5} cls={dark ? "fs-small-inv" : "fs-small"}>{children}</Label>
  </g>
);

/** A person, drawn around their own centre. `boxed` adds the detection corners. */
const Figure = ({ cls = "fs-person", boxed = false }: { cls?: string | undefined; boxed?: boolean | undefined }) => (
  <g>
    <ellipse cy={16} rx={11} ry={3} className="fs-shadow" />
    <circle cy={-9} r={6} className={cls} />
    <path d="M-9 15 V6 a9 9 0 0 1 18 0 V15 Z" className={cls} />
    {boxed && <path d="M-14 -13 V-20 H-7 M7 -20 H14 V-13 M14 13 V20 H7 M-7 20 H-14 V13" className="fs-corner" />}
  </g>
);
const Person = ({ x, y, s = 1, cls, boxed }: { x: number; y: number; s?: number; cls?: string | undefined; boxed?: boolean | undefined }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Figure cls={cls} boxed={boxed} /></g>
);
const Walker = ({ d, dur = 6, delay = 0, cls, boxed = true }: { d: string; dur?: number; delay?: number; cls?: string | undefined; boxed?: boolean }) => (
  <g className="fs-move">
    <Figure cls={cls} boxed={boxed} />
    <animateMotion path={d} dur={`${dur}s`} begin={`-${delay}s`} repeatCount="indefinite" />
  </g>
);

/** A ceiling camera with the area it covers. */
const Cam = ({ x, y = 6, to, floor = 200 }: { x: number; y?: number; to: number; floor?: number }) => (
  <g>
    <path d={`M${x} ${y + 16} L${x - to} ${floor} H${x + to} Z`} className="fs-view" />
    <rect x={x - 16} y={y} width={32} height={5} rx={2} className="fs-node-dark" />
    <path d={`M${x - 11} ${y + 7} h22 a11 11 0 0 1 -22 0 Z`} className="fs-node-dark" />
    <circle cx={x} cy={y + 12} r={3.5} className="fs-lens" />
  </g>
);

/** A shelf unit filled with products. */
const Shelf = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <g>
    <Box x={x} y={y} w={w} h={h} cls="fs-shelf" r={5} />
    {Array.from({ length: Math.floor((w - 6) / 12) }, (_, i) =>
      [0, 1].map((row) => <rect key={`${i}${row}`} x={x + 5 + i * 12} y={y + 5 + row * (h / 2 - 2)} width={8} height={h / 2 - 8} rx={2} className={(i + row) % 3 ? "fs-item" : "fs-item2"} />),
    )}
  </g>
);

/** A result card with a tinted title bar. */
const Card = ({ x, y, w, h, icon, title, children }: { x: number; y: number; w: number; h: number; icon: LucideIcon; title: string; children?: ReactNode }) => (
  <g>
    <Box x={x} y={y} w={w} h={h} />
    <path d={`M${x} ${y + 26} V${y + 10} a10 10 0 0 1 10 -10 H${x + w - 10} a10 10 0 0 1 10 10 V${y + 26} Z`} className="fs-head" />
    {at(icon, x + 15, y + 13, 14)}
    <text x={x + 28} y={y + 17} className="fs-small">{title}</text>
    {children}
  </g>
);
/** Unlabelled lines standing for report text. */
const Lines = ({ x, y, w, n = 3 }: { x: number; y: number; w: number; n?: number }) => (
  <>{Array.from({ length: n }, (_, i) => <rect key={i} x={x} y={y + i * 9} width={w - (i % 3) * 14} height={4} rx={2} className="fs-line" />)}</>
);

/** A shop front with an awning. */
const Shop = ({ x, y }: { x: number; y: number }) => (
  <g>
    <Box x={x} y={y + 12} w={64} h={42} r={4} />
    <path d={`M${x - 4} ${y + 14} L${x + 6} ${y} H${x + 58} L${x + 68} ${y + 14} Z`} className="fs-node-dark" />
    <rect x={x + 8} y={y + 22} width={22} height={18} rx={2} className="fs-shelf" />
    <rect x={x + 39} y={y + 22} width={16} height={32} rx={2} className="fs-head" />
  </g>
);

const Counter = ({ x, y }: { x: number; y: number }) => (
  <g>
    <Box x={x} y={y} w={52} h={66} cls="fs-node-dark" r={7} />
    <rect x={x + 11} y={y + 9} width={30} height={18} rx={3} className="fs-screen" />
    <rect x={x + 22} y={y + 27} width={8} height={6} className="fs-screen" />
    <rect x={x + 9} y={y + 40} width={34} height={8} rx={2} className="fs-head" />
  </g>
);

const scenes = [
  /* Footfall: people crossing a counting line in a doorway */
  () => (
    <>
      <Box x={14} y={38} w={460} h={188} cls="fs-floor" />
      <Cam x={244} to={120} floor={212} />
      <rect x={237} y={38} width={14} height={46} className="fs-wall" />
      <rect x={237} y={188} width={14} height={38} className="fs-wall" />
      <path d="M251 84 A52 52 0 0 1 303 136" className="fs-swing" />
      <line x1={244} x2={244} y1={86} y2={186} className="fs-limit" />
      <Shelf x={340} y={48} w={120} h={32} />
      <Shelf x={340} y={188} w={120} h={30} />
      <Label x={90} y={60}>Outside</Label><Label x={300} y={60}>Inside</Label>
      <Walker d="M40 112 H440" dur={6} />
      <Walker d="M40 140 C160 140 220 112 440 118" dur={7} delay={3.4} />
      <Walker d="M440 162 H40" dur={8} delay={2} cls="fs-person2" />
      <Tag x={244} y={214} w={92} dark>Counting line</Tag>
      <Wire d="M476 90 H520" /><Mover d="M476 90 H520" dur={1.4} />
      <Wire d="M476 176 H520" /><Mover d="M476 176 H520" dur={1.4} delay={0.7} cls="fs-dot2" />
      <Card x={522} y={56} w={184} h={70} icon={LogIn} title="Entries">
        {[0, 1, 2, 3, 4].map((i) => <g key={i} className="fs-join" style={{ animationDelay: `${i * 0.5}s` }}><Person x={546 + i * 34} y={101} s={0.75} /></g>)}
      </Card>
      <Card x={522} y={142} w={184} h={70} icon={LogOut} title="Exits">
        {[0, 1, 2].map((i) => <g key={i} className="fs-join" style={{ animationDelay: `${i * 0.7}s` }}><Person x={546 + i * 34} y={187} s={0.75} cls="fs-person2" /></g>)}
      </Card>
    </>
  ),
  /* Behaviour: warm patches forming on a floor plan */
  () => (
    <>
      <Box x={14} y={34} w={530} h={212} cls="fs-floor" />
      <Cam x={279} to={180} floor={230} />
      <Shelf x={66} y={50} w={130} h={34} /><Shelf x={362} y={50} w={130} h={34} />
      <Shelf x={66} y={196} w={130} h={34} /><Shelf x={232} y={122} w={96} h={40} />
      <Box x={440} y={176} w={88} h={54} cls="fs-node-dark" r={6} /><Label x={484} y={207} cls="fs-small-inv">Till</Label>
      {([[130, 110, 30], [282, 186, 44], [428, 112, 24]] as const).map(([x, y, r], i) => (
        <g key={x}>
          <circle cx={x} cy={y} r={r} className="fs-heat" style={{ animationDelay: `${i * 0.7}s` }} />
          <circle cx={x} cy={y} r={r * 0.55} className="fs-heat" style={{ animationDelay: `${i * 0.7 + 0.3}s` }} />
        </g>
      ))}
      <path d="M22 140 H100 L140 108 H220 L270 186 H340 L420 112 H470 L484 172" className="fs-route" />
      <Walker d="M22 140 H100 L140 108 H220 L270 186 H340 L420 112 H470 L484 172" dur={13} />
      <Person x={112} y={112} boxed /><Person x={262} y={190} boxed /><Person x={306} y={192} boxed />
      <Tag x={40} y={164} w={46} dark>Door</Tag>
      <Tag x={282} y={228} w={90}>Dwell area</Tag>
      <Wire d="M546 140 H576" /><Mover d="M546 140 H576" dur={1.2} />
      <Card x={578} y={66} w={128} h={148} icon={Users} title="Floor view">
        {([["Passing", 0.14], ["Browsing", 0.45], ["Lingering", 0.9]] as const).map(([name, o], i) => (
          <g key={name}>
            <circle cx={598} cy={116 + i * 34} r={10} className="fs-swatch" style={{ opacity: o }} />
            <text x={616} y={120 + i * 34} className="fs-small">{name}</text>
          </g>
        ))}
      </Card>
    </>
  ),
  /* Monitoring: many streams into one screen, one flagged */
  () => (
    <>
      {([["Door", 14], ["Aisle", 96], ["Billing", 178]] as const).map(([name, y], i) => (
        <g key={name}>
          <Box x={14} y={y} w={112} h={72} cls="fs-floor" r={7} />
          <Shelf x={20} y={y + 6} w={60} h={22} />
          <Person x={46 + i * 24} y={y + 46} s={0.8} boxed />
          <circle cx={114} cy={y + 12} r={3.5} className="fs-rec" />
          <Tag x={104} y={y + 58} w={42} dark>{name}</Tag>
          <Wire d={`M128 ${y + 36} C170 ${y + 36} 160 132 196 132`} />
          <Mover d={`M128 ${y + 36} C170 ${y + 36} 160 132 196 132`} delay={i * 0.7} r={4} />
        </g>
      ))}
      <circle cx={230} cy={132} r={34} className="fs-node-dark" />
      {at(ShieldCheck, 230, 132, 32, "fs-white")}
      <Label x={230} y={80}>Health check</Label>
      <Tag x={230} y={182} w={60}>Blurred</Tag><Tag x={230} y={204} w={60}>Blocked</Tag><Tag x={230} y={226} w={60}>Moved</Tag>
      <Wire d="M266 132 H308" />
      <Box x={310} y={40} w={288} h={178} cls="fs-node-dark" />
      <Label x={454} y={58} cls="fs-small-inv">One screen</Label>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 320 + (i % 3) * 92, y = 68 + Math.floor(i / 3) * 72;
        return (
          <g key={i}>
            <Box x={x} y={y} w={84} h={64} cls={i === 4 ? "fs-flag" : "fs-floor"} r={6} />
            {i === 4 ? <>{at(TriangleAlert, x + 42, y + 24, 24, "fs-white")}<Label x={x + 42} y={y + 52} cls="fs-small-inv">Check</Label></> : (
              <><Shelf x={x + 6} y={y + 6} w={48} h={18} /><Person x={x + 24 + (i % 3) * 18} y={y + 42} s={0.7} /></>
            )}
          </g>
        );
      })}
      <Wire d="M600 132 H626" /><Mover d="M600 132 H626" dur={1} />
      <Card x={628} y={84} w={78} h={96} icon={TriangleAlert} title="Alert">
        <g className="fs-ring">{at(BellRing, 667, 140, 36)}</g>
        <Label x={667} y={172} cls="fs-small">Billing view</Label>
      </Card>
    </>
  ),
  /* Business intelligence: two sources joining into one view */
  () => (
    <>
      <Card x={14} y={20} w={150} h={96} icon={Users} title="Visitor counts">
        <path d="M30 108 V60 H62 V108" className="fs-swing" />
        {[0, 1, 2].map((i) => <g key={i} className="fs-join" style={{ animationDelay: `${i * 0.5}s` }}><Person x={84 + i * 28} y={84} s={0.85} boxed /></g>)}
      </Card>
      <Card x={14} y={144} w={150} h={104} icon={Receipt} title="POS bills">
        {[0, 1, 2].map((i) => (
          <g key={i} className="fs-join" style={{ animationDelay: `${i * 0.6}s` }}>
            <path d={`M${30 + i * 42} 178 h30 v58 l-5 -4 -5 4 -5 -4 -5 4 -5 -4 -5 4 Z`} className="fs-tag" />
            <Lines x={35 + i * 42} y={186} w={20} n={4} />
          </g>
        ))}
      </Card>
      <Wire d="M166 68 C230 68 220 134 262 134" /><Wire d="M166 196 C230 196 220 138 262 138" />
      <Mover d="M166 68 C230 68 220 134 262 134" /><Mover d="M166 196 C230 196 220 138 262 138" delay={0.8} cls="fs-dot2" />
      <circle cx={306} cy={136} r={44} className="fs-node-dark" />
      {at(Clock, 306, 118, 22, "fs-white")}
      <Label x={306} y={147} cls="fs-small-inv">Matched</Label><Label x={306} y={161} cls="fs-small-inv">by hour</Label>
      <Wire d="M352 136 H404" /><Mover d="M352 136 H404" dur={1.6} />
      <Card x={406} y={28} w={300} h={214} icon={LogIn} title="One store view">
        <circle cx={520} cy={128} r={60} className="fs-set" /><circle cx={592} cy={128} r={60} className="fs-set2" />
        <Label x={492} y={132}>Came in</Label><Label x={624} y={132}>Bought</Label>
        <Tag x={556} y={128} w={48} dark>Both</Tag>
        <Tag x={478} y={210} w={90}>Morning</Tag><Tag x={574} y={210} w={90}>Afternoon</Tag><Tag x={664} y={210} w={70}>Evening</Tag>
        <Lines x={420} y={224} w={270} n={1} />
      </Card>
    </>
  ),
  /* Path mapping: routes drawn across a floor */
  () => {
    const routes = ["M62 130 C100 130 100 66 160 70 C260 74 300 90 390 66 S580 100 620 128", "M62 140 C120 160 170 208 290 196 S520 190 620 144", "M62 135 C160 110 250 120 300 150 C250 190 130 180 62 148"];
    return (
      <>
        <Box x={14} y={22} w={692} h={226} cls="fs-floor" />
        <rect x={14} y={104} width={10} height={60} className="fs-wall" />
        {at(DoorOpen, 44, 134, 30)}<Tag x={44} y={172} w={46} dark>Door</Tag>
        <Shelf x={108} y={32} w={120} h={30} /><Tag x={168} y={92} w={64}>New in</Tag>
        {[0, 1, 2].map((i) => <g key={i}><Box x={362 + i * 38} y={30} w={34} h={38} r={3} /><path d={`M${367 + i * 38} 34 q6 16 0 30 M${379 + i * 38} 34 q6 16 0 30`} className="fs-swing" /></g>)}
        <Tag x={417} y={90} w={90}>Fitting room</Tag>
        <Box x={250} y={176} w={96} h={34} cls="fs-shelf" r={17} />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={270 + i * 19} cy={193} r={7} className={i % 2 ? "fs-item" : "fs-item2"} />)}
        <Tag x={298} y={228} w={46}>Sale</Tag>
        <Counter x={626} y={102} /><Tag x={652} y={188} w={40} dark>Till</Tag>
        {routes.map((d, i) => (
          <g key={d}>
            <path d={d} className={i === 2 ? "fs-route fs-route2" : "fs-route"} />
            <Walker d={d} dur={9 + i} delay={i * 2.5} cls={i === 2 ? "fs-person2" : "fs-person"} />
          </g>
        ))}
        <Tag x={150} y={212} w={130}>Left without buying</Tag>
      </>
    );
  },
  /* Zones: displays compared by the attention they hold */
  () => (
    <>
      <Box x={14} y={38} w={692} h={164} cls="fs-floor" />
      <Cam x={360} to={300} floor={200} />
      {([[130, 46], [360, 70], [590, 32]] as const).map(([x, r], i) => <circle key={x} cx={x} cy={120} r={r} className="fs-halo" style={{ animationDelay: `${i * 0.5}s` }} />)}
      <Box x={78} y={78} w={104} h={84} r={4} />
      {[104, 156].map((x) => <g key={x}><circle cx={x} cy={96} r={7} className="fs-person2" /><path d={`M${x - 10} 108 h20 l-4 18 6 26 h-24 l6 -26 Z`} className="fs-person2" /></g>)}
      <Person x={130} y={180} boxed />
      <Box x={304} y={104} w={112} h={42} cls="fs-shelf" r={21} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={318 + i * 18} y={112 + (i % 2) * 12} width={13} height={13} rx={3} className={i % 2 ? "fs-item" : "fs-item2"} />)}
      <Person x={288} y={118} boxed /><Person x={432} y={132} boxed /><Person x={360} y={178} boxed />
      <Shelf x={534} y={80} w={112} h={34} /><Shelf x={534} y={120} w={112} h={34} />
      <Person x={668} y={172} cls="fs-person2" />
      <Walker d="M30 184 H690" dur={14} cls="fs-person2" boxed={false} />
      {([[130, "Window", "Holds some"], [360, "Sale table", "Holds most"], [590, "Back wall", "Holds little"]] as const).map(([x, name, held], i) => (
        <g key={name}>
          <Wire d={`M${x} 204 V214`} />
          <Label x={x} y={228}>{name}</Label>
          <Tag x={x} y={246} w={92} dark={i === 1}>{held}</Tag>
        </g>
      ))}
    </>
  ),
  /* Queue: people lining up to a counter and a limit */
  () => (
    <>
      <Box x={14} y={40} w={510} h={190} cls="fs-floor" />
      <Cam x={240} to={170} floor={214} />
      <Person x={46} y={120} cls="fs-person2" /><Counter x={66} y={90} /><Tag x={92} y={172} w={62} dark>Counter</Tag>
      {[104, 164].map((y) => (
        <g key={y}>
          <path d={`M140 ${y} H484`} className="fs-rope" />
          {[140, 226, 312, 398, 484].map((x) => <circle key={x} cx={x} cy={y} r={4.5} className="fs-node-dark" />)}
        </g>
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i} className="fs-join" style={{ animationDelay: `${i * 0.45}s` }}><Person x={154 + i * 48} y={132} cls={i > 4 ? "fs-person2" : undefined} boxed /></g>
      ))}
      <line x1={370} x2={370} y1={74} y2={194} className="fs-limit" /><Tag x={370} y={64} w={78} dark>Your limit</Tag>
      <Tag x={214} y={190} w={64}>Waiting</Tag>
      <path d="M442 160 C460 204 490 200 512 204" className="fs-route fs-route2" />
      <Walker d="M442 150 C460 204 490 200 514 204" dur={4.5} cls="fs-person2" boxed={false} />
      <Tag x={440} y={214} w={62}>Gives up</Tag>
      <Wire d="M526 134 H556" /><Mover d="M526 134 H556" dur={1} />
      <Card x={558} y={52} w={148} h={166} icon={BellRing} title="Alert to staff">
        <g className="fs-ring">{at(BellRing, 632, 108, 36)}</g>
        <Counter x={606} y={130} />
        <Label x={632} y={212} cls="fs-small">Open a counter</Label>
      </Card>
    </>
  ),
  /* Groups: people who arrive together, counted in clusters */
  () => (
    <>
      <Box x={14} y={38} w={522} h={176} cls="fs-floor" />
      <Cam x={300} to={220} floor={200} />
      <rect x={52} y={38} width={10} height={48} className="fs-wall" /><rect x={52} y={176} width={10} height={38} className="fs-wall" />
      {at(DoorOpen, 34, 130, 26)}
      <g className="fs-join">
        <ellipse cx={120} cy={130} rx={34} ry={42} className="fs-group" />
        <Person x={120} y={130} s={1.15} boxed />
      </g>
      <g className="fs-join" style={{ animationDelay: "0.6s" }}>
        <ellipse cx={240} cy={130} rx={54} ry={44} className="fs-group" />
        <Person x={222} y={130} s={1.15} /><Person x={258} y={130} s={1.15} />
      </g>
      <g className="fs-join" style={{ animationDelay: "1.2s" }}>
        <ellipse cx={412} cy={130} rx={92} ry={52} className="fs-group" />
        <Person x={362} y={128} s={1.15} /><Person x={398} y={140} s={0.75} cls="fs-person2" /><Person x={430} y={140} s={0.8} cls="fs-person2" /><Person x={468} y={128} s={1.15} />
      </g>
      <Tag x={120} y={192} w={52}>Alone</Tag><Tag x={240} y={192} w={46}>Pair</Tag><Tag x={412} y={196} w={58}>Family</Tag>
      <Label x={276} y={238}>Who arrives together is counted as one party</Label>
      <Wire d="M538 130 H566" /><Mover d="M538 130 H566" dur={1} />
      <Card x={568} y={44} w={138} h={180} icon={Users} title="Visitor mix">
        {([["Alone", 1], ["Pairs", 2], ["Families", 3]] as const).map(([name, n], row) => (
          <g key={name}>
            {Array.from({ length: n }, (_, i) => <Person key={i} x={588 + i * 16} y={96 + row * 46} s={0.7} />)}
            <text x={636} y={100 + row * 46} className="fs-small">{name}</text>
            {row < 2 && <line x1={580} x2={694} y1={120 + row * 46} y2={120 + row * 46} className="fs-rule" />}
          </g>
        ))}
      </Card>
    </>
  ),
  /* Staff filtering: staff set aside, visitors carry on */
  () => (
    <>
      <Box x={14} y={38} w={226} h={196} cls="fs-floor" />
      <Cam x={127} to={96} floor={222} />
      <Label x={127} y={252}>Everyone seen</Label>
      {([[56, 88, 0], [120, 100, 1], [196, 90, 0], [78, 150, 0], [160, 156, 1], [52, 206, 1], [130, 202, 0], [204, 204, 0]] as const).map(([x, y, staff]) => (
        <g key={`${x}${y}`}>
          <Person x={x} y={y} cls={staff ? "fs-person2" : undefined} boxed />
          {Boolean(staff) && <rect x={x - 4} y={y + 3} width={8} height={6} rx={1} className="fs-badge" />}
        </g>
      ))}
      <Wire d="M242 110 H318" />
      <Mover d="M242 110 H360 V170" dur={2.6} cls="fs-dot2" /><Mover d="M242 110 H360 C420 110 440 80 500 80" dur={3} delay={1} />
      <path d="M320 70 H400 L374 118 V152 H346 V118 Z" className="fs-shelf" />
      <Label x={360} y={60}>Staff filter</Label>
      <Tag x={292} y={166} w={62}>Uniform</Tag><Tag x={360} y={188} w={68}>Staff areas</Tag><Tag x={432} y={166} w={58}>Shifts</Tag>
      <Wire d="M392 92 C440 80 450 80 500 80" />
      <Wire d="M360 198 C360 224 420 226 500 226" /><Mover d="M360 198 C360 224 420 226 500 226" dur={2.6} delay={1.3} cls="fs-dot2" />
      <Card x={502} y={28} w={204} h={132} icon={Users} title="Visitors only">
        {[0, 1, 2, 3, 4].map((i) => <g key={i} className="fs-join" style={{ animationDelay: `${i * 0.4}s` }}><Person x={528 + i * 38} y={92} /></g>)}
        <Lines x={516} y={124} w={170} n={3} />
      </Card>
      <Card x={502} y={180} w={204} h={72} icon={ShieldCheck} title="Staff, left out of counts">
        {[0, 1, 2].map((i) => <g key={i}><Person x={528 + i * 34} y={228} s={0.75} cls="fs-person2" /><rect x={525 + i * 34} y={230} width={6} height={4} rx={1} className="fs-badge" /></g>)}
      </Card>
    </>
  ),
  /* Occupancy: a room filling and emptying against a limit */
  () => (
    <>
      <Box x={100} y={38} w={346} h={212} cls="fs-floor" />
      <Cam x={273} to={160} floor={238} />
      <rect x={94} y={82} width={12} height={46} className="fs-gap" /><rect x={94} y={174} width={12} height={46} className="fs-gap" />
      {at(DoorOpen, 52, 100, 30)}<Tag x={52} y={130} w={34} dark>In</Tag>
      {at(DoorOpen, 52, 192, 30)}<Tag x={52} y={222} w={40}>Out</Tag>
      <Shelf x={196} y={88} w={96} h={30} /><Shelf x={316} y={174} w={96} h={30} />
      {([[150, 90], [330, 92], [396, 120], [230, 160], [170, 214], [270, 220]] as const).map(([x, y], i) => (
        <g key={x} className="fs-join" style={{ animationDelay: `${i * 0.4}s` }}><Person x={x} y={y} boxed /></g>
      ))}
      <Walker d="M60 104 C130 104 150 150 210 140" dur={4} />
      <Walker d="M210 196 C150 200 130 196 60 196" dur={5} delay={1.5} cls="fs-person2" />
      <Label x={273} y={66}>Inside now</Label>
      <Wire d="M448 144 H476" />
      <Box x={478} y={38} w={46} h={212} />
      <rect x={484} y={44} width={34} height={200} rx={6} className="fs-fill" />
      <line x1={476} x2={528} y1={84} y2={84} className="fs-limit" /><Label x={501} y={28}>Your limit</Label>
      <Wire d="M526 144 H552" /><Mover d="M526 144 H552" dur={1} />
      <Card x={554} y={52} w={152} h={84} icon={DoorOpen} title="At the door">
        <circle cx={578} cy={106} r={13} className="fs-node-dark" />{at(Check, 578, 106, 16, "fs-white")}
        <text x={598} y={103} className="fs-label">Space</text><text x={598} y={119} className="fs-label">available</text>
      </Card>
      <Card x={554} y={158} w={152} h={84} icon={TriangleAlert} title="Near the limit">
        <circle cx={578} cy={212} r={13} className="fs-flag" />{at(TriangleAlert, 578, 211, 14, "fs-white")}
        <text x={598} y={209} className="fs-small">Staff are told</text><text x={598} y={224} className="fs-small">to hold entry</text>
      </Card>
    </>
  ),
  /* Marketing: a campaign between two periods */
  () => (
    <>
      <Card x={14} y={54} w={132} h={168} icon={Megaphone} title="Campaign">
        <Box x={28} y={92} w={104} h={56} cls="fs-node-dark" r={6} />
        {at(Megaphone, 80, 114, 28, "fs-white")}<Label x={80} y={142} cls="fs-small-inv">New offer</Label>
        <rect x={76} y={148} width={8} height={18} className="fs-wall" />
        {at(Smartphone, 54, 192, 30)}{at(BellRing, 104, 192, 24)}
      </Card>
      <Wire d="M148 138 H176" /><Mover d="M148 138 H176" dur={1.2} />
      {([["Before", 178, 3, false], ["During", 448, 8, true]] as const).map(([name, x, people, busy]) => (
        <g key={name}>
          <Card x={x} y={30} w={258} h={218} icon={CalendarRange} title={`${name} the campaign`}>
            <Shop x={x + 97} y={68} />
            <Box x={x + 12} y={130} w={234} h={106} cls={busy ? "fs-head" : "fs-floor"} />
            {Array.from({ length: people }, (_, i) => (
              <g key={i} className="fs-join" style={{ animationDelay: `${i * 0.2}s` }}>
                <Person x={x + (busy ? 44 : 84) + (i % 4) * (busy ? 56 : 46)} y={160 + Math.floor(i / 4) * 48} boxed />
              </g>
            ))}
          </Card>
        </g>
      ))}
      <Wire d="M438 138 H446" />
    </>
  ),
  /* Benchmarking: every store feeding one ranked list */
  () => (
    <>
      {["North", "East", "West"].map((name, i) => (
        <g key={name}>
          <Shop x={22} y={14 + i * 84} />
          <Person x={106} y={48 + i * 84} s={0.75} boxed />
          <Tag x={150} y={44 + i * 84} w={46}>{name}</Tag>
          <Wire d={`M176 ${44 + i * 84} C230 ${44 + i * 84} 220 130 262 130`} />
          <Mover d={`M176 ${44 + i * 84} C230 ${44 + i * 84} 220 130 262 130`} delay={i * 0.6} r={4} />
        </g>
      ))}
      <circle cx={306} cy={130} r={44} className="fs-node-dark" />
      {at(ShieldCheck, 306, 112, 22, "fs-white")}
      <Label x={306} y={141} cls="fs-small-inv">Same</Label><Label x={306} y={155} cls="fs-small-inv">rules</Label>
      <Tag x={306} y={196} w={112}>Comparable stores</Tag>
      <Wire d="M352 130 H398" /><Mover d="M352 130 H398" dur={1.4} />
      <Card x={400} y={14} w={306} h={232} icon={Trophy} title="Ranked list">
        {([[Trophy, "North", "Leading", "fs-node-dark"], [Check, "West", "On track", "fs-head"], [Wrench, "East", "Needs support", "fs-floor"]] as const).map(([RankIcon, store, state, cls], i) => (
          <g key={store} className="fs-join" style={{ animationDelay: `${i * 0.5}s` }}>
            <Box x={412} y={50 + i * 65} w={282} h={56} cls={cls} />
            {at(RankIcon, 436, 78 + i * 65, 22, i ? "fs-ink" : "fs-white")}
            <text x={458} y={74 + i * 65} className={i ? "fs-label" : "fs-label-inv"}>{`${store} store`}</text>
            <text x={458} y={92 + i * 65} className={i ? "fs-small" : "fs-small-inv"}>{state}</text>
            <Lines x={588} y={68 + i * 65} w={90} />
          </g>
        ))}
      </Card>
    </>
  ),
];

export default function FlowScene({ index, title }: { index: number; title: string }) {
  const Scene = scenes[index % scenes.length]!;
  return (
    <svg className="fs" viewBox="0 0 720 260" role="img" aria-label={`${title}: how it works`}>
      <Scene />
    </svg>
  );
}
