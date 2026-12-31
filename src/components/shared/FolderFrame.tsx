interface FolderFrameProps {
  label: string;
  /** Shows the round arrow. The caller supplies the link itself. */
  arrow?: boolean;
  /** Grows with its content instead of keeping a picture's proportions. Name the tone behind the label. */
  panel?: 'light' | 'dark';
  children: React.ReactNode;
}

/** Picture in an outlined folder: slanted tab with three dots, label pill and arrow button. */
export function FolderFrame({ label, arrow = false, panel, children }: FolderFrameProps) {
  return (
    <div className={`folder w-full ${panel ? `folder--panel folder--${panel}` : ''}`}>
      <svg aria-hidden="true" viewBox="0 0 620 186" className="folder__tab">
        <path d="M0 186V122C0 55 55 0 122 0H363C405 0 442 21 465 55L515 129C539 165 576 185 620 186" />
        {[158, 229, 300].map((cx) => <circle key={cx} cx={cx} cy="93" r="22" />)}
      </svg>
      <div className="folder__body">
        <div className="folder__media">
          {children}
          <span className="folder__label">{label}</span>
          {arrow && (
            <span aria-hidden="true" className="folder__arrow">
              <svg viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 31C22 37 42 29 53 8M37 9L54 6L51 23" />
              </svg>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
