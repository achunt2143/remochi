import React from 'react';
import styled, { css } from "styled-components";

// Theme-aware: normal reads theme tokens (see MochiThemeWrapper.scss's
// :root[data-mochi-theme] blocks) so this button follows the selected theme
// instead of a fixed color; the var() fallbacks preserve this component's
// original look if it's ever rendered outside a ThemeWrapper. "normal" uses
// its own dedicated --mochi-button-text rather than the shared
// --mochi-text-muted — this button was previously hardcoded to #333
// regardless of theme, and --mochi-text-muted's light-mode value differs
// from that, which would have shifted the light appearance as a side
// effect of fixing dark mode.
//
// affirmative/blue are Mochi's ButtonColors.less variants (webOS HIG:
// green for the positive choice, blue for sparing emphasis), mapped to
// the same tokens ViewSelectButton's variants use; the fallbacks are
// Mochi's own #00dd11/#35A8EE. The press bar is Mochi's #69cdff accent
// (--mochi-accent) unless the variant has its own color.
const colors = {
  normal:      "var(--mochi-button-text, #333)",
  warning:     "var(--mochi-panel-error, var(--mochi-error, #c62828))",
  affirmative: "var(--mochi-panel-success, var(--mochi-success, #2e7d32))",
  blue:        "var(--mochi-primary, #357099)",
  dropdown:    "var(--mochi-primary, #357099)",
  bar:         "var(--mochi-accent, #69cdff)",
};

const COLORED_VARIANTS = ["warning", "affirmative", "blue", "dropdown"];

// Label/bracket color: the variant's own color, else the normal text color.
const textColor = (variant) =>
  COLORED_VARIANTS.includes(variant) ? colors[variant] : colors.normal;

// Press-bar color: the variant's own color, else the accent.
const barColor = (variant) =>
  COLORED_VARIANTS.includes(variant) ? colors[variant] : colors.bar;

// ── styled components ────────────────────────────────────────────────────────

// Press feedback follows Mochi's ButtonDecorator.less/Button.less: the
// brackets spread and the underline bar appears only while the button is
// held down (:active:hover, so sliding off a held button lets go of it
// visually too) or carries an `active` class, never on plain hover.
//
// Disabled follows Mochi too: the same colors and typeface, dimmed to
// --mochi-disabled-opacity (Button.less: `.mochi-button.disabled`).
const ButtonWrapper = styled.button`
  background: ${({ $appearance }) =>
    $appearance === "drop"
      ? "var(--mochi-button-bg, var(--mochi-panel-bg, #f5f5f5))"
      : "none"};
  border: ${({ $appearance }) =>
    $appearance === "drop"
      ? "1px solid var(--mochi-panel-border, var(--mochi-border, rgba(0, 0, 0, 0.15)))"
      : "none"};
  border-radius: ${({ $appearance }) =>
    $appearance === "drop"
      ? "var(--mochi-button-radius, var(--mochi-corner, 16px))"
      : "0"};
  font-family: "Mochi Bold Oblique", sans-serif;
  font-size: 1.1rem;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: ${({ disabled }) => (disabled ? "default" : "pointer")};
  opacity: ${({ disabled }) => (disabled ? "var(--mochi-disabled-opacity, 0.4)" : 1)};
  padding: ${({ $appearance }) => ($appearance === "drop" ? "8px 20px" : "0")};
  color: ${({ $variant, $appearance }) =>
    $appearance === "drop"
      ? `var(--mochi-button-ink, ${textColor($variant)})`
      : textColor($variant)};
  // The press leans in and settles back (releasing eases over the arrive
  // duration, never a snap); disabled eases its opacity; the focus ring
  // eases in (outline-colour and -offset from nothing).
  outline: 2px solid transparent;
  outline-offset: 0;
  transition:
    transform var(--mochi-duration-arrive, 220ms) var(--mochi-ease-forward, ease),
    background var(--mochi-duration-control, 200ms) var(--mochi-ease-forward, ease),
    border-color var(--mochi-duration-control, 200ms) var(--mochi-ease-forward, ease),
    opacity var(--mochi-duration-control, 200ms) var(--mochi-ease-forward, ease),
    outline-color var(--mochi-duration-focus, 120ms) var(--mochi-ease-arrive, ease),
    outline-offset var(--mochi-duration-focus, 120ms) var(--mochi-ease-arrive, ease);

  &:focus {
    ${({ $appearance }) => ($appearance === "drop" ? "" : "color: var(--mochi-text, #1a1a1a);")}
  }

  &:focus-visible {
    outline-color: var(--mochi-focus-ring, #357099);
    outline-offset: 2px;
    border-radius: ${({ $appearance }) =>
      $appearance === "drop"
        ? "var(--mochi-button-radius, var(--mochi-corner, 16px))"
        : "6px"};
  }

  // Held: scales to 1.05 over --transition-fast (150ms).
  &:active:not(:disabled) {
    transform: scale(1.05);
    transition:
      transform var(--transition-fast, 150ms ease),
      background var(--mochi-duration-control, 200ms) var(--mochi-ease-forward, ease),
      border-color var(--mochi-duration-control, 200ms) var(--mochi-ease-forward, ease),
      opacity var(--mochi-duration-control, 200ms) var(--mochi-ease-forward, ease),
      outline-color var(--mochi-duration-focus, 120ms) var(--mochi-ease-arrive, ease),
      outline-offset var(--mochi-duration-focus, 120ms) var(--mochi-ease-arrive, ease);
  }

  &:active:hover:not(:disabled),
  &.active:not(:disabled) {
    // Held: the bar grows in over 0.3s and the brackets spread over the
    // arrive duration; releasing settles back on the base transitions.
    > div > span > span.mochi-underline {
      transform: scaleX(1);
      opacity: 1;
      transition:
        transform var(--mochi-duration-press, 300ms) var(--mochi-ease-forward, ease),
        opacity var(--mochi-duration-press, 300ms) var(--mochi-ease-forward, ease);
    }

    > div > span.mochi-bracket-left {
      transform: translateX(-4px);
    }

    > div > span.mochi-bracket-right {
      transform: translateX(4px);
    }
  }
`;

