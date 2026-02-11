export function createPageUrl(pageName) {
  // Base44 convention: "Home" maps to root, everything else maps to "/<PageName>"
  if (!pageName || pageName === 'Home') return '/';
  return `/${pageName}`;
}
