// Keeps the order list and adds, deletes, or clears orders.
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ArticleCommande = {
  id: string | number;
  nom: string;
  prix: number;
  quantite: number;
};

export type Commande = {
  id: number;
  date: string;
  login: string;
  articles: ArticleCommande[];
  total: number;
};

type CommandesState = {
  liste: Commande[];
};

const initialState: CommandesState = {
  liste: [],
};

const commandesSlice = createSlice({
  name: "commandes",
  initialState,
  reducers: {
    // Adds a new order to the start of the list.
    ajouterCommande: (state, action: PayloadAction<Commande>) => {
      state.liste.unshift(action.payload);
    },
    // Removes one order by its ID.
    supprimerCommande: (state, action: PayloadAction<number>) => {
      state.liste = state.liste.filter(
        (commande) => commande.id !== action.payload
      );
    },
    // Removes only the orders owned by this user.
    viderHistorique: (state, action: PayloadAction<string>) => {
      state.liste = state.liste.filter(
        (commande) => commande.login !== action.payload
      );
    },
  },
});

export const { ajouterCommande, supprimerCommande, viderHistorique } =
  commandesSlice.actions;
export default commandesSlice.reducer;
