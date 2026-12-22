import * as React from 'react';

// ---------------------------------------------------------------------------
// Avatar
// ---------------------------------------------------------------------------
export interface AvatarProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Image URL. If it fails to load, the avatar falls back to the initials or `icon`. */
  src?: string;
  /** Image alt text and accessible name. Default: `name`. */
  alt?: string;
  /** Optional preformatted monogram, including both letters of a single name. */
  initials?: string;
  /** Initials fallback (first letters of up to two words) and accessible name. */
  name?: string;
  /** Shown when there is no image and no `name`. */
  icon?: React.ReactNode;
  /** 'sm' 24px, 'md' 40px, 'lg' 56px, 'xl' 96px, or a number of px. The waterdrop corner scales with it (`waterdropRadius`). Default: 'md'. */
  size?: 'sm' | 'md' | 'lg' | 'xl' | number;
  className?: string;
  style?: React.CSSProperties;
}
/** A person's or app's picture in the waterdrop shape. The ref goes to the root. */
export const Avatar: React.ForwardRefExoticComponent<AvatarProps & React.RefAttributes<HTMLSpanElement>>;
export const MochiAvatar: React.ForwardRefExoticComponent<AvatarProps & React.RefAttributes<HTMLSpanElement>>;

// ---------------------------------------------------------------------------
// Badge
// ---------------------------------------------------------------------------
export interface BadgeProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'content'> {
  children?: React.ReactNode;
  content?: string | number;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'danger' | 'info';
  count?: number;
  background?: string;
  color?: string;
}
export const Badge: React.FC<BadgeProps>;
export const MochiBadge: React.FC<BadgeProps>;

// ---------------------------------------------------------------------------
// Button
// ---------------------------------------------------------------------------
export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /**
   * Visual variant — not the native `<button type>` (see `htmlType`). Default: 'normal'.
   * 'warning' (red) is for destructive choices, 'affirmative' (green) for the
   * positive choice, 'blue' for sparing emphasis — Mochi's ButtonColors.
   */
  type?: 'normal' | 'warning' | 'affirmative' | 'blue' | 'disabled' | 'dropdown';
  /** Visual framing: 'caps' (classic brackets + bar, default) or 'drop' (shaped pill/waterdrop button). */
  appearance?: 'caps' | 'drop';
  /** Native `<button type>`. Default: 'button', so a Button inside a `<form>` doesn't submit it. */
  htmlType?: 'button' | 'submit' | 'reset';
  /** Disables the button and shows the disabled look; same as `type="disabled"`. */
  disabled?: boolean;
  /** Button label. Default: 'Button'. */
  children?: React.ReactNode;
}
/** Forwards its `ref` to the root `<button>`. */
export const Button: React.ForwardRefExoticComponent<
  ButtonProps & React.RefAttributes<HTMLButtonElement>
>;

type LocalButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>;
export interface FilterButtonProps extends LocalButtonProps {
  active?: boolean;
  count?: number | string;
  appearance?: 'soft' | 'line';
}
export const FilterButton: React.ForwardRefExoticComponent<FilterButtonProps & React.RefAttributes<HTMLButtonElement>>;
export interface ToolButtonProps extends LocalButtonProps {
  size?: number | string;
}
export const ToolButton: React.ForwardRefExoticComponent<ToolButtonProps & React.RefAttributes<HTMLButtonElement>>;
export interface BreadcrumbProps extends LocalButtonProps {
  first?: boolean;
  current?: boolean;
}
export const Breadcrumb: React.FC<BreadcrumbProps>;
export interface IndexBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  items?: { value: string; label?: string; disabled?: boolean }[];
  onSelect?: (value: string) => void;
}
export const IndexBar: React.FC<IndexBarProps>;

export interface RadioProps
  extends Omit<React.LabelHTMLAttributes<HTMLLabelElement>, 'onChange'> {
  name?: string;
  value?: string;
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  children?: React.ReactNode;
}
export const Radio: React.FC<RadioProps>;

export interface ViewSelectButtonItem {
  content: string;
  active?: boolean;
  disabled?: boolean;
}
export interface ViewSelectButtonProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  items?: ViewSelectButtonItem[];
  /** Called when a segment is chosen. `detail.direction` says which way the choice moved ('forward' to a later segment, 'back' to an earlier one, `null` for the same one), so content can enter from that side. */
  onSelect?: (
    item: ViewSelectButtonItem,
    index: number,
    detail: { direction: 'forward' | 'back' | null; from: number; to: number }
  ) => void;
  decoratorLeft?: string;
  decoratorRight?: string;
  barClasses?: string;
  decoratorClasses?: string;
  variant?: 'normal' | 'warning' | 'affirmative' | 'blue';
}
export const ViewSelectButton: React.FC<ViewSelectButtonProps>;

// ---------------------------------------------------------------------------
// Checkbox
// ---------------------------------------------------------------------------
export interface CheckboxChangeEvent {
  checked: boolean;
  value: boolean;
}
export interface CheckboxProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  checked?: boolean;
  onChange?: (event: CheckboxChangeEvent) => void;
  disabled?: boolean;
  canAnimate?: boolean;
  colorActive?: string;
  colorInactive?: string;
  colorActiveDisabled?: string;
  colorInactiveDisabled?: string;
}
export const Checkbox: React.FC<CheckboxProps>;

