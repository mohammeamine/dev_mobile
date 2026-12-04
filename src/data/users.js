export const users = [
  {
    id: 1,
    login: "admin",
    pass: "1234",
    nom: "Enseignant",
    role: "admin",
  },
  {
    id: 2,
    login: "emsi",
    pass: "2026",
    nom: "Etudiant EMSI",
    role: "etudiant",
  },
];

export function verifierLogin(login, motDePasse) {
  return (
    users.find(
      (utilisateur) =>
        utilisateur.login === login && utilisateur.pass === motDePasse
    ) ?? null
  );
}
