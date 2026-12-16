import { experiencesList, stackList } from "../../data/cv"
import type { ExperienceKey, ExperienceReview, Experiences } from "../../utilities/types"
import WebsiteButton from "../WebSiteButton/WebSiteButton";

type JobExperienceDetailed = {
  experiences: Experiences;
  jobKey: ExperienceKey;
  highlightsLabel: string;
  stacksLabel: string;
  descriptionLabel: string;
};

function JobDetail({experiences, highlightsLabel, stacksLabel, descriptionLabel, jobKey} : JobExperienceDetailed){
    const ExperienceReview = experiencesList.find((e) => e.key === jobKey) || {} as ExperienceReview
    const jobSelected = experiences[jobKey];
    return(
        <div className="section-content page-content" key="experience">
            <div className="section-heading">
                <p className="eyebrow"><span className="eyebrow-square" />{ExperienceReview.company}</p>
                <span className="period-pill">{jobSelected.periodTime}</span>
                <h2>{jobSelected.role}
                    <div className="company-line-subtitle">
                        <p className="company-line">
                            {ExperienceReview.company} <span>·</span> {jobSelected.location}
                        </p>
                        <WebsiteButton url={ExperienceReview.link} /> 
                    </div>
                </h2>
                <div className="card-divider" />
                <p className="subtitle-label">
                    {highlightsLabel}
                </p>
                <ul>
                    {jobSelected.highlights.map((responsibility) => (
                        <li key={responsibility}>{responsibility}</li>
                    ))}
                </ul>
                <div className="card-divider" />
                <p className="subtitle-label">
                    {stacksLabel}
                </p>
                <p className="stack-line">{ExperienceReview.stack.map((id:number) => stackList.find(e => e.id === id)?.value).join(' · ')}</p>
                <div className="card-divider" />
                <p className="subtitle-label">
                    {descriptionLabel}
                </p>
                <p className="intro" dangerouslySetInnerHTML={{ __html: jobSelected.information }}></p>
            </div>
        </div>
    )
}

export default JobDetail