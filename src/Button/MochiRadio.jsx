import styled from "styled-components";

const SIZE = 30;
const BORDER = 2;

const MochiRadioLabel = styled.label.attrs({ className: "mochi-radio-label" })`
  display: flex;
  position: relative;
  align-items: center;
  cursor: ${({ disabled }) => (disabled ? "default" : "pointer")};
  font-size: 1.08rem;
  font-style: italic;
  color: var(--mochi-text, #1a1a1a);
  padding: 6px 10px;
  opacity: ${({ disabled }) => (disabled ? "var(--mochi-disabled-opacity, 0.4)" : 1)};
  user-select: none;
  // Disabled dims, enabled restores: the opacity eases.
  transition: opacity var(--mochi-duration-control, 200ms) var(--mochi-ease-forward, ease);
`;

// The checked fill is a fixed amber "selected" accent (--mochi-selected),
// not --mochi-primary (blue) — that was the bug: the old fallback values
// here (#ffb80d / #ffdb86) were clearly written for an amber accent, but
// --mochi-primary itself resolves to blue, so the live color silently
// didn't match what the fallback implied. Figma confirms the checked
// state is meant to be amber with a muted-gray border, in both themes.
const MochiRadioOuter = styled.span.attrs({ className: "mochi-radio-box" })`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${SIZE}px;
  height: ${SIZE}px;
  border-radius: 50%;
  // Unchecked fill is a light-grey accent (--mochi-mark), framed by a dark
  // border matching Toggle's own track color (--mochi-toggle-track) below
  // — the same light-grey-inside/dark-border pairing Checkbox uses, so
  // both controls read the same "off state" look and stay visually
  // distinct from each other.
  // The checked fill is the child MochiRadioFill, which grows over this
  // resting fill; a disabled radio paints its checked colour here instead.
  background: ${({ $checked, disabled }) =>
    disabled
      ? $checked
        ? "var(--mochi-accent-soft, var(--mochi-accent, var(--mochi-selected-soft, rgba(255, 184, 13, 0.35))))"
        : "var(--mochi-selected-soft, rgba(255, 184, 13, 0.35))"
      : "var(--mochi-mark, #fff)"};
  margin-right: 8px;
  box-sizing: border-box;
  transition:
    background var(--mochi-duration-control, 200ms) var(--mochi-ease-forward, ease),
    border-color var(--mochi-duration-control, 200ms) var(--mochi-ease-forward, ease),
    transform var(--mochi-duration-control, 200ms) var(--mochi-ease-arrive, ease);
  position: relative;

  // A held press leans in.
  &:active {
    transform: ${({ disabled }) => (disabled ? "none" : "scale(0.92)")};
  }

  // Invisible 54px tap target (webOS TouchPad standard, per the HIG's
  // "Laying Out Content and Controls") centered on the 30px circle; a tap
  // on it bubbles to the label like a tap on the circle itself.
  &::before {
    content: "";
    position: absolute;
    top: calc(50% - 27px);
    left: calc(50% - 27px);
    width: 54px;
    height: 54px;
  }

  border: ${BORDER}px solid
    ${({ $checked, disabled }) =>
      disabled
        ? "var(--mochi-border, rgba(0, 0, 0, 0.12))"
        : $checked
        ? "var(--mochi-text-muted, #555555)"
        : "var(--mochi-toggle-track, #646464)"};
`;

// The amber fill grows in from the centre when checked and shrinks away when
// another radio in the group takes over. It sits inside the border, over the
// resting fill, so the checked circle looks exactly as it did.
const MochiRadioFill = styled.span.attrs({ className: "mochi-radio-fill" })`
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--mochi-accent, var(--mochi-selected, #ffb80d));
  opacity: ${({ $checked, $hidden }) => ($checked && !$hidden ? 1 : 0)};
  transform: scale(${({ $checked }) => ($checked ? 1 : 0.6)});
  transition:
    opacity var(--mochi-duration-control, 200ms) var(--mochi-ease-arrive, ease),
    transform var(--mochi-duration-control, 200ms) var(--mochi-ease-arrive, ease);
  pointer-events: none;
`;

const MochiRadioInput = styled.input.attrs({ type: "radio" })`
  /* Keep native grouping, arrow navigation and form semantics. The
     adjacent Remochi mark carries the visual focus indicator. */
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  clip-path: inset(50%);

  &:focus-visible + ${MochiRadioOuter} {
    outline: 2px solid var(--mochi-focus-ring, currentColor);
    outline-offset: 3px;
  }
`;

const CheckmarkSVG = styled.svg.attrs({ className: "mochi-radio-check" })`
  position: relative;
  display: block;
  width: 20px;
  height: 20px;
  opacity: ${({ $checked }) => ($checked ? 1 : 0)};
  transition: opacity var(--mochi-duration-control, 200ms) var(--mochi-ease-arrive, ease);
  // --mochi-toggle-knob (not --mochi-mark): the checkmark sits on the
  // amber checked fill, and the light grey --mochi-mark uses for the
  // unchecked fill doesn't read well against that amber — the same dark
  // grey Toggle's knob uses works much better there. White in light mode.
  color: var(--mochi-toggle-knob, #fff);
`;

const MochiRadio = ({
  name,
  value,
  checked,
  onChange,
  disabled,
  children,
  ...rest
}) => (
  <MochiRadioLabel disabled={disabled} {...rest}>
    <MochiRadioInput
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      disabled={disabled}
    />
    <MochiRadioOuter $checked={checked} disabled={disabled}>
      <MochiRadioFill $checked={checked} $hidden={disabled} />
      <CheckmarkSVG $checked={checked} viewBox="0 0 18 14" aria-hidden={!checked}>
        <polyline
          points="4,8 8,12 14,4"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </CheckmarkSVG>
    </MochiRadioOuter>
    {children}
  </MochiRadioLabel>
);

export default MochiRadio;
