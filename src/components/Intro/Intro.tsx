import TechStack from "../TechStacks/TechStacks";
import { lastestTechStack } from "../../data/cv";

type IntroProps = {
  helloLabel: string;
  roleLabel: string;
  intro: string;
  languageTitleLabel: string;
};
function Intro({helloLabel, roleLabel, intro, languageTitleLabel} : IntroProps) {
    return(
        <div className="intro-content page-content" key="intro">
            <div className="intro-copy">
              <p className="eyebrow"><span className="eyebrow-square" />{helloLabel}</p>
              <h1>Andrés Gutiérrez</h1>
              <p className="job-title">{roleLabel}</p>
              <p className="intro-description">{intro}</p>
            </div>

            <div className="source-panel">
              <TechStack languageTitleLabel={languageTitleLabel} lastestTechStack={lastestTechStack}/>
            </div>
          </div>
    )
}

export default Intro