// ---------------------------------------------------------------------------
// Collapsable
// ---------------------------------------------------------------------------
export interface CollapsableProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onToggle' | 'title'> {
  /** Leave the header out when another control owns the disclosure. */
  headerless?: boolean;
  title?: string;
  children?: React.ReactNode;
  isOpen?: boolean;
  defaultExpanded?: boolean;
  onToggle?: (isExpanded: boolean) => void;
}
export const Collapsable: React.FC<CollapsableProps>;
export const CollapsableHeader: React.FC<React.HTMLAttributes<HTMLDivElement>>;
export const CollapsableItem: React.FC<React.HTMLAttributes<HTMLDivElement>>;
export const CollapsableFooter: React.FC<React.HTMLAttributes<HTMLDivElement>>;

// ---------------------------------------------------------------------------
// DateInput
// ---------------------------------------------------------------------------
export interface DateInputProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: string | Date;
  onChange?: (date: Date) => void;
  label?: string;
  placeholder?: string;
  minDate?: string | Date;
  maxDate?: string | Date;
  disabled?: boolean;
  className?: string;
}
export const DateInput: React.FC<DateInputProps>;

// ---------------------------------------------------------------------------
// Dialog
// ---------------------------------------------------------------------------
export interface DialogProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  isOpen?: boolean;
  onClose?: () => void;
  title?: string;
  children?: React.ReactNode;
  type?: 'default' | 'alert' | 'confirm' | 'prompt';
  onConfirm?: (value: boolean | string) => void;
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
  /**
   * Button variant for the confirm button of 'confirm'/'prompt' dialogs.
   * Default: 'affirmative' (green, the positive choice per the webOS HIG);
   * use 'warning' when confirming a destructive action.
   */
  confirmType?: ButtonProps['type'];
  /** Shows a × in the header. Default: false — Mochi/webOS dialogs close via their buttons, the scrim or Escape. */
  showCloseButton?: boolean;
  /** Card width: 320px, 420px (default) or 600px, capped to the viewport. */
  size?: 'small' | 'medium' | 'large';
  /** Optional tone accent for warning or error dialogs. @default 'normal' */
  tone?: 'normal' | 'warning' | 'error';
  /** Custom footer buttons; replaces the type-based defaults. */
  actions?: { label: React.ReactNode; onClick?: () => void; type?: ButtonProps['type'] }[];
  className?: string;
  promptValue?: string;
  onPromptChange?: (value: string) => void;
}
export const Dialog: React.FC<DialogProps>;

// ---------------------------------------------------------------------------
// Divider
// ---------------------------------------------------------------------------
export interface WordDividerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  content?: string;
  children?: string;
}
/** A short phrase between two dotted rules. */
export const WordDivider: React.FC<WordDividerProps>;

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** @default 'horizontal' */
  orientation?: 'horizontal' | 'vertical';
  /** Px height (horizontal) or width (vertical) of the line. @default 4 */
  thickness?: number;
  className?: string;
  style?: React.CSSProperties;
}
/** Two-cap divider: a left cap and a right cap meeting seamlessly at the centre, each fading in from its outer edge. */
export const Divider: React.FC<DividerProps>;

/** Which nubbin image to show — straight (`up`/`down`/`left`/`right`) or a Popup-style corner variant. */
export type NubbinDividerNubbin =
  | 'up' | 'down' | 'left' | 'right'
  | 'top-left-up' | 'top-right-up'
  | 'top-left-left' | 'top-right-right'
  | 'bottom-left-down' | 'bottom-right-down'
  | 'bottom-left-left' | 'bottom-right-right';

export interface NubbinDividerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** @default 'up' */
  nubbin?: NubbinDividerNubbin;
  /** CSS left value shifting the nubbin from centre, e.g. '50%' (default), '120px', 'calc(...)'. */
  nubbinOffset?: string;
  /** @default 'horizontal' */
  orientation?: 'horizontal' | 'vertical';
  /** Px thickness of the cap lines flanking the nubbin. The nubbin image itself is a fixed-size asset and doesn't scale with this. @default 2 (matches the nubbin's own stroke weight) */
  thickness?: number;
  className?: string;
  style?: React.CSSProperties;
}
/** Three-part divider — [left cap][nubbin image][right cap] — the caps stretch to fill their half and the nubbin sits fixed-size, flush against them. The 8 corner variants (borrowed from Popup) are the exception: a corner nubbin is the end of the line rather than a bump in the middle of it, so only one cap is drawn, on whichever side it trails off toward. */
export const NubbinDivider: React.FC<NubbinDividerProps>;

