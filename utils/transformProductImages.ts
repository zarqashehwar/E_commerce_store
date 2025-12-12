export const transformProductImages = (images: string[], title?: string) => {
  return images.map((url, index) => ({
    id: index + 1,
    url,
    alt: title || `Product image ${index + 1}`,
  }));
};