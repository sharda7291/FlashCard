import { createSlice } from "@reduxjs/toolkit";

const savedFlashcards =
  JSON.parse(localStorage.getItem("flashcards")) || [];

const flashcardSlice = createSlice({
  name: "flashcards",

  initialState: {
    flashcards: savedFlashcards,
  },

  reducers: {

    addFlashcard: (state, action) => {

      state.flashcards.push(action.payload);

      localStorage.setItem(
        "flashcards",
        JSON.stringify(state.flashcards)
      );
    },

    deleteFlashcard: (state, action) => {

      state.flashcards = state.flashcards.filter(
        (card) => card.id !== action.payload
      );

      localStorage.setItem(
        "flashcards",
        JSON.stringify(state.flashcards)
      );
    },
  },
});

export const {
  addFlashcard,
  deleteFlashcard,
} = flashcardSlice.actions;

export default flashcardSlice.reducer;