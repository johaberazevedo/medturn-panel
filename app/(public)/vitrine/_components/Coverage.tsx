"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import s from "../page.module.css";

type Plan = { name: string; day: number; night: number };

const shifts = [
  { name: "Manhã", hours: "07h – 13h", icon: "sunrise", period: "day" },
  { name: "Tarde", hours: "13h – 19h", icon: "sun", period: "day" },
  { name: "Noite", hours: "19h – 07h", icon: "moon", period: "night" },
] as const;

export function Coverage({ plans }: { plans: readonly [Plan, ...Plan[]] }) {
  const [selected, setSelected] = useState(0);
  const plan = plans[selected];
  return (
    <div className={s.capacity}>
      <div className={s.coverageCopy}>
        <h3>Como funciona a cobertura?</h3>
        <p id="capacity-desc">
          Imagine uma equipe com 60 profissionais vinculados. Selecione um plano e veja quantos médicos podem estar de plantão{" "}
          <strong>ao mesmo tempo em cada período.</strong>
        </p>
        <div role="group" className={s.switch} aria-label="Exemplo de cobertura" aria-describedby="capacity-desc">
          {plans.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={selected === index}
              aria-controls="coverage-shifts"
              onClick={() => setSelected(index)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div id="coverage-shifts" className={s.timeline} role="status" aria-live="polite" aria-atomic="true"
        aria-label={`Cobertura do plano ${plan.name}`}>
        {shifts.map(({ name, hours, icon, period }) => {
          const limit = plan[period];
          return (
            <div key={name}>
              <span><Icon name={icon} />{name}</span>
              <strong>{hours}</strong>
              <div className={s.dots} aria-hidden="true">
                {Array.from({ length: limit }, (_, index) => <i key={index} />)}
              </div>
              <small>Até {limit} médicos</small>
            </div>
          );
        })}
      </div>
      <p className={s.capacityNote}>Os profissionais podem se revezar entre os turnos e ao longo do mês. A capacidade de cada período é definida na contratação.</p>
    </div>
  );
}
