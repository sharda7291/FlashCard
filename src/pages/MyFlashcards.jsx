import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function MyFlashcards() {

  // GET DATA FROM REDUX
  const flashcards = useSelector(
    (state) => state.flashcards.flashcards
  );

  return (

    <div className="min-h-screen bg-[#f6f3ef]">

      {/* NAVBAR */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">

        <div className="flex items-center gap-2">

          <div className="bg-red-600 text-white font-bold px-1 text-xl">
            AI
          </div>

          <h1 className="text-3xl font-medium text-gray-800">
            maBetter
          </h1>
        </div>
      </div>

      {/* MAIN */}
      <div className="max-w-6xl mx-auto py-10 px-5">

        {/* TITLE */}
        <h2 className="text-4xl font-bold text-black mb-8">
          Create Flashcard
        </h2>

        {/* TABS */}
        <div className="flex gap-10 border-b border-gray-300 mb-14">

          <Link to="/">

            <button className="pb-3 text-[#4f6285] font-medium">
              Create New
            </button>
          </Link>

          <button className="pb-3 border-b-4 border-red-600 text-red-600 font-semibold">
            My Flashcard
          </button>
        </div>

        {/* EMPTY STATE */}
        {flashcards.length === 0 ? (

          <div className="bg-white rounded-xl p-14 text-center border border-gray-200">

            <h3 className="text-3xl font-bold text-gray-700 mb-4">
              No Flashcards Yet
            </h3>

            <p className="text-gray-500 mb-8">
              Create your first flashcard to see it here.
            </p>

            <Link to="/">

              <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-lg font-semibold transition">

                Create Flashcard
              </button>
            </Link>
          </div>

        ) : (

          <>
            {/* GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

              {flashcards.map((item, index) => (

                <div
                  key={item.id}
                  className="bg-white border border-[#d7deed] rounded-xl p-6 relative hover:shadow-lg transition duration-300"
                >

                  {/* TOP CIRCLE */}
                  <div
                    className={`
                      absolute
                      -top-8
                      left-1/2
                      -translate-x-1/2
                      w-20
                      h-20
                      rounded-full
                      overflow-hidden
                      ${
                        index % 2 === 0
                          ? "bg-[#edf5f5]"
                          : "bg-[#f2efdf]"
                      }
                    `}
                  >

                    {item.image ? (

                      <img
                        src={item.image}
                        alt={item.group}
                        className="w-full h-full object-cover"
                      />

                    ) : null}
                  </div>

                  {/* CONTENT */}
                  <div className="pt-12 text-center">

                    {/* TITLE */}
                    <h3 className="text-2xl font-bold text-black mb-4">

                      {item.group}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="text-gray-600 leading-7 text-sm mb-5 line-clamp-3 min-h-70px">

                      {item.description}
                    </p>

                    {/* TOTAL CARDS */}
                    <p className="text-gray-500 mb-6">

                      {item.terms.length} Cards
                    </p>

                    {/* BUTTON */}
                    <Link to={`/flashcard/${item.id}`}>

                      <button className="border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition px-14 py-3 rounded-md font-medium">

                        View Cards
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* SEE ALL */}
            <div className="flex justify-end mt-8">

              <button className="text-red-600 font-medium hover:underline">

                See all
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default MyFlashcards;