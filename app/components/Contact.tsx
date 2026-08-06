import { siteContent } from "@/src/content/site";
import { CopyEmailButton } from "./CopyEmailButton";

export function Contact() {
  const { contact, person } = siteContent;

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell contact-layout">
        <div className="contact-copy">
          <h2 id="contact-title">{contact.heading}</h2>
          <p>{contact.introduction}</p>
        </div>
        <div className="contact-details">
          <div className="contact-email">
            <span className="contact-detail-label">Email</span>
            <div className="email-row">
              <a href={`mailto:${person.email}`}>{person.email}</a>
              <CopyEmailButton email={person.email} />
            </div>
          </div>
          <dl>
            <div>
              <dt>Location</dt>
              <dd>{person.location}</dd>
            </div>
            {person.phone ? (
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${person.phoneHref}`}>{person.phone}</a>
                </dd>
              </div>
            ) : null}
            {person.resumeUrl ? (
              <div>
                <dt>Resume</dt>
                <dd>
                  <a href={person.resumeUrl} download>
                    Download PDF
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
          {person.socialLinks.length ? (
            <nav className="contact-socials" aria-label="Social profiles">
              {person.socialLinks.map((social) => (
                <a href={social.url} key={social.url} rel="noreferrer" target="_blank">
                  {social.label}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      </div>
    </section>
  );
}
