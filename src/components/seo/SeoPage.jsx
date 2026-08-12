import { Link } from 'react-router-dom';
import { CONTACT, getBookingWhatsAppUrl, getPhoneHref } from '../../config/contact';
import { ctaContent } from '../../data/cta';
import { buildPageGraph } from '../../seo/jsonLd';
import JsonLd from './JsonLd';
import Seo from './Seo';
import './SeoPage.css';

const isExternal = (to) => /^https?:\/\//i.test(to);

const renderParts = (parts) =>
  parts.map((part, index) => {
    if (part.to) {
      if (isExternal(part.to)) {
        return (
          <a
            key={`${part.text}-${index}`}
            href={part.to}
            target="_blank"
            rel="noopener noreferrer"
          >
            {part.text}
          </a>
        );
      }
      return (
        <Link key={`${part.text}-${index}`} to={part.to}>
          {part.text}
        </Link>
      );
    }
    return <span key={`${part.text}-${index}`}>{part.text}</span>;
  });

const Block = ({ block }) => {
  if (typeof block === 'string') {
    return <p>{block}</p>;
  }

  if (block.type === 'rich') {
    return <p>{renderParts(block.parts)}</p>;
  }

  if (block.type === 'list') {
    const ListTag = block.ordered ? 'ol' : 'ul';
    return (
      <ListTag>
        {block.items.map((item) => (
          <li key={typeof item === 'string' ? item : item.key}>
            {typeof item === 'string' ? item : renderParts(item.parts)}
          </li>
        ))}
      </ListTag>
    );
  }

  return null;
};

const SeoPage = ({ page }) => {
  const jsonLd = buildPageGraph({
    breadcrumbs: page.breadcrumbs,
    faqs: page.faqs,
  });
  const whatsappUrl = getBookingWhatsAppUrl(page.whatsappMessage || ctaContent.primaryCta.message);
  const phoneHref = getPhoneHref();

  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <JsonLd data={jsonLd} />
      <article className="seoPage" id="main-content">
        <header className="seoPage__hero">
          {page.breadcrumbs?.length ? (
            <nav className="seoPage__crumbs" aria-label="Breadcrumb">
              <ol>
                {page.breadcrumbs.map((crumb, index) => (
                  <li key={crumb.path}>
                    {index < page.breadcrumbs.length - 1 ? (
                      <Link to={crumb.path}>{crumb.name}</Link>
                    ) : (
                      <span aria-current="page">{crumb.name}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          {page.eyebrow ? <p className="seoPage__eyebrow">{page.eyebrow}</p> : null}
          <h1>{page.h1}</h1>
          {page.intro ? <p className="seoPage__intro">{page.intro}</p> : null}
        </header>

        <div className="seoPage__body">
          {page.sections.map((section) => (
            <section key={section.heading} className="seoPage__section">
              <h2>{section.heading}</h2>
              {section.blocks.map((block, index) => (
                <Block key={`${section.heading}-${index}`} block={block} />
              ))}
            </section>
          ))}

          {page.faqs?.length ? (
            <section className="seoPage__section" aria-labelledby="seo-faq-heading">
              <h2 id="seo-faq-heading">Frequently asked questions</h2>
              <dl className="seoPage__faq">
                {page.faqs.map((faq) => (
                  <div key={faq.question} className="seoPage__faqItem">
                    <dt>{faq.question}</dt>
                    <dd>{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          {page.links?.length ? (
            <section className="seoPage__section" aria-labelledby="seo-links-heading">
              <h2 id="seo-links-heading">{page.linksHeading || 'Related pages'}</h2>
              <ul className="seoPage__links">
                {page.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="seoPage__book" aria-labelledby="seo-book-heading">
          <h2 id="seo-book-heading">{page.ctaTitle || 'Book a cab'}</h2>
          <p>
            {page.ctaBody ||
              'Call or WhatsApp with your pickup point, destination, travel date, and group size. We will confirm a suitable vehicle from our Sehore fleet.'}
          </p>
          <div className="seoPage__actions">
            <a
              className="seoPage__btn seoPage__btn--primary"
              href={whatsappUrl || phoneHref}
              target={whatsappUrl ? '_blank' : undefined}
              rel={whatsappUrl ? 'noopener noreferrer' : undefined}
            >
              WhatsApp Now
            </a>
            <a className="seoPage__btn seoPage__btn--secondary" href={phoneHref}>
              Call {CONTACT.phoneDisplay}
            </a>
            <Link className="seoPage__btn seoPage__btn--ghost" to="/contact">
              Contact details
            </Link>
          </div>
        </aside>
      </article>
    </>
  );
};

export default SeoPage;
