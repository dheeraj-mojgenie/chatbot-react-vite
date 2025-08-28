import React from 'react';

function StepperHeader({ steps = [], completedSteps = [], currentStep = 1 }) {
  const getColor = (id) => {
    const itemIncluded = completedSteps.includes(id);

    if (itemIncluded) {
      return 'completed-step';
    }
    if (currentStep === id) {
      return 'active';
    }
    return 'inactive';
  };

  return (
    <ul className="stepper">
      {steps.map((e) => (
        <React.Fragment key={e.id}>
          <li className={`step completed-step ${getColor(e.id)}`} style={{ cursor: 'pointer' }}>
            <span className="step-number">{e.id}</span>
            <span className="step-label">{e.title}</span>
          </li>
          <div
            className={`step-line completed-step ${getColor(e.id)} ${e.id === 4 ? 'd-none' : ''}`}
          />
        </React.Fragment>
      ))}
    </ul>
  );
}

export default StepperHeader;
