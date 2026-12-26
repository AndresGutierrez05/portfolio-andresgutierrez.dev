import { useEffect, useState } from 'react'
import Intro from '../../components/Intro/Intro'
import JobExperiences from '../../components/JobExperiences/JobExperiences'
import JobDetail from '../../components/JobDetail/JobDetail'
import { copy } from '../../data/cv';
import type { ExperienceKey, Language, Page } from '../../utilities/types';
import EducationSection from '../../components/Education/Education';
import ExternalLinksModal from '../../components/ExternalLinks/ExternalLinks';
import { FaArrowCircleLeft, FaArrowCircleRight, FaArrowCircleUp } from "react-icons/fa";
import LanguagesSection from '../../components/Languages/Languages';
import StackHistory from '../StackHistory/StackHistory';

function Main() {
    const [page, setPage] = useState<Page>('intro')
    const [prevPage, setPrevPage] = useState<Page>('intro')
    const [nextPage, setNextPage] = useState<Page>('experiences')
    const [language, setLanguage] = useState<Language>('en')
    const [jobSelectedKey, setJobSelectedKey] = useState<ExperienceKey>({} as ExperienceKey)
    const t = copy[language]

    useEffect(() => {
        // const onHashChange = () => {
        //     setPage(page)
        // }
        if(window.location.pathname.split('/')[1] !== page){
            navigate('intro')
        }
        // window.addEventListener('hashchange', onHashChange)
        // return () => window.removeEventListener('hashchange', onHashChange)
    }, [page])

    const navigate = (next: Page, jobSelectedKey: ExperienceKey = 'globant') => {
        if (next !== page) {
            window.history.replaceState({ page: page }, '', `${next}`)
            setJobSelectedKey(jobSelectedKey)
            setPrevPage(getPrevPage(next, jobSelectedKey))
            setNextPage(getNextPage(next, jobSelectedKey))
            setPage(next)
        }
    }

    const getPrevPage = (actualPage: Page, jobSelectedKey: string = '') => {
        switch (actualPage) {
            case 'experiences':
                return 'intro'
            case `job-experience-${jobSelectedKey}`:
                return 'experiences'
            case 'education':
                return 'experiences'
            case 'stack-history':
                return 'education'
            case 'languages':
                return 'stack-history'
            case 'intro':
            default:
                return 'intro'
        }
    }

    const getNextPage = (actualPage: Page, jobSelectedKey: string = '') => {
        switch (actualPage) {
            case 'experiences':
            case `job-experience-${jobSelectedKey}`:
                return 'education'
            case 'education':
                return 'stack-history'
            case 'stack-history':
                return 'languages'
            case 'languages':
                return 'intro'
            case 'intro':
            default:
                return 'experiences'
        }
    }

    const scrollLabel = (page: Page) => {
        switch (page) {
            case 'experiences':
                return t.scrollExperiencesLabel
            case `job-experience-${jobSelectedKey}`:
                return t.scrollExperiencesLabel
            case 'education':
                return t.scrollEducationLabel
            case 'stack-history':
                return t.scrollStackHistoryLabel
            case 'languages':
                return t.scrollLanguagesLabel
            case 'intro':
            default:
                return t.scrollIntroLabel
        }
    }

    const pageLabel = (page: Page) => {
        switch (page) {
            case 'experiences':
                return t.experienceLabel
            case `job-experience-${jobSelectedKey}`:
                return t.experienceDetailLabel
            case 'education':
                return t.educationLabel
            case 'stack-history':
                return t.stackHistoryLabel
            case 'languages':
                return t.LanguagesLabel
            case 'intro':
            default:
                return t.introTitleLabel
        }
    }

    const renderSection = () => {
        switch (page) {
            case 'experiences':
                return <JobExperiences
                    careerLabel={t.careerLabel}
                    experienceLabel={t.experienceLabel}
                    experiences={t.experiences}
                    highlightsLabel={t.highlightsLabel}
                    previousLabel={t.previousLabel}
                    recentLabel={t.recentLabel}
                    viewMoreDetailLabel={t.viewMoreDetailLabel}
                    navigate={navigate} />
            case `job-experience-${jobSelectedKey}`:
                return <JobDetail
                    descriptionLabel={t.descriptionLabel}
                    experiences={t.experiences}
                    stacksLabel={t.stacksLabel}
                    highlightsLabel={t.highlightsLabel}
                    jobKey={jobSelectedKey} />
            case 'education':
                return <EducationSection 
                    coursesLabel={t.coursesLabel} 
                    degreesLabel={t.degreesLabel} 
                    educationLabel={t.educationTitleLabel} 
                    educationHistory={t.educationHistory} />
            case 'languages':
                return <LanguagesSection 
                    languageTitleLabel={t.languageTitleLabel} 
                    languages={t.languages} />
            case 'stack-history':
                return <StackHistory 
                    advancedStacksLabel={t.advancedStacksLabel}
                    middleStacksLabel={t.middleStacksLabel}
                    basicStacksLabel={t.basicStacksLabel}
                    currentlyStacksLabel={t.currentlyStacksLabel} 
                    stackHistoryLabel={t.stackHistoryLabel} 
                    monthsLabel={t.monthsLabel} 
                    yearsLabel={t.yearsLabel} />
            case 'intro':
            default:
                return <Intro 
                    helloLabel={t.helloLabel} 
                    intro={t.introLabel} 
                    roleLabel={t.roleLabel} 
                    languageTitleLabel={t.latestStacksLabel}/>
        }
    }

    const getSectionNumber = (page: Page) => {
        switch (page) {
            case 'experiences':
                return '02'
            case `job-experience-${jobSelectedKey}`:
                return '02.1'
            case 'education':
                return '03'
            case 'stack-history':
                return '04'
            case 'languages':
                return '05'
            case 'intro':
            default:
                return '01'
        }
    }

    return (
        <main className="site-shell">
            <header className="site-header">
                <a className="brand" onClick={() => navigate('intro')} aria-label="Go to introduction">
                    <ExternalLinksModal externalLinksTitle={t.externalLinksTitleLabel} externalLinksDescription={t.externalLinksDescriptionLabel} />
                    <span>andres.gutierrez</span>
                </a>
                <div className="language-picker" aria-label={t.language}>
                    <span className="language-label">{t.language}</span>
                    <div className="language-switch">
                        <button className={language === 'en' ? 'language-button selected' : 'language-button'} onClick={() => setLanguage('en')}>English</button>
                        <button className={language === 'es' ? 'language-button selected' : 'language-button'} onClick={() => setLanguage('es')}>Español</button>
                        <button className={language === 'jp' ? 'language-button selected' : 'language-button'} onClick={() => setLanguage('jp')}>日本語</button>
                    </div>
                </div>
            </header>

            <section className={`application-window ${page}-window'`} aria-label="Portfolio application window">
                <div className="window-bar">
                    <div className="window-controls" aria-hidden="true">
                        <span className="control control-blue" />
                        <span className="control control-cyan" />
                        <span className="control control-grey" />
                    </div>
                    <span className="window-divider" />
                    <span className="window-path">portfolio / {page}.html</span>
                    <span className="window-maximize" aria-hidden="true" />
                </div>
                {renderSection()}
            </section>

            <div className="section-navigation">
                <div className="section-name">
                    <span className="section-number">{getSectionNumber(page)}</span>
                    <span>{pageLabel(page)}</span>
                </div>
                <div>
                    {page !== 'intro' && page !== '' ?
                        <button className="scroll-link" onClick={() => navigate(prevPage)}>
                            <span aria-hidden="true">< FaArrowCircleLeft />{scrollLabel(prevPage)}</span>
                        </button>
                        : <></>
                    }
                    &nbsp;
                    <button className="scroll-link" onClick={() => navigate(nextPage)}>
                        <span aria-hidden="true">{scrollLabel(nextPage) } {page === 'languages' ? <FaArrowCircleUp /> : <FaArrowCircleRight /> }</span>
                    </button>
                </div>
            </div>

            <footer className="site-footer">
                <span>© {new Date().getFullYear()} Andrés Gutiérrez. {t.footerLabel}</span>
                <span className="footer-squares" aria-hidden="true"><i /><i /><i /></span>
                <span className="header-caption">DEVELOPER PORTFOLIO</span>
            </footer>
        </main>
    )
}

export default Main