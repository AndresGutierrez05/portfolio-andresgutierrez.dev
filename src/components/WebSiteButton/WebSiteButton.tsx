
import { FaExternalLinkAlt } from "react-icons/fa";
import "./styles.css";

type WebsiteButtonProps = {
  url: string;
  label?: string;
};

export default function WebsiteButton({
  url,
  label = 'Website',
}: WebsiteButtonProps) {
  return (
    <a
        href={url}
        className="website-button"
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => {
            event.stopPropagation();
        }}
    >
      <span>{label}</span>&nbsp;
      <span className="website-button-icon">
        <FaExternalLinkAlt size={16} />
      </span>
    </a>
  );
}
