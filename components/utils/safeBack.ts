import { router } from "expo-router";

export const goPrincipale = () => {
  // Utilisez requestAnimationFrame pour s'assurer que le thread UI est prêt pour la transition
  requestAnimationFrame(() => {
    if (router.canGoBack()) {
      try {
        // Tente de revenir en arrière
        router.back();
      } catch (error) {
        // Si back() échoue (rarement en JS mais possible en cas de désync natif)
        console.error("Navigation back failed:", error);
        router.replace("/pagePrincipale"); // Redirection de secours
      }
    } else {
      // Si on ne peut pas revenir (ex: le premier écran), on remplace
      router.replace("/pagePrincipale");
    }
  });
};
