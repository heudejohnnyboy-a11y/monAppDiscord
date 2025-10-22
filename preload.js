// Préchargement pour communication entre Electron et React
window.addEventListener('DOMContentLoaded', () => {
  // Exemple : injection d'une variable globale
  window.api = {
    platform: process.platform
  };
});