// ---------------------------------------------------------------------------
// Dropdown
// ---------------------------------------------------------------------------
export interface DropdownOption {
  /** The value passed to `onChange` when chosen. Not needed for `divider` and `sectionLabel` entries. */
  value?: string | number;
  /** Text shown for the option, or for a `sectionLabel` heading. */
  label?: string;
  /** Renders a horizontal rule instead of an option. Never selectable. */
  divider?: boolean;
  /** Renders `label` as a non-selectable section heading instead of an option. */
  sectionLabel?: boolean;
  /** Shows the option dimmed; clicking it does not choose it or close the menu. */
  disabled?: boolean;
}
export interface DropdownProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  options?: DropdownOption[];
  value?: string | number;
  onChange?: (value: string | number) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  maxHeight?: number;
  className?: string;
}
/** Forwards its `ref` to the root `<div>`. */
export const Dropdown: React.ForwardRefExoticComponent<
  DropdownProps & React.RefAttributes<HTMLDivElement>
>;

// ---------------------------------------------------------------------------
// Headers
// ---------------------------------------------------------------------------
export interface HeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  content?: string;
  children?: React.ReactNode;
  /** 'header' (Mochi Light 36/32, default) or 'display' (Mochi Light 72/64, uppercase; at most once per screen). */
  size?: 'header' | 'display';
  customClasses?: string;
}
export const Header: React.FC<HeaderProps>;

export interface LabelProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'content'> {
  /** Label text in title case (it is uppercased with CSS). */
  content?: string;
  /** Label text, used when `content` is empty. */
  children?: React.ReactNode;
  /** Element to render. @default 'div' */
  as?: React.ElementType;
  /** `aria-level` when `as` is not an h1-h6 element. @default 3 */
  level?: number;
}
/** The label rung of the type ladder: Mochi Bold 12/16, uppercase, on the 32px edge. Names a section inside a panel; renders with `role="heading"`. */
export const Label: React.FC<LabelProps>;

export interface SubheaderProps extends React.HTMLAttributes<HTMLDivElement> {
  content?: string;
}
export const Subheader: React.FC<SubheaderProps>;

// ---------------------------------------------------------------------------
// Input
// ---------------------------------------------------------------------------
export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;
/** Forwards its `ref` to the `<input>`. */
export const Input: React.ForwardRefExoticComponent<
  InputProps & React.RefAttributes<HTMLInputElement>
>;

export interface RichTextProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'onFocus' | 'onBlur'> {
  value?: string;
  onChange?: React.FormEventHandler<HTMLDivElement>;
  onFocus?: React.FocusEventHandler<HTMLDivElement>;
  onBlur?: React.FocusEventHandler<HTMLDivElement>;
  disabled?: boolean;
  placeholder?: string;
  defaultFocus?: boolean;
  width?: string;
  minHeight?: number;
  className?: string;
  allowFormatting?: boolean;
}
export const RichText: React.FC<RichTextProps>;

export interface TextAreaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'value'> {
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  onFocus?: React.FocusEventHandler<HTMLTextAreaElement>;
  onBlur?: React.FocusEventHandler<HTMLTextAreaElement>;
  disabled?: boolean;
  placeholder?: string;
  defaultFocus?: boolean;
  minHeight?: number;
  rows?: number;
  className?: string;
}
export const TextArea: React.FC<TextAreaProps>;

// ---------------------------------------------------------------------------
// Item
// ---------------------------------------------------------------------------
export interface ItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  children?: React.ReactNode;
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode | string;
  rightContent?: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  iconLabel?: string;
  onIconClick?: React.MouseEventHandler<HTMLDivElement>;
  selected?: boolean;
  disabled?: boolean;
  hoverable?: boolean;
  variant?: 'default' | 'compact' | 'detailed' | 'plain';
  className?: string;
}
export const Item: React.FC<ItemProps>;

// ---------------------------------------------------------------------------
// Lists
// ---------------------------------------------------------------------------
export interface ListProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  onScrollStart?: () => void;
  onScrollStop?: () => void;
}
export const List: React.FC<ListProps>;

export interface ListItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  children?: React.ReactNode;
  tapHighlight?: boolean;
  onSelect?: (highlighted: boolean) => void;
}
export const ListItem: React.FC<ListItemProps>;

export interface ListHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  content?: string;
  children?: React.ReactNode;
}
export const ListHeader: React.FC<ListHeaderProps>;

export interface GridListProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  columns?: number;
  gap?: number;
}
export const GridList: React.FC<GridListProps>;

export interface GridListImageItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  src?: string;
  caption?: string;
  onSelect?: (selected: boolean) => void;
  selected?: boolean;
}
export const GridListImageItem: React.FC<GridListImageItemProps>;

// ---------------------------------------------------------------------------
// MediaPlayer
// ---------------------------------------------------------------------------
export interface VideoProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onPlay' | 'onPause' | 'onEnded' | 'onTimeUpdate'> {
  src?: string;
  poster?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  className?: string;
  onPlay?: () => void;
  onPause?: () => void;
  onEnded?: () => void;
  onTimeUpdate?: (currentTime: number) => void;
}
export const Video: React.FC<VideoProps>;

