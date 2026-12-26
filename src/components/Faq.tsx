const faqs = [
  {
    question: "Who is Anoop Shukla?",
    answer:
      "Anoop Shukla is an AI Automation Engineer in Gurugram, India, with 9+ years in enterprise IT and AI. He builds multi-agent systems with LangChain, LangGraph, n8n, RAG pipelines and MCP integrations.",
  },
  {
    question: "What results has Anoop Shukla delivered?",
    answer:
      "His IT Operations Assistant passed 25/25 eval cases, defined as 15/15 for customer A plus 10/10 for customer B in the repo eval harness. No other metric is claimed.",
  },
  {
    question: "Is Anoop Shukla available to hire?",
    answer:
      "Yes. He is available immediately for AI Automation Engineer roles in Delhi NCR or remote. Contact an.oops@hotmail.com.",
  },
  {
    question: "What technologies does Anoop Shukla use?",
    answer:
      "Daily: Python, LangChain, LangGraph, n8n, FastAPI, Docker, PostgreSQL. Worked with: MCP, ChromaDB, AWS, OpenAI APIs, Git/GitHub.",
  },
  {
    question: "How can I contact Anoop Shukla?",
    answer:
      "Email an.oops@hotmail.com, connect on LinkedIn at linkedin.com/in/an-oops, or see his code on GitHub at github.com/Anoopshukla-AI.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const Faq = () => (
  <section id="faq" aria-labelledby="faq-heading" style={{ padding: "4rem 1.5rem", maxWidth: "56rem", margin: "0 auto" }}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <h2 id="faq-heading">Frequently Asked Questions About Anoop Shukla</h2>
    {faqs.map((faq) => (
      <article key={faq.question} style={{ marginTop: "1.75rem" }}>
        <h3>{faq.question}</h3>
        <p>{faq.answer}</p>
      </article>
    ))}
  </section>
);

export default Faq;
