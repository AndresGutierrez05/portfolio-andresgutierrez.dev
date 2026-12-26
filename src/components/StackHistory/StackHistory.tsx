import { stackList } from "../../data/cv";
import type { Stack } from "../../utilities/types"
import "./styles.css";


type StackHistoryProps = {
    stackHistoryLabel: string;
    advancedStacksLabel: string;
    middleStacksLabel: string;
    basicStacksLabel: string;
    currentlyStacksLabel: string;
    monthsLabel: string;
    yearsLabel: string;
}

function StackHistory({stackHistoryLabel, advancedStacksLabel, middleStacksLabel, basicStacksLabel, currentlyStacksLabel, monthsLabel, yearsLabel} : StackHistoryProps){
    const orderedStacks = stackList.sort((a, b) => {
        const durationA = (a.experienceDuration ?? 0) * (a.timeType === 0 ? 12 : 1);
        const durationB = (b.experienceDuration ?? 0) * (b.timeType === 0 ? 12 : 1);

        return durationB - durationA;
    })
    const getArticle = (index: number, item: Stack, cardType?: string) => {
        return(
            <article
                className={`section-card ${cardType}`}
                key={index++}
            >
                <div className="card-topline">
                    <span>
                    {item.value}
                    </span>
                    {item.isJobExperience ?
                        <span className="period-pill">
                            {item.experienceDuration} {item.timeType == 1 ? monthsLabel : yearsLabel}
                        </span>
                    : <></>}
                </div>
            </article>
        )
    }
    return(
        <div className="section-content page-content" key="experience">
            <div className="section-heading">
                <p className="eyebrow">
                    <span className="eyebrow-square" />
                    {stackHistoryLabel}
                </p>
            </div>
            <p className="subtitle-label">
                {advancedStacksLabel}
            </p>
            <div className="section-cards stacks">
                {orderedStacks.filter(i => i.isJobExperience && i.timeType === 0 && i.experienceDuration >= 4).map((item: Stack, index) => 
                    getArticle(index, item, 'advanced'))}
            </div>
            <div className="card-divider" />
            <p className="subtitle-label">
                {middleStacksLabel}
            </p>
            <div className="section-cards stacks">
                {orderedStacks.filter(i => i.isJobExperience && i.timeType === 0 && i.experienceDuration > 1 && i.experienceDuration <= 3).map((item: Stack, index) => 
                    getArticle(index, item, 'middle'))}
            </div>
            <div className="card-divider" />
            <p className="subtitle-label">
                {basicStacksLabel}
            </p>
            <div className="section-cards stacks">
                {orderedStacks.filter(i => i.isJobExperience && (i.timeType === 0 && i.experienceDuration <= 1 || i.timeType === 1)).map((item: Stack, index) => 
                    getArticle(index, item, 'basic'))}
            </div>
            <div className="card-divider" />
            <p className="subtitle-label">
                {currentlyStacksLabel}
            </p>
            <div className="section-cards stacks">
                {orderedStacks.filter(i => !i.isJobExperience).map((item: Stack, index) => 
                    getArticle(index, item, 'currently'))}
            </div>
        </div>
    )
}

export default StackHistory