// ---------------------------------------------------------------------------
// Menu
// ---------------------------------------------------------------------------
export interface MochiSlidingMenuProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  /** Which edge the menu slides in from. @default 'left' */
  position?: 'top' | 'bottom' | 'left' | 'right';
  /** Controlled open state. Omit to use internal state. */
  isOpen?: boolean;
  /** Called when the menu requests an open/close transition. */
  onOpenChange?: (open: boolean) => void;
  className?: string;
  style?: React.CSSProperties;
  /** Slide animation duration in ms. @default follows `--mochi-duration-stack` (260ms) */
  duration?: number;
  /** Close on Escape key. @default true */
  closeOnEscape?: boolean;
  /** Close when backdrop is clicked. @default true */
  closeOnBackdropClick?: boolean;
  /** Override the backdrop CSS color. Defaults to a theme-aware value. */
  backdropColor?: string;
  /** Show the backdrop overlay. With it the menu is a modal dialog (focus moves in and is trapped); without, a navigation landmark. @default true */
  showBackdrop?: boolean;
  /** Nameplate at the top, on the 32px edge (a Header: truncates, uppercases). Also names the menu for assistive tech. */
  title?: React.ReactNode;
  /** A line under the title in the Subheader voice. */
  subtitle?: string;
  /** Add a 44px close button to the header. The backdrop and Escape already close the menu. @default false */
  showCloseButton?: boolean;
}
/** MochiSlidingMenu.ContentShifter props */
export interface MochiSlidingMenuContentShifterProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  isMenuOpen?: boolean;
  /** Width of the left/right menu (CSS value). @default 'min(320px, 85vw)' */
  menuWidth?: string;
  /** Height of the top/bottom menu (CSS value). @default 'auto' */
  menuHeight?: string;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}
export const MochiSlidingMenu: React.FC<MochiSlidingMenuProps> & {
  ContentShifter: React.FC<MochiSlidingMenuContentShifterProps>;
};
export const SlidingMenu: React.FC<MochiSlidingMenuProps> & {
  ContentShifter: React.FC<MochiSlidingMenuContentShifterProps>;
};
export const MochiSlidingMenuContentShifter: React.FC<MochiSlidingMenuContentShifterProps>;
export const SlidingMenuContentShifter: React.FC<MochiSlidingMenuContentShifterProps>;

export interface MochiSlidingMenuItemProps
  extends Omit<React.HTMLAttributes<HTMLButtonElement | HTMLAnchorElement>, 'onClick'> {
  children?: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  href?: string;
  /** Marks the row (aria-current="page"); the menu's accent bar slides to it. */
  isActive?: boolean;
  /** Shown as a Badge at the right edge of the row. */
  badge?: string | number;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  variant?: 'default' | 'danger' | 'success';
}
export const MochiSlidingMenuItem: React.FC<MochiSlidingMenuItemProps>;
export const SlidingMenuItem: React.FC<MochiSlidingMenuItemProps>;

export interface MochiSlidingMenuItemGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  /** Section heading in the Label voice (Mochi Bold 12, uppercase). */
  label?: string;
  /** Draw a hairline below the group. Groups are otherwise separated by 32px of space. @default false */
  divider?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export const MochiSlidingMenuItemGroup: React.FC<MochiSlidingMenuItemGroupProps>;
export const SlidingMenuItemGroup: React.FC<MochiSlidingMenuItemGroupProps>;

// ---------------------------------------------------------------------------
// NumberInput
// ---------------------------------------------------------------------------
export interface NumberInputProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  unit?: string;
  disabled?: boolean;
  showControls?: boolean;
  className?: string;
}
export const NumberInput: React.FC<NumberInputProps>;

// ---------------------------------------------------------------------------
// Pagination
// ---------------------------------------------------------------------------
export interface PaginationProps extends React.HTMLAttributes<HTMLDivElement> {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  maxVisible?: number;
  className?: string;
}
export const Pagination: React.FC<PaginationProps>;

// ---------------------------------------------------------------------------
// Panels
// ---------------------------------------------------------------------------
export interface RepanelProps {
  children?: React.ReactNode;
  /** Width as a percentage number (e.g. 25, 33, 50) or any valid CSS width string (e.g. '30%', '320px'). */
  width?: number | string;
  /** Visual style variant or inline CSS styles. */
  style?: 'default' | 'shadow' | React.CSSProperties;
  /** Draws a nubbin grabber accent at the bottom-left edge. `RepanelStack` sets this on every child but the first. */
  handle?: boolean;
  /** The clue shown while this panel is `RepanelStack`'s `upcoming` peek: one short word or number, about 8 characters. */
  hint?: React.ReactNode;
  /** For panels in a sequence: the peek shows `index` as Mochi Light numerals (zero-padded to 2) above `label`, instead of `hint`. */
  sequence?: { index: number; label?: string };
  /** The panel's name for the peek's accessible name ("Open <peekLabel>, <hint>"). Falls back to the Header's `content`. */
  peekLabel?: string;
  /** Set by `RepanelStack` while this panel is the left sliver: only its Header is rendered, like a peek. */
  door?: boolean;
  className?: string;
  [key: string]: any;
}
/** A full-height, rounded-left panel — the stackable card surface used standalone or inside `RepanelStack`. */
export const Repanel: React.FC<RepanelProps>;

