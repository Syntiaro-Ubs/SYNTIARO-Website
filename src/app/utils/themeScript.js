// This script should be inlined in the HTML head to prevent FOUC (Flash of Unstyled Content)
export const themeScript = `
  (function() {
    const theme = localStorage.getItem('theme') || 'dark';
    document.documentElement.classList.add(theme);
  })();
`;
