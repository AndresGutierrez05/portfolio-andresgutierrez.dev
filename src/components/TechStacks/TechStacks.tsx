import type { LastestTechStack } from "../../utilities/types";
import "./styles.css";

type techStackProps = {
    lastestTechStack: LastestTechStack[];
    languageTitleLabel: string;
}

export default function TechStack({ lastestTechStack , languageTitleLabel } : techStackProps) {
  return (
    <div className="tech-stack-container">
        <h2 className="tech-stack-title eyebrow">
            <span className="eyebrow-square" />
            {languageTitleLabel}
        </h2>

        <ul className="tech-stack-list">
          {lastestTechStack.map((item, index) => {
            const numberLabel =
              item.id ?? String(index + 1).padStart(2, "0");

            return (
              <li key={numberLabel} className="tech-stack-card">
                <span className="tech-stack-index">{numberLabel}</span>
                <span className="tech-stack-name">{item.title}</span>
                <span className="tech-stack-desc">{item.description}</span>
              </li>
            );
          })}
        </ul>
      </div>
  );
}