export interface FloatingPanelProps {
  children?: React.ReactNode;
  /** Visual style variant or inline CSS styles. */
  style?: 'default' | 'shadow' | React.CSSProperties;
  /** 'drop' takes the waterdrop accent (`--mochi-drop-radius`, `16px 4px 16px 16px`); 'round' the corner `--mochi-floating-radius` (else `--mochi-corner`, 16px). Default: 'round'. */
  shape?: 'round' | 'drop';
  /** Square corners, no edge and no shadow, for a panel that is the whole surface rather than sitting on something; wins over `shape`. Default: false. */
  fullBleed?: boolean;
  className?: string;
  [key: string]: any;
}
export const FloatingPanel: React.FC<FloatingPanelProps>;
export const MochiFloatingPanel: React.FC<FloatingPanelProps>;

/**
 * RepanelStack — webOS/Mochi stacked panel workspace.
 *
 * A multi-column master-detail layout: the active panel is the front
 * (rightmost) column and takes the remaining width, while earlier panels
 * stay revealed to its left as real, fully interactive columns (not dimmed
 * peeking slivers) — every visible panel is simultaneously active and
 * navigable. Every panel but the first (the base of the stack, with nothing
 * behind it to reveal) has its own nubbin grabber at its bottom-left edge,
 * with different behavior depending on which panel it's on:
 *   - A parent panel's grabber adjusts reveal — grows/shrinks how many
 *     parents are shown, all the way back to panel 0. Never changes which
 *     panel is active.
 *   - The active panel's own grabber does the same reveal-adjust when
 *     dragged left (so a stack collapsed all the way down to just the
 *     active panel can always be reopened — every parent's own grabber
 *     goes non-interactive once its panel collapses to 0 width) or when
 *     dragged right while there's still more of the stack left to reveal.
 *     Only once nothing is left to reveal does dragging it right become a
 *     swipe-to-close gesture instead: it continuously shrinks while the
 *     panel behind grows to fill the space; release past ~45% dragged,
 *     with a fast flick, or double-click it, and the close commits —
 *     otherwise it springs back open. A closed panel doesn't return on its
 *     own; only an explicit forward action (`next`/`setActiveIndex`)
 *     reopens it.
 * There is no separate header gesture zone — the nubbin is the only
 * interactive surface a panel adds on top of its own content.
 */

/** Reason an active-index change was committed. */
export type ActiveIndexChangeReason = 'grabber' | 'method' | 'peek';

/** Reason a reveal change was committed. */
export type RevealChangeReason = 'grabber' | 'method';

/** How narrow mode collapses the stack. */
export type NarrowBehavior = 'single' | 'stack' | 'overlay';

/** Detail payload for `onActiveIndexChange`. */
export interface ActiveIndexChangeDetail {
  previousIndex: number;
  reason: ActiveIndexChangeReason;
  panelCount: number;
  isNarrow: boolean;
}

/** Detail payload for `onRevealChange`. */
export interface RevealChangeDetail {
  previousReveal: number;
  reason: RevealChangeReason;
  snapPoints: number[];
  isNarrow: boolean;
}

/** Imperative handle exposed via `ref`. */
export interface StackedPanelsMethods {
  /** Bring the panel at `index` to the front of the stack. */
  setActiveIndex: (index: number) => void;
  /** Advance the front panel by one. */
  next: () => void;
  /** Move the front panel back by one. */
  prev: () => void;
  /** Set the reveal depth. Within the configured `snapPoints` range the value snaps to the nearest point; beyond it (revealing more of the stack than the defaults cover) it snaps to the nearest whole parent instead. */
  setReveal: (value: number) => void;
  /** Reveal the deepest allowed stack depth (max snap point). */
  expand: () => void;
  /** Collapse to the shallowest stack depth (min snap point). */
  collapse: () => void;
  /** Read the current state snapshot. */
  getState: () => {
    activeIndex: number;
    reveal: number;
    panelCount: number;
    isNarrow: boolean;
  };
}

export interface StackedPanelsProps {
  children?: React.ReactNode;

  /** Controlled front/top panel index. */
  activeIndex?: number;
  /** Initial front panel index when uncontrolled. Defaults to the last panel. */
  defaultActiveIndex?: number;
  /** Called when the front panel changes. */
  onActiveIndexChange?: (index: number, detail: ActiveIndexChangeDetail) => void;

  /** Controlled reveal depth (snapped to `snapPoints`, or to the nearest whole parent if it exceeds that range). */
  reveal?: number;
  /** Initial reveal depth when uncontrolled. */
  defaultReveal?: number;
  /** Called when the reveal depth snaps to a new value. */
  onRevealChange?: (reveal: number, detail: RevealChangeDetail) => void;

  /** Allowed reveal depths for discrete controls (Expand/Collapse, keyboard stepping). A grabber drag isn't limited to this list — it can reveal every parent back to panel 0. @default [1, 2, 3] */
  snapPoints?: number[];
  /** Default number of panels shown at once on mount. Not a hard cap — a grabber drag can reveal more of the stack. @default 3 */
  maxVisiblePanels?: number;
  /**
   * How far each parent column runs beneath the next one, as a fraction (0..1)
   * of Mochi's 45px overlap. Parent Repanels get that much right padding so
   * their content stays clear of it. @default 1
   */
  overlap?: number;
  /** Visible width (px) of each revealed, non-active parent column — the webOS HIG pane width. @default 320 */
  peek?: number;

