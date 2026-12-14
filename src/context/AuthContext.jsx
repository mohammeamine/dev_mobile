import { createContext, useContext, useState } from "react";
import { verifierLogin } from "../data/users";
import { usePanier } from "../store/panierStore";

/** @typedef {{id: number, nom: string, login: string, role: string}|null} AuthUser */

const AuthContext = createContext({
  /** @type {AuthUser} */
  user: null,
  /** @param {string} identifiant @param {string} motDePasse */
  login: (identifiant, motDePasse) => false,
  logout: () => {},
});

export function AuthProvider({ children }) {
  /** @type {[AuthUser, Function]} */
  const [user, setUser] = useState(
    /** @type {AuthUser} */ (null)
  );

  function login(identifiant, motDePasse) {
    const trouve = verifierLogin(identifiant, motDePasse);
    if (trouve === null) {
      return false;
    }

    setUser({
      id: trouve.id,
      nom: trouve.nom,
      login: trouve.login,
      role: trouve.role,
    });
    return true;
  }

  function logout() {
    usePanier.getState().vider();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
