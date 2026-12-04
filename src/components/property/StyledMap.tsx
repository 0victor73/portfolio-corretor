import { neighborhoods, neighborhoodNames, type NeighborhoodName } from "@/data/neighborhoods";

/**
 * Mapa estilizado em SVG (sem API externa, sem custo, sem rastreio).
 * Mostra a península de Salvador de forma abstrata e destaca o bairro.
 * EDITAR: para outra cidade, redesenhe o `coast` e ajuste neighborhoods.ts.
 */
const coast = "M60 0 L400 0 L400 22 C 370 52, 330 92, 290 126 C 262 150, 236 172, 196 196 C 160 218, 124 236, 84 240 C 66 242, 54 232, 50 214 C 44 184, 46 150, 40 116 C 34 80, 44 40, 60 0 Z";

export function StyledMap({ active }: { active: NeighborhoodName }) {
  const a = neighborhoods[active].map;
  return (
    <figure className="relative overflow-hidden border border-line bg-ink-2">
      <svg viewBox="0 0 400 300" className="block h-auto w-full" role="img" aria-label={`Mapa ilustrativo de Salvador com destaque para ${active}`}>
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="rgb(237 232 223 / 0.05)" strokeWidth="0.5" />
          </pattern>
          <radialGradient id="glow">
            <stop offset="0" stopColor="#cdb48a" stopOpacity="0.35" />
            <stop offset="1" stopColor="#cdb48a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="url(#grid)" />
        <path d={coast} fill="rgb(237 232 223 / 0.06)" stroke="rgb(237 232 223 / 0.35)" strokeWidth="0.8" />
        {/* linhas de cota decorativas acompanhando a costa */}
        {[10, 22, 36].map((o) => (
          <path key={o} d={coast} fill="none" stroke="rgb(205 180 138 / 0.12)" strokeWidth="0.5" transform={`translate(${o * 0.35} ${o})`} />
        ))}
        <text x="14" y="170" fill="rgb(237 232 223 / 0.45)" fontSize="7" letterSpacing="2" transform="rotate(-90 14 170)">
          BAÍA DE TODOS-OS-SANTOS
        </text>
        <text x="250" y="270" fill="rgb(237 232 223 / 0.45)" fontSize="7" letterSpacing="2">
          OCEANO ATLÂNTICO
        </text>

        {neighborhoodNames
          .filter((n) => n !== active)
          .map((n) => {
            const p = neighborhoods[n].map;
            return (
              <g key={n}>
                <circle cx={p.x} cy={p.y} r="2.5" fill="rgb(237 232 223 / 0.55)" />
                <text x={p.x > 300 ? p.x - 7 : p.x + 7} y={p.y + 3} textAnchor={p.x > 300 ? "end" : "start"} fill="rgb(237 232 223 / 0.6)" fontSize="8">
                  {n}
                </text>
              </g>
            );
          })}

        <circle cx={a.x} cy={a.y} r="40" fill="url(#glow)" />
        <circle cx={a.x} cy={a.y} r="5" fill="#cdb48a" />
        <circle cx={a.x} cy={a.y} r="5" fill="none" stroke="#cdb48a" className="origin-center animate-pulse-ring motion-reduce:hidden" style={{ transformBox: "fill-box" }} />
        <text x={a.x > 300 ? a.x - 10 : a.x + 10} y={a.y - 8} textAnchor={a.x > 300 ? "end" : "start"} fill="#ede8df" fontSize="11" fontStyle="italic" fontFamily="var(--font-display)">
          {active}
        </text>

        <g transform="translate(372 270)" fill="none" stroke="rgb(237 232 223 / 0.5)" strokeWidth="0.8">
          <path d="M0 -12 L4 0 L0 -3 L-4 0 Z" fill="rgb(237 232 223 / 0.5)" />
          <text y="10" textAnchor="middle" fill="rgb(237 232 223 / 0.6)" stroke="none" fontSize="7">
            N
          </text>
        </g>
      </svg>
      <figcaption className="border-t border-line px-5 py-4 text-sm text-mute">
        <span className="text-bone">{active}</span> · {neighborhoods[active].blurb} <span className="block pt-1 text-xs">Localização aproximada. O endereço exato é informado no agendamento da visita.</span>
      </figcaption>
    </figure>
  );
}
