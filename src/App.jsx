import { BrowserRouter, Routes, Route } from "react-router-dom";

import CreateFlashcard from "./pages/CreateFlashcard";
import MyFlashcards from "./pages/MyFlashcards";
import FlashcardDetails from "./pages/FlashcardDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CreateFlashcard />} />
        <Route path="/flashcards" element={<MyFlashcards />} />
        <Route
          path="/flashcard/:id"
          element={<FlashcardDetails />}
        />
        {/* <Route
          path="/flashcarddetails"
          element={<FlashcardDetails />}
        /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;