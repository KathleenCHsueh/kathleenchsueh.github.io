import { css } from "@styled-system/css";
import ContactDetails from "@/components/contact/ContactDetails";
import Wordmark from "@/components/ui/Wordmark";
import { CONTACT_ID } from "@/config/routes";

const ContactSection = () => (
  <section
    id={CONTACT_ID}
    className={css({
      display: "grid",
      gridTemplateColumns: "1fr",
      justifyItems: "center",
      scrollMarginTop: "70px",
      marginBottom: "120px",
      lg: {
        gridTemplateColumns: "629fr 651fr",
        alignItems: "center",
        justifyItems: "start",
        scrollMarginTop: "96px",
        marginBottom: "200px",
      },
    })}
  >
    <img
      src="/robot.png"
      alt="A glowing CGI robot"
      className={css({
        width: "100%",
        aspectRatio: "1 / 1",
        objectFit: "cover",
        lg: { aspectRatio: "629 / 563" },
      })}
    />
    <div
      className={css({
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "156px",
        lg: {
          alignItems: "start",
          marginTop: 0,
          paddingLeft: "125px",
        },
      })}
    >
      <Wordmark as="h2" />
      <ContactDetails
        className={css({
          fontSize: "md",
          lineHeight: "34px",
          marginTop: "50px",
          alignSelf: "start",
          lg: {
            fontSize: "lg",
            lineHeight: "55px",
            marginTop: "12px",
          },
        })}
      />
    </div>
  </section>
);

export default ContactSection;
