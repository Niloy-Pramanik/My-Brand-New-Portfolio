import { Live } from '@/components/shared/Live';
import { CORAL, GOLD, LIME } from '@/lib/palette';

interface WindowCardProps {
  /** Panel colour. */
  color: string;
  /** Layout classes for the panel. Leave room at the bottom for the line that crosses it. */
  className?: string;
  /** Pale panel: the line turns dark where it crosses it. */
  pale?: boolean;
  children: React.ReactNode;
}

/** Title bar of the outlined windows: three dots, then minimise, maximise and close. Decorative. */
export function WindowBar() {
  return (
    <div aria-hidden="true" className="window__bar">
      <svg viewBox="0 0 70 20">
        {[LIME, GOLD, CORAL].map((fill, index) => <circle key={fill} cx={10 + index * 25} cy="10" r="9" fill={fill} />)}
      </svg>
      <svg viewBox="0 0 114 30">
        <rect x="1" y="1" width="32" height="28" rx="8" /><path d="M9 21h16" />
        <rect x="41" y="1" width="32" height="28" rx="8" /><rect x="50" y="8" width="14" height="14" rx="3" />
        <rect x="81" y="1" width="32" height="28" rx="8" /><path d="M91 9l12 12M103 9l-12 12" />
      </svg>
    </div>
  );
}

/** Outlined app window with a colour panel that hangs past its lower edge. */
export function WindowCard({ color, className = '', pale = false, children }: WindowCardProps) {
  return (
    <Live className="window-box">
      <div className="window">
        <WindowBar />
        <div className={`window__panel ${className}`} style={{ backgroundColor: color }}>{children}</div>
        <span aria-hidden="true" className={`window__line ${pale ? 'window__line--pale' : ''}`} />
      </div>
    </Live>
  );
}
