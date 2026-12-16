export default function TrackedDocumentLink({ documentName, documentCategory, ...props }) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      data-document-name={documentName}
      data-document-category={documentCategory}
      {...props}
    />
  );
}
