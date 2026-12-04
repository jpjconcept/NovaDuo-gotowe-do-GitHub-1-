export function withSocialMetadata(metadata) {
  const { title, description, images } = metadata.openGraph;

  return {
    ...metadata,
    twitter: { card: "summary_large_image", title, description, images },
  };
}
