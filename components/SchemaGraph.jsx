export default function SchemaGraph({ nodes }) {
  const data = { "@context": "https://schema.org", "@graph": nodes };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }} />
  );
}
