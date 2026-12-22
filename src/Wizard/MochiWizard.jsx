// MochiWizard.jsx
import React, { useRef, useState } from 'react';
import './MochiWizard.scss';
import { Button as MochiButton } from '../Button';

const sameSteps = (a, b) => a.length === b.length && a.every((s) => b.includes(s));

/**
 * Completion tracking works like a stack by default: Next marks the step
 * being left as completed, and going back (Back, or tapping an earlier
 * step) un-completes the step returned to and everything after it, since
 * those steps are being redone.
 *
 * Pass `completedSteps` to manage completion yourself. The wizard then only
 * displays that list, and onCompletedStepsChange reports what its default
 * tracking would have changed it to, so the app can take, adjust or ignore
 * it. Same controlled/uncontrolled split as RepanelStack's activeIndex.
 */
const MochiWizard = ({
  steps = [],
  step: controlledStep,
  onComplete,
  onCancel,
  onStepChange,
  completedSteps: completedStepsProp,
  onCompletedStepsChange,
  showStepNumbers = true,
  allowSkip = false,
  finishLabel = 'Finish',
  finishVariant = 'normal',
  className = '',
  ...rest
}) => {
  const [uncontrolledStep, setUncontrolledStep] = useState(0);
  const [trackedSteps, setTrackedSteps] = useState([]);
  const isStepControlled = controlledStep != null;
  const isCompletionControlled = completedStepsProp != null;
  const completedSteps = isCompletionControlled ? completedStepsProp : trackedSteps;
  // Ignores a second Next while an async step.onNext is still pending,
  // which would otherwise advance (and mark completed) twice.
  const advancingRef = useRef(false);

  const maxIndex = Math.max(0, steps.length - 1);
  const rawStep = isStepControlled ? controlledStep : uncontrolledStep;
  const currentStep = Math.max(0, Math.min(rawStep, maxIndex));

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;
  const currentStepData = steps[currentStep];

  // The step's content enters from the side it came from: from the right
  // going forward (Next, Skip), from the left going back (Back, a jump
  // back). Derived from the step itself, so a controlled wizard gets it too.
  const [shownStep, setShownStep] = useState(currentStep);
  const [enterFrom, setEnterFrom] = useState(null);
  if (currentStep !== shownStep) {
    setEnterFrom(currentStep > shownStep ? 'right' : 'left');
    setShownStep(currentStep);
  }

  const commitCompleted = (next, reason, to) => {
    if (sameSteps(next, completedSteps)) return;
    if (!isCompletionControlled) setTrackedSteps(next);
    onCompletedStepsChange?.(next, { reason, from: currentStep, to });
  };

  const goTo = (index, reason) => {
    if (!isStepControlled) {
      setUncontrolledStep(index);
    }
    onStepChange?.(index, { reason, from: currentStep, to: index });
  };

  const handleNext = async () => {
    if (advancingRef.current) return;
    advancingRef.current = true;
    try {
      if (currentStepData.onNext) {
        const canProceed = await currentStepData.onNext();
        if (canProceed === false) return;
      }

      if (isLastStep) {
        commitCompleted([...completedSteps, currentStep], 'finish', currentStep);
        onComplete?.();
      } else {
        commitCompleted([...completedSteps, currentStep], 'next', currentStep + 1);
        goTo(currentStep + 1, 'next');
      }
    } finally {
      advancingRef.current = false;
    }
  };

  const handleBack = () => {
    if (currentStep === 0) return;
    const target = currentStep - 1;
    commitCompleted(completedSteps.filter((s) => s < target), 'back', target);
    goTo(target, 'back');
  };

  const handleSkip = () => {
    if (allowSkip && currentStepData.skippable !== false) {
      goTo(currentStep + 1, 'skip');
    }
  };

  const isStepClickable = (index) =>
    index !== currentStep && (index < currentStep || completedSteps.includes(index));

  const handleStepClick = (index) => {
    if (!isStepClickable(index)) return;
    if (index < currentStep) {
      commitCompleted(completedSteps.filter((s) => s < index), 'jump', index);
    }
    // A completed step ahead of the current one only exists when the app
    // supplies completedSteps; jumping forward to it leaves completion as is.
    goTo(index, 'jump');
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
  };

  if (!currentStepData) {
    return null;
  }

  return (
    <div {...rest} className={`mochi-wizard ${className}`.trim()}>
      <div className="mochi-wizard-header">
        <div className="mochi-wizard-position" aria-current="step">
          <span>{currentStepData.label}</span>
          {showStepNumbers && <span>Step {currentStep + 1} of {steps.length}</span>}
        </div>
        <div className="mochi-wizard-steps">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`mochi-wizard-step ${index === currentStep ? 'active' : ''} ${
                completedSteps.includes(index) ? 'completed' : ''
              } ${isStepClickable(index) ? 'clickable' : ''}`}
              aria-current={index === currentStep ? 'step' : undefined}
              role={isStepClickable(index) ? 'button' : undefined}
              tabIndex={isStepClickable(index) ? 0 : undefined}
              onKeyDown={(event) => {
                if (isStepClickable(index) && (event.key === 'Enter' || event.key === ' ')) {
                  event.preventDefault();
                  handleStepClick(index);
                }
              }}
              onClick={() => handleStepClick(index)}
            >
              <div className="mochi-wizard-step-indicator">
                {completedSteps.includes(index) ? (
                  <span className="mochi-wizard-step-check">✓</span>
                ) : (
                  showStepNumbers && <span>{index + 1}</span>
                )}
              </div>
              <div className="mochi-wizard-step-label">{step.label}</div>
              {index < steps.length - 1 && (
                <div className="mochi-wizard-step-connector">
                  <span className="mochi-wizard-step-connector-fill" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Reset scroll with the page so a long list cannot conceal the next warning. */}
      <div key={currentStep} className="mochi-wizard-content">
        <div
          className={enterFrom ? `mochi-wizard-step-content mochi-wizard-enter-${enterFrom}` : 'mochi-wizard-step-content'}
        >
          {currentStepData.title && (
            <WizardText>{currentStepData.title}</WizardText>
          )}
          {currentStepData.description && (
            <WizardText part="description">{currentStepData.description}</WizardText>
          )}
          <div className="mochi-wizard-body">{currentStepData.content}</div>
        </div>
      </div>

      <div className="mochi-wizard-actions">
        <div className="mochi-wizard-actions-left">
          {onCancel && (
            <MochiButton onClick={handleCancel}>
              Cancel
            </MochiButton>
          )}
        </div>
        <div className="mochi-wizard-actions-right">
          {!isFirstStep && (
            <MochiButton onClick={handleBack}>
              Back
            </MochiButton>
          )}
          {allowSkip && currentStepData.skippable !== false && !isLastStep && (
            <MochiButton onClick={handleSkip}>
              Skip
            </MochiButton>
          )}
          <MochiButton type={isLastStep ? finishVariant : 'normal'} onClick={handleNext}>
            {isLastStep ? finishLabel : 'Next'}
          </MochiButton>
        </div>
      </div>
    </div>
  );
};

export default MochiWizard;

/** Reuse a step's typographic hierarchy on welcome and completion pages. */
export function WizardText({ part = 'title', className, ...props }) {
  const Tag = part === 'description' ? 'p' : 'h2';
  return <Tag {...props} className={['mochi-wizard-' + part, className].filter(Boolean).join(' ')} />;
}
