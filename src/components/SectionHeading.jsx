import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignCls = align === 'left' ? 'items-start text-left' : 'items-center text-center';
  return (
    <Reveal className={`flex flex-col gap-3 ${alignCls}`}>
      {eyebrow && (
        <span className="chip bg-brown-100 text-brown-600">{eyebrow}</span>
      )}
      <h2 className="font-display text-3xl font-bold text-brown-900 text-balance sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className={`max-w-2xl leading-relaxed text-brown-700 ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
