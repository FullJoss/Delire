// Utiliser un useContext pour la connexion
import { firstConnect } from "@/components/utils/userAction";
import { userActive } from "@/hook/useUserActive";
import { Client } from "@stomp/stompjs";
import React, { createContext, useState, useContext, ReactNode } from "react";

interface ConnexionContextType {
  connexion: () => void;
  deconnexion: () => void;
}

const contextConnexion = createContext<ConnexionContextType | null>(null);

// Create context for managing database connection
export default function AuthoriedConnexion({
  children,
}: {
  children: ReactNode;
}) {
  const [client, setClient] = useState<Client | null>(null);

  const connexion = () => {
    let c = firstConnect(userActive.id);
    c.activate();
    setClient(c);
  };
  const deconnexion = () => {
    client?.deactivate();

    setClient(null);
  };

  return (
    <contextConnexion.Provider value={{ connexion, deconnexion }}>
      {children}
    </contextConnexion.Provider>
  );
}
export function useConnexion() {
  const context = useContext(contextConnexion);
  if (!context) {
    throw new Error(
      "useConnexion must be used within an AuthoriedConnexion provider"
    );
  }
  return context;
}
