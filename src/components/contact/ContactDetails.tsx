import { css, cx } from "@styled-system/css";
import { contact } from "@/data/contact";

type ContactDetailsProps = {
  className?: string;
};

const linkStyle = css({
  color: "inherit",
  textDecoration: "none",
  _hover: { color: "accent.text" },
});

const ContactDetails = ({ className }: ContactDetailsProps) => (
  <address
    className={cx(
      css({
        fontStyle: "normal",
        fontFamily: "body",
        color: "primary.text",
      }),
      className,
    )}
  >
    <p>
      Phone:{" "}
      <a href={contact.phone.href} className={linkStyle}>
        {contact.phone.display}
      </a>
    </p>
    <p>
      Email:{" "}
      <a href={contact.email.href} className={linkStyle}>
        {contact.email.display}
      </a>
    </p>
    <p>{contact.location}</p>
  </address>
);

export default ContactDetails;