  /** Show each panel's (but the first's) nubbin grabber — reveal-adjust on parents, reveal-adjust or swipe-to-close on the active panel. @default true */
  grabber?: boolean;
  /** Wrap around at the ends when changing the front panel. */
  wrap?: boolean;
  /** Animate layout transitions. @default true */
  animate?: boolean;

  /** Collapse to a narrow layout below `narrowFitWidth`. @default true */
  narrowFit?: boolean;
  /**
   * The predicted next panel (one keyed Repanel, or null): it waits as a sliver at the right edge.
   * Tap, drag left or `next()` calls `onUpcomingOpen`; append the panel (same `key`) to your children.
   */
  upcoming?: React.ReactElement | null;
  /** Called when the `upcoming` sliver is opened. Append that panel to your children (with a controlled `activeIndex`, set it too). */
  onUpcomingOpen?: (detail: { upcoming: React.ReactElement; reason: string; previousIndex: number; panelCount: number; isNarrow: boolean }) => void;
  /** Keep the panel you came from as a left sliver when the stack is collapsed to the front panel. @default true */
  keepPast?: boolean;
  /** Root width (px) at/below which narrow mode activates. @default 768 */
  narrowFitWidth?: number;
  /** Narrow-mode layout. @default 'single' */
  narrowBehavior?: NarrowBehavior;

  className?: string;
  style?: React.CSSProperties;
}

export const RepanelStack: React.ForwardRefExoticComponent<
  StackedPanelsProps & React.RefAttributes<StackedPanelsMethods>
>;
export const MochiStackedPanels: React.ForwardRefExoticComponent<
  StackedPanelsProps & React.RefAttributes<StackedPanelsMethods>
>;
export const StackedMochiPanels: React.ForwardRefExoticComponent<
  StackedPanelsProps & React.RefAttributes<StackedPanelsMethods>
>;

// ---------------------------------------------------------------------------
// Popup
// ---------------------------------------------------------------------------
export interface PopupAction {
  label: string;
  onClick: () => void;
  type?: 'normal' | 'warning';
}
export interface PopupPanelProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  isOpen: boolean;
  title?: string;
  children?: React.ReactNode;
  actions?: PopupAction[];
  onClose?: () => void;
  anchorEl?: React.RefObject<HTMLElement | null>;
  anchorRect?: DOMRect | { top: number; left: number; bottom: number; width: number; height: number } | null;
}
export const PopupPanel: React.FC<PopupPanelProps>;

// ---------------------------------------------------------------------------
// ProgressBar
// ---------------------------------------------------------------------------
export interface ProgressBarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'> {
  value?: number;
  color?: 'blue' | 'yellow' | 'red' | string;
  width?: string;
  height?: string;
}
export const ProgressBar: React.FC<ProgressBarProps>;

// ---------------------------------------------------------------------------
// Slider
// ---------------------------------------------------------------------------
export interface SliderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'color'> {
  value?: number;
  color?: string;
  width?: string;
  min?: number;
  max?: number;
  step?: number;
  /** Use a readout beside the slider and omit the floating value. */
  compact?: boolean;
  onChange?: (value: number) => void;
}
export const Slider: React.FC<SliderProps>;

// ---------------------------------------------------------------------------
// Spinner
// ---------------------------------------------------------------------------
/** The Spinner is drawn in code as an `<svg>`; other props go to it. */
export interface SpinnerProps extends Omit<React.SVGAttributes<SVGSVGElement>, 'size'> {
  active?: boolean;
  styleType?: 'light' | 'dark';
  size?: 'normal' | 'large';
  /** Accessible label. @default 'Loading…' */
  alt?: string;
}
export const Spinner: React.FC<SpinnerProps>;

// ---------------------------------------------------------------------------
// Table
// ---------------------------------------------------------------------------
export interface TableColumn<T = Record<string, any>> {
  key: string;
  label: string;
  width?: string | number;
  render?: (value: any, row: T) => React.ReactNode;
}
export interface TableProps<T = Record<string, any>>
  extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Column definitions. Either all objects (use with `data`), or all plain
   * strings used as headers (use with `rows`, arrays in column order). The
   * shape is chosen by the first entry, so do not mix the two.
   */
  columns?: Array<TableColumn<T> | string>;
  /** Row arrays in column order, for string `columns`. Takes precedence over `data`. */
  rows?: any[][];
  onRowClick?: (row: T) => void;
  data?: T[];
  sortable?: boolean;
  hoverable?: boolean;
  striped?: boolean;
  className?: string;
}
export const Table: React.FC<TableProps>;

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// ThemeWrapper
// ---------------------------------------------------------------------------
export type ThemeMode = 'dark' | 'light' | 'system';
export type ResolvedTheme = 'dark' | 'light';

