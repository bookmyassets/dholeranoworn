import styles from "./Faq.module.css";

const faqs = [
  {
    question: "Who is DholeraNoworNever?",
    answer:
      "DholeraNowOrNever is a real estate platform focused on Dholera Smart City. We help investors understand Dholera's latest developments, explore land investment opportunities and make informed investment decisions through expert guidance and on ground insights.",
  },
  {
    question: "Is Dholera Smart City a Good Investment?",
    answer:
      "Yes, Dholera Smart City is a good long term  investment due to government backed development, excellent connectivity, and planned residential and commercial zones.",
  },
  {
    question: "Why should investors attend the Dholera Investor Meetup ?",
    answer:
      "Investors should attend the Dholera Investor Meetup to understand the vision of Dholera Smart City, explore real estate investment opportunities, and get insights from the on ground team.",
  },
  {
    question: "When and Where is the Dholera Investor Event?",
    answer:
      "The Dholera Now or Never Investor event is on 09 January 2027  in sector 63, Noida. The event is open to investors interested in understanding Dholera Smart City and residential plot investments.",
  },
  {
    question: "Is Registration for the Dholera Investor Summit Free?",
    answer: (
      <>
        Yes, DholeraNoworNever Investor event is free for investors.
        Simply fill out the registration form at{" "}
        <a href="https://www.dholeranowornever.com">dholeranowornever.com</a>{" "}
        to register for the event.
      </>
    ),
  },
];

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="faq-title" className={styles.title}>FAQ<span className={styles.titleAccent}>s</span></h2>
          <span className={styles.headerRule} aria-hidden="true" />
        </header>

        <div className={styles.list}>
          {faqs.map(({ question, answer }, index) => (
            <details
              key={question}
              name="event-faq"
              className={styles.item}
            >
              <summary className={styles.question}>
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.questionText}>{question}</h3>
                <span className={styles.toggle} aria-hidden="true" />
              </summary>
              <div className={styles.answer}>
                <p>{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