const TextContainer = styled.div`
  display: inline-flex;
  align-items: center;
  position: relative;
`;

// The ink follows the laid-out label, including icons, font swaps and zoom.
// The upright caps are siblings, so spreading them never changes the line.
const LabelGroup = styled.span`
  display: inline-flex;
  align-items: center;
  align-self: stretch;
  position: relative;
`;

const UnderlineBar = styled.span`
  inset-inline: 0;
  position: absolute;
  bottom: 4px;
  height: 3px;
  border-radius: 2px;
  background-color: ${({ $variant }) => barColor($variant)};
  transform-origin: center;
  transform: scaleX(0);
  opacity: 0;
  // The bar grows in on press (see ButtonWrapper) and settles back on
  // release over the arrive duration.
  transition: transform var(--mochi-duration-arrive, 220ms) var(--mochi-ease-forward, ease), opacity var(--mochi-duration-arrive, 220ms) var(--mochi-ease-forward, ease);
  pointer-events: none;
`;

// Brackets are Mochi's ButtonDecorator: upright "Mochi Bold".
const bracketStyle = css`
  font-family: "Mochi Bold", sans-serif;
  font-size: 1.7em;
  font-weight: bold;
  font-style: normal;
  vertical-align: middle;
  margin: 0 2px;
  display: inline-block;
  transition: color var(--mochi-duration-control, 200ms) var(--mochi-ease-forward, ease), transform var(--mochi-duration-arrive, 220ms) var(--mochi-ease-forward, ease);
`;

const Bracket = styled.span`
  ${bracketStyle}
  color: ${({ $variant }) => textColor($variant)};
`;

// The label is Mochi's .mochi-button-base: "Mochi Bold Oblique" in every
// state, disabled included.
const Label = styled.span`
  font-family: "Mochi Bold Oblique", sans-serif;
  font-weight: bold;
  font-style: oblique;
  color: ${({ $variant, $appearance }) =>
    $appearance === "drop"
      ? `var(--mochi-button-ink, ${textColor($variant)})`
      : textColor($variant)};
  margin-top: ${({ $appearance }) => ($appearance === "drop" ? "0" : "0.2em")};
  letter-spacing: 0.02em;
`;

// ── component ────────────────────────────────────────────────────────────────

export const MochiButton = React.forwardRef(function MochiButton({
  children = "Button",
  type = "normal",      // visual variant: normal | warning | affirmative | blue | disabled | dropdown
  appearance = "caps",  // visual framing: caps (classic brackets/bar) | drop (shaped pill/drop button)
  htmlType = "button",  // native <button type>: button | submit | reset
  disabled: disabledProp = false,
  className = "",
  ...props
}, ref) {
  // `type` is this component's visual variant, not the native button type.
  // Passing it through made every Button inside a <form> submit it (an
  // unrecognized type falls back to "submit"), so the native type always
  // comes from `htmlType` instead.
  const disabled   = disabledProp || type === "disabled";
  // Disabled keeps the variant's own colors (only opacity changes), so
  // type="disabled" just means a disabled normal button.
  const variant    = type === "disabled" ? "normal" : type;
  const resolvedAppearance = appearance === "drop" ? "drop" : "caps";
  const isDrop     = resolvedAppearance === "drop";

  return (
    <ButtonWrapper
      data-appearance={resolvedAppearance}
      {...props}
      ref={ref}
      className={['mochi-button', `mochi-button--${resolvedAppearance}`, className]
        .filter(Boolean)
        .join(' ')}
      type={htmlType}
      disabled={disabled}
      $variant={variant}
      $appearance={resolvedAppearance}
    >
      <TextContainer>
        {!isDrop && <Bracket aria-hidden="true" $variant={variant} className="mochi-bracket-left">(</Bracket>}
        <LabelGroup>
          <Label $variant={variant} $appearance={resolvedAppearance}>
            {children}
          </Label>
          {!isDrop && <UnderlineBar $variant={variant} className="mochi-underline" />}
        </LabelGroup>
        {!isDrop && <Bracket aria-hidden="true" $variant={variant} className="mochi-bracket-right">)</Bracket>}
      </TextContainer>
    </ButtonWrapper>
  );
});
