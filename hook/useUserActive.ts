import { Person } from "@/constants/TypeDTO";
import { GhostUser } from "@/database/usersRepo";
import * as SecureStore from "expo-secure-store";
import { Alert } from "react-native";

export let userActive: Person = GhostUser;

export async function initUserActive() {
  try {
    const value = await SecureStore.getItemAsync("userActive");
    if (value) {
      userActive = JSON.parse(value);
    } else return false;
  } catch (error: any) {
    Alert.alert("Erreur", error.toString());
  }
}

export function setUserActive(value: Person) {
  userActive = value;

  try {
    SecureStore.setItemAsync("userActive", JSON.stringify(value));
  } catch (error: any) {
    Alert.alert("Erreur de sauvegarde", error.toString());
    return;
  }
}

export function userActiveDTO() {
  return {
    id: userActive.id,
    name: userActive.name,
    city: userActive.city,
    imagePath: userActive.imagePath,
    phoneNumber: userActive.phoneNumber,
    status: true,
  };
}
