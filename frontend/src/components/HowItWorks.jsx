import React from "react";

const STEPS = [
  {
    title: "Choose a doctor",
    text: "Pick a department and a doctor. You'll need a free patient account.",
  },
  {
    title: "Pick a free time",
    text: "Only open 30-minute slots are shown, so two patients never get the same time.",
  },
  {
    title: "Get confirmed",
    text: "The front desk accepts your request, and your doctor sees you on their schedule.",
  },
];

const HowItWorks = () => (
  <section className="section section-mist" aria-labelledby="how-title">
    <div className="wrap">
      <div className="section-head">
        <h2 id="how-title">How booking works</h2>
      </div>
      <ol className="steps">
        {STEPS.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HowItWorks;
