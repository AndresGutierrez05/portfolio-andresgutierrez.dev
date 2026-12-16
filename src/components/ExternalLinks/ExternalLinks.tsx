
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { externalLinks } from '../../data/cv';
import { FaExternalLinkAlt } from "react-icons/fa";
import { PiLinkSimpleBold } from "react-icons/pi";
import { IoCloseOutline } from "react-icons/io5";
import "./styles.css";

type externalProps = {
    externalLinksTitle: string;
    externalLinksDescription: string;
}

function ExternalLinksModal({ externalLinksTitle, externalLinksDescription } : externalProps) {
    const [isOpen, setIsOpen] = useState(false);
   
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <>
        <button
            type="button"
            className="external-links-trigger"
            onClick={(event) => {
                event.stopPropagation();
                setIsOpen(true);
            }}
            aria-label="Open external links"
            aria-haspopup="dialog"
            aria-expanded={isOpen}
        >
            <span className="brand-icon"><PiLinkSimpleBold /></span>
        </button>

        {isOpen &&
            createPortal(
            <div
                className="external-links-overlay"
                onClick={() => setIsOpen(false)}
            >
                <section
                className="external-links-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="external-links-title"
                onClick={(event) => event.stopPropagation()}
                >
                <button
                    type="button"
                    className="external-links-close"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close modal"
                >
                    <IoCloseOutline size={20} />
                </button>

                <h2 id="external-links-title">{externalLinksTitle}</h2>
                <p className="external-links-subtitle">
                    {externalLinksDescription}
                </p>

                <div className="external-links-list">
                    {externalLinks.map((link) => {
                    const Icon = link.icon;
                    
                    return (
                        <a
                            key={link.title}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="external-link-card"
                        >
                            <div className="external-link-info">
                                <span className="external-link-title">
                                    <Icon size={19} /> {link.title}
                                </span>
                                <span className="external-link-description">
                                    {link.description}
                                </span>
                            </div>

                            <FaExternalLinkAlt
                                className="external-link-arrow"
                                size={21}
                            />
                        </a>
                    )
                    })}
                </div>
                </section>
            </div>,
            document.body
            )}
        </>
    );
}

export default ExternalLinksModal