export interface ThemeColors {
  primary: string;
  primaryHover?: string;
  primaryActive?: string;
  secondary: string;
  secondaryHover?: string;
  secondaryActive?: string;
  background: string;
  surface: string;
  surfaceElevated?: string;
  text: string;
  textSecondary: string;
  textMuted?: string;
  border: string;
  borderLight?: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  selected?: string;
  selectedSoft?: string;
  toggleTrack?: string;
  toggleKnob?: string;
  mark?: string;
  panelBg?: string;
  panelBorder?: string;
  fieldBg?: string;
  fieldBorder?: string;
  fieldText?: string;
  popupBorder?: string;
  /** Mochi's interactive accent, #69cdff in both themes (`--mochi-accent`). */
  accent?: string;
  /** Slider's unfilled track (`--mochi-slider-track`). */
  sliderTrack?: string;
}

export interface ThemeContextValue {
  theme: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  isDark: boolean;
  isLight: boolean;
  colors: ThemeColors;
}

export interface ThemeWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  /** Controlled theme. */
  theme?: ThemeMode;
  /**
   * Initial theme when uncontrolled. Omit it on a nested wrapper to follow
   * the parent wrapper's theme; a root wrapper without it starts 'dark'.
   */
  defaultTheme?: ThemeMode;
  onThemeChange?: (theme: ThemeMode, resolvedTheme: ResolvedTheme) => void;
  storageKey?: string | null;
  /**
   * Mirror the theme onto `<html data-mochi-theme>` (so portaled components
   * pick it up) and fill the viewport. Default: true for the root wrapper,
   * false for nested ones.
   */
  syncHtml?: boolean;
  /**
   * Body typeface: 'Prelude' (default — the local webOS Prelude when installed,
   * else the bundled Lato) or 'Lato' (bundled Lato only). Default: 'Prelude'.
   */
  fontFamily?: string;
  /**
   * Motion mode, written as `data-motion` (on `<html>` too with `syncHtml`).
   * 'full' is as designed; 'reduced' is an opacity fade of at most
   * `--mochi-duration-reduced` (150ms) with no travel, scale or stagger;
   * 'off' is instant. 'system' writes nothing, so a host's own
   * `<html data-motion>` or `prefers-reduced-motion` decides. Drags always
   * track exactly. @default 'system'
   */
  motion?: 'system' | 'full' | 'reduced' | 'off';
  /**
   * 'more' takes ink to pure black/white, edges to full ink and surfaces solid
   * (`data-mochi-contrast`); 'standard' opts out of `prefers-contrast`.
   * 'system' follows the OS. @default 'system'
   */
  contrast?: 'system' | 'standard' | 'more';
  /**
   * 'reduced' makes the Dialog scrim and `--mochi-surface-material` solid and
   * drops the scrim's blur (`data-mochi-transparency`); 'standard' opts out of
   * `prefers-reduced-transparency`. 'system' follows the OS. @default 'system'
   */
  transparency?: 'system' | 'standard' | 'reduced';
  /**
   * 'vignette' shades the edges of the area the wrapper covers with an inset
   * `--mochi-vignette` shadow (class `mochi-ground--vignette`); 'plain' draws
   * nothing. @default 'plain'
   */
  ground?: 'plain' | 'vignette';
  /**
   * CSS custom property overrides applied inline on the wrapper and synced to
   * `:root` when `syncHtml` is enabled. The main public tokens added in 0.6.0:
   *
   * - Pane: `--mochi-pane-edge`, `--mochi-pane-edge-width` (1px; 2px for the
   *   0.5 look), `--mochi-stack-shadow`, `--mochi-stack-shadow-front` (both
   *   `none`), `--mochi-panel-text-muted`
   * - Shape: `--mochi-drop-radius` (the waterdrop accent, `16px 4px 16px 16px`:
   *   Avatar, Dialog, FloatingPanel `shape="drop"`), `--mochi-dialog-radius`
   *   (defaults to the drop), `--mochi-floating-radius` (no default, like
   *   `--mochi-accent`: PopupPanel, the Dropdown menu and FloatingPanel each
   *   keep their own ladder corner until a host sets it, e.g. to
   *   `var(--mochi-drop-radius)`, to retune them all), `--mochi-corner-xs`
   *   (4px) and the rest of the `--mochi-corner-*` ladder
   * - Avatar: `--mochi-avatar-bg` (the panel hover grey), `--mochi-avatar-ring`
   *   (none)
   * - Colour: `--mochi-focus-ring` (the one focus ring), `--mochi-overlay`,
   *   `--mochi-surface-material`
   * - Motion: `--mochi-ease-forward`, `--mochi-duration-stack` (260ms),
   *   `--mochi-ease-arrive`, `--mochi-duration-arrive` (220ms),
   *   `--mochi-duration-reduced` (150ms)
   * - Screens: `--mochi-peek-width` (80px), `--mochi-peek-width-narrow`
   *   (20px), `--mochi-screen-narrow` (768px) and `--mochi-screen-wide`
   *   (1280px; informational, media queries can't read them)
   * - Font: `--mochi-font-body` (the wrapper's resolved `fontFamily`; portaled
   *   surfaces read it)
   * - Spinner: `--mochi-spinner-circle`, `-square`, `-triangle` and their
   *   `-outline` values are fixed constants from the webOS guide, not for
   *   retheming
   */
  tokens?: Record<string, string | number>;
  className?: string;
}

