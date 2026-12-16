import type { Languages } from "../../utilities/types";

type EducationHistoryProps = {
  languageTitleLabel: string;
  languages: Languages[];
};

function LanguagesSection({ languageTitleLabel, languages} : EducationHistoryProps){
    return(
        <div className="section-content page-content" key="experience">
            <div className="section-heading">
                <p className="eyebrow">
                  <span className="eyebrow-square" />
                  {languageTitleLabel}
                </p>
            </div>
              <div className="section-cards">
                {languages.map((item: Languages, index) => {
                  return (
                    <article
                      className={`section-card`}
                      key={index++}
                    >
        
                        <h2>{item.language}</h2>
        
                        <div className="card-divider" />
                        <p className="intro">
                            {item.level}
                        </p>
                    </article>
                  );
                })}
               </div>
            </div>
    )
}

export default LanguagesSection