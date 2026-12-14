// Keeps the cart data and actions shared across the app.
import { create } from "zustand";

export const usePanier = create((set) => ({
  articles: [],

  // Adds a product or increases its quantity if it is already in the cart.
  ajouter: (produit) =>
    set((state) => {
      const existe = state.articles.find((article) => article.id === produit.id);
      if (existe) {
        return {
          articles: state.articles.map((article) =>
            article.id === produit.id
              ? { ...article, quantite: article.quantite + 1 }
              : article
          ),
        };
      }

      return {
        articles: [
          ...state.articles,
          {
            id: produit.id,
            nom: produit.nom,
            prix: produit.prix,
            quantite: 1,
          },
        ],
      };
    }),

  // Decreases a product's quantity and removes it when it reaches zero.
  diminuer: (id) =>
    set((state) => ({
      articles: state.articles
        .map((article) =>
          article.id === id
            ? { ...article, quantite: article.quantite - 1 }
            : article
        )
        .filter((article) => article.quantite > 0),
    })),

  // Removes a product from the cart.
  retirer: (id) =>
    set((state) => ({
      articles: state.articles.filter((article) => article.id !== id),
    })),

  // Empties the cart.
  vider: () => set({ articles: [] }),
}));
