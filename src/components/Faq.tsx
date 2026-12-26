const faqs = [
  {
    question: "Who is Anoop Shukla?",
    answer:
      "Anoop Shukla is an AI Automation Engineer in Gurugram, India, with 9+ years in enterprise IT and AI. He builds multi-agent systems with LangChain, LangGraph, n8n, RAG pipelines and MCP integrations.",
  },
  {
    question: "What results has Anoop Shukla delivered?",
    answer:
      "His AI agents cut manual work by 35% across 5 client deployments, including a support agent suite that reduced manual ticket handling and a RAG knowledge assistant used by 100+ employees.",
  },
  {
    question: "Is Anoop Shukla available to hire?",
    answer:
      "Yes. Anoop Shukla is open to hire for AI Automation Engineer roles and contracts. Contact him at an.oops@hotmail.com or through the contact section of this portfolio.",
  },
  {
    question: "What technologies does Anoop Shukla use?",
    answer:
      "LangChain, LangGraph, n8n, RAG pipelines, MCP tool integrations, Python, TypeScript, React and Three.js for interactive 3D web experiences.",
  },
  {
    question: "How can I contact Anoop Shukla?",
    answer:
      "Email an.oops@hotmail.com, connect on LinkedIn at linkedin.com/in/anoop-shukla-895b88145, or see his code on GitHub at github.com/Anoopshukla-AI.",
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