export const ThemeWrapper: React.FC<ThemeWrapperProps>;

export const ThemeContext: React.Context<ThemeContextValue>;
export function useTheme(): ThemeContextValue;
export const DARK_THEME_COLORS: ThemeColors;
export const LIGHT_THEME_COLORS: ThemeColors;

// ---------------------------------------------------------------------------
// Toggle
// ---------------------------------------------------------------------------
export interface ToggleChangeEvent {
  value: boolean;
  checked: boolean;
  target?: {
    value: boolean;
    checked: boolean;
  };
}
export interface ToggleProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: boolean;
  checked?: boolean;
  onChange?: (event: ToggleChangeEvent) => void;
  disabled?: boolean;
  canAnimate?: boolean;
  colorActive?: string;
  colorInactive?: string;
  onContent?: string;
  offContent?: string;
}
/** Forwards its `ref` to the root `<div>` (the track). */
export const Toggle: React.ForwardRefExoticComponent<
  ToggleProps & React.RefAttributes<HTMLDivElement>
>;

// ---------------------------------------------------------------------------
// Wizard
// ---------------------------------------------------------------------------
export interface WizardStep {
  label: string;
  title?: string;
  description?: string;
  content: React.ReactNode;
  skippable?: boolean;
  onNext?: () => boolean | void | Promise<boolean | void>;
}
export interface WizardNavigationDetail {
  /** What moved the wizard: Next, Finish (on the last step), Back, Skip, or tapping a step in the header. */
  reason: 'next' | 'finish' | 'back' | 'skip' | 'jump';
  from: number;
  to: number;
}
export interface WizardProps extends React.HTMLAttributes<HTMLDivElement> {
  steps?: WizardStep[];
  /** Controlled active step index (0-based). Omit for uncontrolled navigation. */
  step?: number;
  onComplete?: () => void;
  onCancel?: () => void;
  /** Fires whenever the shown step changes. */
  onStepChange?: (step: number, detail: WizardNavigationDetail) => void;
  /**
   * Manage completion yourself: when set, exactly these step indices show as
   * completed. When omitted, the wizard tracks completion like a stack —
   * Next completes the step being left; going back un-completes the step
   * returned to and everything after it.
   */
  completedSteps?: number[];
  /** The completion list the default tracking would produce for this navigation. Fires whether or not `completedSteps` is set. */
  onCompletedStepsChange?: (completedSteps: number[], detail: WizardNavigationDetail) => void;
  showStepNumbers?: boolean;
  finishLabel?: string;
  finishVariant?: 'normal' | 'warning' | 'affirmative' | 'blue';
  allowSkip?: boolean;
  className?: string;
}
export const Wizard: React.FC<WizardProps>;

// ---------------------------------------------------------------------------
// Screens and shape helpers
// ---------------------------------------------------------------------------
/** Widest "narrow" screen, in px (768). Mirrors `--mochi-screen-narrow`. */
export const SCREEN_NARROW: number;
/** Narrowest "wide" screen, in px (1280). Mirrors `--mochi-screen-wide`. */
export const SCREEN_WIDE: number;

/**
 * Classes an element by its own width (not the window's): 'narrow' up to
 * `narrow`, 'wide' from `wide`, 'medium' between. Reads 'medium' until measured.
 */
export function useWidthClass(
  ref: React.RefObject<HTMLElement | null>,
  options?: { narrow?: number; wide?: number }
): 'narrow' | 'medium' | 'wide';

/**
 * The waterdrop corner scaled to the surface's short side in px, as a CSS
 * `border-radius` string (e.g. `'16px 4px 16px 16px'` from about 56px up).
 */
export function waterdropRadius(size: number): string;

export interface TileButtonProps extends LocalButtonProps {
  size?: number;
  caption?: React.ReactNode;
}
export const TileButton: React.ForwardRefExoticComponent<TileButtonProps & React.RefAttributes<HTMLButtonElement>>;
export interface WizardTextProps extends React.HTMLAttributes<HTMLElement> {
  part?: 'title' | 'description';
}
export const WizardText: React.FC<WizardTextProps>;
export interface DialogSurfaceProps extends Omit<React.HTMLAttributes<HTMLDivElement | HTMLFormElement>, 'title'> {
  as?: 'div' | 'form';
  title?: React.ReactNode;
  titleProps?: React.HTMLAttributes<HTMLHeadingElement> & { [key: `data-${string}`]: unknown };
  icon?: React.ReactNode;
  contentProps?: React.HTMLAttributes<HTMLDivElement> & { [key: `data-${string}`]: unknown };
  actions?: React.ReactNode;
  closeButton?: React.ReactNode;
  size?: 'small' | 'default' | 'large';
  tone?: 'normal' | 'error' | 'warning';
}
export const DialogSurface: React.ForwardRefExoticComponent<DialogSurfaceProps & React.RefAttributes<HTMLDivElement | HTMLFormElement>>;
