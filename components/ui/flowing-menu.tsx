'use client';

import {
  useEffect,
  useRef,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { ArrowUpRight } from 'lucide-react';

export interface FlowingMenuItem {
  text: string;
  link?: string;
  image?: string;
  marquee?: string;
  meta?: string;
}

export interface FlowingMenuProps {
  items?: FlowingMenuItem[];
  speed?: number;
  textColor?: string;
  bgColor?: string;
  borderColor?: string;
  dividers?: boolean;
  align?: 'center' | 'left';
  showIndex?: boolean;
  showArrow?: boolean;
  activeIndex?: number;
  onItemClick?: (
    item: FlowingMenuItem,
    index: number,
    event: ReactMouseEvent<HTMLElement>
  ) => void;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

const ROOT = 'group/fm relative box-border h-full w-full overflow-hidden';
const LIST = 'relative m-0 flex h-full list-none flex-col p-0';
const ITEM =
  'group/item relative min-h-14 flex-[1_1_0] overflow-hidden [container-type:size]';
const DIVIDER =
  'pointer-events-none absolute top-0 right-0 left-0 h-px origin-left bg-[var(--flowing-menu-border,rgba(255,255,255,0.14))]';
const LINK =
  'relative box-border grid h-full w-full cursor-pointer grid-cols-[1fr_auto_1fr] items-center gap-4 border-0 bg-transparent px-[clamp(16px,4cqw,40px)] py-0 text-left text-inherit no-underline outline-none transition-all duration-[300ms] ease-[ease] [-webkit-tap-highlight-color:transparent] [font:inherit] group-data-[align=left]/fm:grid-cols-[auto_1fr_auto] hover:bg-surface-muted/30 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current';
const INDEX =
  'min-w-[1.6em] justify-self-start text-[clamp(11px,12cqh,15px)] tabular-nums opacity-50 font-mono';
const LABEL =
  'flex items-center gap-[0.28em] justify-self-center overflow-hidden py-[0.06em] text-[clamp(16px,40cqh,140px)] leading-[1.1] font-bold tracking-[-0.03em] whitespace-nowrap group-data-[align=left]/fm:justify-self-start';
const LABEL_TEXT = 'block';
const DOT = 'block h-[0.2em] w-[0.2em] shrink-0 rounded-full bg-accent';
const END = 'flex items-center gap-3.5 justify-self-end';
const META =
  'text-[clamp(11px,12cqh,15px)] tabular-nums opacity-60 font-mono';
const ARROW = 'grid place-items-center opacity-65';

export function FlowingMenu({
  items = [],
  textColor = 'var(--foreground)',
  bgColor = 'transparent',
  borderColor = 'var(--border)',
  dividers = true,
  align = 'left',
  showIndex = true,
  showArrow = true,
  activeIndex,
  onItemClick,
  ariaLabel = 'Business Niches',
  className = '',
  style,
}: FlowingMenuProps) {
  const rootRef = useRef<HTMLElement>(null);
  const settingsRef = useRef({ onItemClick });

  useEffect(() => {
    settingsRef.current = { onItemClick };
  });

  return (
    <nav
      ref={rootRef}
      className={[ROOT, className].filter(Boolean).join(' ')}
      style={
        {
          backgroundColor: bgColor,
          color: textColor,
          '--flowing-menu-border': borderColor,
          ...style,
        } as CSSProperties
      }
      aria-label={ariaLabel}
      data-align={align === 'left' ? 'left' : 'center'}
    >
      <ul className={LIST}>
        {items.map((item, index) => {
          const active = index === activeIndex;
          const content = (
            <>
              <span className={INDEX} aria-hidden="true">
                {showIndex ? String(index + 1).padStart(2, '0') : null}
              </span>
              <span className={LABEL}>
                <span className={LABEL_TEXT}>{item.text}</span>
                {active && <span className={DOT} aria-hidden="true" />}
              </span>
              <span className={END} aria-hidden="true">
                {item.meta ? <span className={META}>{item.meta}</span> : null}
                {showArrow ? (
                  <span className={ARROW}>
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5" />
                  </span>
                ) : null}
              </span>
            </>
          );

          return (
            <li
              key={`${item.text}-${index}`}
              className={ITEM}
            >
              {dividers && index > 0 && (
                <span className={DIVIDER} aria-hidden="true" />
              )}
              {item.link ? (
                <a
                  className={LINK}
                  href={item.link}
                  aria-current={active ? 'page' : undefined}
                >
                  {content}
                </a>
              ) : (
                <button
                  type="button"
                  className={`${LINK} ${active ? 'bg-surface-muted/50' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) =>
                    settingsRef.current.onItemClick?.(item, index, e)
                  }
                >
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default FlowingMenu;
