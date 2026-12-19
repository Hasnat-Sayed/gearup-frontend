import { StatusBadge } from "@/components/shared/status-badge";
import type { OrderStatus } from "@/lib/order-status";

// Where each order status sits on the trail, in percent of the picture.
const stops: { status: OrderStatus; left: number; top: number }[] = [
  { status: "PLACED", left: 10, top: 74 },
  { status: "CONFIRMED", left: 30, top: 60 },
  { status: "PAID", left: 50, top: 47 },
  { status: "PICKED_UP", left: 70, top: 32 },
  { status: "RETURNED", left: 90, top: 62 },
];

/**
 * A mountain trail with one stop per order status. The trail draws itself when
 * you scroll to it, with CSS only (see trail-* in globals.css). The steps
 * below it carry the same facts, so screen readers skip the picture.
 */
export function TrailScene() {
  return (
    <div aria-hidden="true" className="trail-scene relative h-38 md:h-75">
      <svg
        viewBox="0 0 1000 300"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
      >
        <defs>
          <linearGradient id="trail-sky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--trail-sky-from)" />
            <stop offset="1" stopColor="var(--trail-sky-to)" />
          </linearGradient>
        </defs>
        <rect width="1000" height="300" fill="url(#trail-sky)" />
        <path
          className="fill-trail-1"
          d="M0 190L90 130 170 172 290 84 380 150 470 104 560 168 690 60 790 140 880 88 1000 160V300H0Z"
        />
        <path
          className="fill-trail-2"
          d="M0 226L120 176 210 206 330 132 430 180 540 130 640 160 760 96 850 158 930 132 1000 180V300H0Z"
        />
        <path
          className="fill-trail-3"
          d="M-10 244L60 232 100 222 170 204 230 196 300 180 360 158 430 152 500 141 560 120 630 108 700 96 750 122 810 142 860 172 900 186 960 204 1010 212V302H-10Z"
        />
        <path
          className="fill-trail-4"
          d="M0 262L90 250L180 262L290 236L400 250L520 214L640 232L760 206L880 240L1000 250V302H0Z"
        />
        <path
          className="fill-trail-4"
          d="M37 242L39.7 251H38.5L40.6 260H33.5L35.6 251H34.4ZM48 240L50.7 249H49.4L51.6 259H44.2L46.5 249H45.2ZM26 240L28.7 251H27.2L29.8 262H21.3L23.8 251H22.4ZM83 228L87.2 241H85.5L88.5 254H78.3L81.4 241H79.6ZM73 236L75.9 246H74.6L76.9 255H69.2L71.5 246H70.2ZM232 233L235.5 243H234.1L236.5 253H228.5L230.9 243H229.5ZM208 240L210.4 249H209.2L211.3 258H204.2L206.3 249H205.0ZM211 231L214.6 244H212.7L215.9 258H205.2L208.4 244H206.6ZM252 222L256.2 235H254.4L257.5 248H247.3L250.3 235H248.5ZM250 229L253.3 239H251.9L254.2 248H246.7L248.9 239H247.6ZM407 227L410.6 239H409.0L411.8 251H402.4L405.2 239H403.5ZM436 216L439.7 229H437.9L441.0 242H430.6L433.7 229H431.9ZM446 222L448.5 230H447.3L449.4 239H442.3L444.4 230H443.2ZM427 221L430.8 233H429.1L432.0 245H422.4L425.3 233H423.6ZM420 228L423.2 238H421.9L424.1 247H416.7L418.9 238H417.6ZM598 211L600.9 220H599.6L601.8 229H594.7L596.8 220H595.5ZM630 207L633.5 220H631.6L634.8 233H624.3L627.5 220H625.6ZM603 209L606.2 219H604.8L607.2 229H599.2L601.6 219H600.2ZM628 210L631.3 222H629.6L632.4 233H623.2L626.0 222H624.4ZM626 207L629.9 220H628.1L631.2 233H620.8L623.9 220H622.1ZM851 213L853.8 224H852.3L854.8 235H846.3L848.9 224H847.4ZM857 215L859.9 226H858.4L861.0 236H852.4L855.0 226H853.5ZM827 208L830.0 218H828.6L831.0 228H823.0L825.4 218H824.0ZM871 223L873.8 232H872.6L874.7 241H867.8L869.9 232H868.7ZM819 202L822.7 214H821.0L823.9 226H814.4L817.3 214H815.6Z"
        />
        <path
          className="fill-trail-5"
          d="M0 292L120 276L250 288L380 270L520 282L660 262L800 278L910 266L1000 280V302H0Z"
        />
        <path
          className="fill-trail-5"
          d="M6 264L10.5 279H8.4L12.0 294H-0.0L3.6 279H1.5ZM18 265L22.1 279H20.2L23.5 293H12.6L15.9 279H13.9ZM54 263L57.6 275H55.8L58.9 288H48.8L51.8 275H50.0ZM14 268L17.9 280H16.1L19.1 293H9.0L12.0 280H10.3ZM29 265L33.0 278H31.1L34.3 291H23.7L26.9 278H25.1ZM140 248L145.2 264H142.8L146.8 281H133.6L137.5 264H135.2ZM138 250L142.4 265H140.2L143.9 281H131.7L135.4 265H133.2ZM177 260L181.1 272H179.4L182.3 284H172.7L175.6 272H173.9ZM120 253L124.0 266H122.2L125.3 279H115.1L118.1 266H116.3ZM168 252L172.7 268H170.5L174.3 283H161.8L165.5 268H163.3ZM312 255L316.2 269H314.3L317.6 282H306.7L310.0 269H308.1ZM308 254L312.4 268H310.4L313.9 283H302.3L305.8 268H303.7ZM299 252L303.8 268H301.5L305.4 284H292.4L296.3 268H294.0ZM357 240L362.3 258H359.8L364.2 276H349.7L354.0 258H351.5ZM346 241L351.4 260H348.9L353.2 278H338.7L343.1 260H340.5ZM467 254L471.2 267H469.4L472.5 280H461.9L465.1 267H463.3ZM532 250L536.7 267H534.4L538.4 283H525.0L529.0 267H526.7ZM494 247L499.3 265H496.8L501.1 283H486.7L491.0 265H488.5ZM508 250L513.3 267H510.9L515.0 284H501.4L505.5 267H503.1ZM486 257L489.7 270H488.0L491.0 282H480.9L483.9 270H482.2ZM716 247L719.9 259H718.2L721.1 271H711.3L714.3 259H712.5ZM712 235L717.4 253H714.9L719.2 271H704.7L709.1 253H706.5ZM709 248L711.9 259H710.3L713.0 271H704.0L706.7 259H705.1ZM689 243L692.8 256H691.0L694.0 268H684.1L687.1 256H685.3ZM739 246L743.4 260H741.5L744.8 274H733.8L737.1 260H735.2ZM946 251L949.3 263H947.6L950.5 275H941.0L943.8 263H942.2ZM993 253L997.0 268H995.0L998.5 282H987.1L990.5 268H988.5ZM940 250L943.6 262H942.0L944.8 274H935.5L938.3 262H936.7ZM930 247L933.5 260H931.7L934.7 272H924.8L927.8 260H926.0ZM972 254L975.7 266H974.0L976.9 279H967.1L970.1 266H968.3Z"
        />
      </svg>

      <svg
        viewBox="0 0 1000 300"
        preserveAspectRatio="none"
        className="trail-line absolute inset-0 size-full"
      >
        <path
          d="M-10 244L60 232 100 222 170 204 230 196 300 180 360 158 430 152 500 141 560 120 630 108 700 96 750 122 810 142 860 172 900 186 960 204 1010 212"
          className="fill-none stroke-brand stroke-[2.5] [stroke-dasharray:7_7] [stroke-linecap:round]"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {stops.map(({ status, left, top }, index) => (
        <div
          key={status}
          style={
            {
              left: `${left}%`,
              top: `${top}%`,
              "--stop-at": left / 100,
            } as React.CSSProperties
          }
          className="trail-stop absolute hidden -translate-x-1/2 -translate-y-[calc(100%-1rem)] flex-col items-center gap-2 md:flex"
        >
          <StatusBadge status={status} />
          <span className="flex size-7.5 items-center justify-center rounded-full border-[2.5px] border-brand bg-card text-sm font-semibold">
            {index + 1}
          </span>
        </div>
      ))}
    </div>
  );
}
