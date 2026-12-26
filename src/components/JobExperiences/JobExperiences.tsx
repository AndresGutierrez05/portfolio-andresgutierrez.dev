
import { experiencesList, stackList } from "../../data/cv";
import type { ExperienceReview, ExperienceKey, Page, Experiences } from "../../utilities/types";
import { PiDotsThreeBold } from "react-icons/pi";
import { FaArrowAltCircleRight } from "react-icons/fa";
import WebsiteButton from "../WebSiteButton/WebSiteButton";

type JobExperiencesProps = {
  careerLabel: string;
  experienceLabel: string;
  experiences: Experiences;
  recentLabel: string;
  previousLabel: string;
  highlightsLabel: string;
  viewMoreDetailLabel: string;

  navigate: (page: Page, key: ExperienceKey) => void;
};

function JobExperiences({ careerLabel, experienceLabel, experiences, recentLabel, previousLabel, highlightsLabel, viewMoreDetailLabel, navigate }: JobExperiencesProps) {
  const experienceSelected = (key: ExperienceKey) => {
    navigate(`job-experience-${key}`, key);
  };

  return (
    <div className="section-content page-content" key="experience">
      <div className="section-heading">
        <p className="eyebrow">
          <span className="eyebrow-square" />
          {careerLabel}
        </p>
        <h1>{experienceLabel}</h1>
      </div>

      <div className="section-cards">
        {experiencesList.map((item: ExperienceReview, index) => {
          let experience = experiences[item.key];
          return (
            <article
              className={`section-card ${
                index === 0 ? "featured-card" : ""
              }`}
              key={item.key}
              onClick={() => experienceSelected(item.key)}
            >
              <div className="card-topline">
                <span className="card-category">
                  <i />
                  {index === 0 ? recentLabel : previousLabel}
                </span>

                <span className="period-pill">
                  {experience.period}
                </span>
              </div>

              <h2>{experience.role}</h2>

              <div className="company-line-subtitle">
                <p className="company-line">
                  {item.company} <span>·</span> {experience.location}
                </p>
                <WebsiteButton url={item.link} /> 
              </div>
              <div className="card-divider" />

              <p className="subtitle-label">
                {highlightsLabel}
              </p>

              <ul>
                {experience.highlights.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>

              <p className="stack-line">
                {item.stack
                  .map((id) => stackList.find((item) => item.id === id)?.value)
                  .slice(0, 5)
                  .join(" · ")} ...
              </p>
              <span><p>{viewMoreDetailLabel}</p><FaArrowAltCircleRight /> </span>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default JobExperiences;
