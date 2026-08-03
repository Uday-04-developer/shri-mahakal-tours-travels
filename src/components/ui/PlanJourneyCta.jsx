import { LuRoute } from 'react-icons/lu';
import './PlanJourneyCta.css';

/**
 * Shared “Plan This Journey” CTA with slide-reveal hover.
 * Renders as <a> when href is set, otherwise <button>.
 */
const PlanJourneyCta = ({
  label = 'Plan This Journey',
  revealLabel = "Let's go",
  href,
  onClick,
  type = 'button',
  className = '',
  target,
  rel,
  ...rest
}) => {
  const classes = ['planJourneyCta', className].filter(Boolean).join(' ');

  const inner = (
    <>
      <span className="planJourneyCta__label">{label}</span>
      <span className="planJourneyCta__reveal" aria-hidden="true">
        <LuRoute />
        <span>{revealLabel}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        {...rest}
      >
        {inner}
      </a>
    );
  }

  return (
    <button className={classes} type={type} onClick={onClick} {...rest}>
      {inner}
    </button>
  );
};

export default PlanJourneyCta;
