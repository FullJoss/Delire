import * as SecureStore from "expo-secure-store";

const COOKIE_KEY = "user_cookie";
let cookieCache: string | null = null;

// Fonction pour initialiser le cache au démarrage de l'app
export const initCookie = async () => {
  try {
    cookieCache = (await SecureStore.getItemAsync(COOKIE_KEY)) || "";
  } catch (error) {
    console.warn("Erreur lors de l'initialisation du cookie:", error);
    cookieCache = "";
  }
};

export const getCookie = () => {
  return cookieCache || "";
};

export const setCookie = async (value: string) => {
  try {
    await SecureStore.setItemAsync(COOKIE_KEY, value);
    // Met à jour le cache en même temps
    cookieCache = value;
    return true;
  } catch (error) {
    console.warn("Erreur lors de la sauvegarde du cookie:", error);
    return false;
  }
};
