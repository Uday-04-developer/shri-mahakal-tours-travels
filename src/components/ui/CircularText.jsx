import './CircularText.css';

/**
 * Spinning circular letter ring — CSS animation (GPU), no framer-motion loop.
 * Hover speeds up via class; respects prefers-reduced-motion.
 */
const CircularText = ({
  text = '',
  spinDuration = 20,
  onHover = 'speedUp',
  radius = 42,
  className = '',
}) => {
  const letters = Array.from(text);
  const hoverClass =
    onHover === 'speedUp'
      ? 'circular-text--hover-speed'
      : onHover === 'slowDown'
        ? 'circular-text--hover-slow'
        : onHover === 'pause'
          ? 'circular-text--hover-pause'
          : onHover === 'goBonkers'
            ? 'circular-text--hover-bonkers'
            : '';

  return (
    <div
      className={`circular-text${hoverClass ? ` ${hoverClass}` : ''}${
        className ? ` ${className}` : ''
      }`}
      style={{ '--circular-spin-duration': `${spinDuration}s` }}
      aria-hidden="true"
    >
      {letters.map((letter, i) => {
        const rotationDeg = (360 / letters.length) * i;
        const transform = `rotate(${rotationDeg}deg) translateY(-${radius}px)`;

        return (
          <span key={`${letter}-${i}`} style={{ transform }}>
            {letter === ' ' ? '\u00A0' : letter}
          </span>
        );
      })}
    </div>
  );
};

export default CircularText;
