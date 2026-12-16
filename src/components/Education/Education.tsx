import type { Education, Educations } from "../../utilities/types";

type EducationHistoryProps = {
  educationLabel: string;
  degreesLabel: string;
  educationHistory: Educations;
  coursesLabel: string;
};

function EducationSection({ educationLabel, degreesLabel, educationHistory, coursesLabel } : EducationHistoryProps){
    return(
        <div className="section-content page-content" key="experience">
            <div className="section-heading">
                <p className="eyebrow">
                  <span className="eyebrow-square" />
                  {educationLabel}
                </p>
            </div>
            <p className="subtitle-label">
                {degreesLabel}
            </p>
              <div className="section-cards">
                {educationHistory.degrees.map((item: Education, index) => {
                  return (
                    <article
                      className={`section-card ${
                            !item.ended ? "featured-card" : ""
                        }`}
                      key={index++}
                    >
                        <div className="card-topline">
                            <span className="card-category">
                            <i />
                            {item.school}
                            </span>
                            <span className="period-pill">
                                {item.location} <span>·</span> {item.periodTime}
                            </span>
                        </div>
        
                        <h2>{item.title}</h2>
        
                        <div className="card-divider" />
                        <p className="intro">
                            {item.description}
                        </p>
                    </article>
                  );
                })}
                </div>

                <div className="card-divider" />
                <p className="subtitle-label">
                    {coursesLabel}
                </p>
                <div className="section-cards">
               {educationHistory.courses.map((item: Education, index) => {
                  return (
                    <article
                      className={`section-card ${
                            !item.ended ? "featured-card" : ""
                        }`}
                      key={index++}
                    >
                        <div className="card-topline">
                            <span className="card-category">
                            <i />
                            {item.school}
                            </span>
                            <span className="period-pill">
                                {item.location} <span>·</span> {item.periodTime}
                            </span>
                        </div>
        
                        <h2>{item.title}</h2>
        
                        <div className="card-divider" />
                        <p className="intro">
                            {item.description}
                        </p>
                    </article>
                  );
               })}
               </div>
            </div>
    )
}

export default EducationSection