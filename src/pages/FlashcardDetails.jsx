import { useState } from "react";

import {
  MdOutlineShare,
  MdOutlineFileDownload,
  MdOutlinePrint,
  MdContentCopy,
  MdClose,
} from "react-icons/md";

import {
  FaFacebook,
  FaLinkedin,
  FaWhatsapp,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";

import { IoChevronBackOutline } from "react-icons/io5";

import { useParams, Link } from "react-router-dom";

import { useSelector } from "react-redux";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function FlashcardDetails() {
  // GET ROUTE ID
  const { id } = useParams();

  // GET FLASHCARDS FROM REDUX
  const flashcards = useSelector(
    (state) => state.flashcards.flashcards
  );

  // FIND CURRENT FLASHCARD
  const flashcard = flashcards.find(
    (card) => card.id === Number(id)
  );

  // CURRENT TERM INDEX
  const [currentIndex, setCurrentIndex] = useState(0);

  // SHARE MODAL
  const [showShare, setShowShare] = useState(false);

  // IF FLASHCARD DOES NOT EXIST
  if (!flashcard) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6f3ef]">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Flashcard Not Found
          </h2>

          <Link
            to="/flashcards"
            className="text-red-600 font-medium"
          >
            Go Back to My Flashcards
          </Link>
        </div>
      </div>
    );
  }

  // CURRENT TERM
  const currentCard = flashcard.terms[currentIndex];

  // SHARE URL
  const shareUrl = window.location.href;

  // COPY LINK
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      alert("Link copied!");
    } catch (error) {
      console.error("Failed to copy link:", error);
    }
  };

  // FACEBOOK SHARE
  const shareOnFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        shareUrl
      )}`,
      "_blank"
    );
  };

  // LINKEDIN SHARE
  const shareOnLinkedIn = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        shareUrl
      )}`,
      "_blank"
    );
  };

  // WHATSAPP SHARE
  const shareOnWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(shareUrl)}`,
      "_blank"
    );
  };

  // TWITTER SHARE
  const shareOnTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(
        shareUrl
      )}`,
      "_blank"
    );
  };

  // EMAIL SHARE
  const shareByEmail = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(
      flashcard.group
    )}&body=${encodeURIComponent(shareUrl)}`;
  };

  // NATIVE SHARE
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: flashcard.group,
          text: flashcard.description,
          url: shareUrl,
        });
      } catch (error) {
        console.log("Share cancelled");
      }
    } else {
      copyLink();
    }
  };

  // PREVIOUS TERM
  const handlePrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0
        ? flashcard.terms.length - 1
        : prev - 1
    );
  };

  // NEXT TERM
  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === flashcard.terms.length - 1
        ? 0
        : prev + 1
    );
  };

  // PRINT
  const handlePrint = () => {
    window.print();
  };

  // DOWNLOAD PDF
  const handleDownload = async () => {
    try {
      const input = document.getElementById("pdf-content");

      const canvas = await html2canvas(input, {
        scale: 2,
        useCORS: true,
      });

      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight =
        (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(
        imgData,
        "PNG",
        0,
        0,
        pdfWidth,
        pdfHeight
      );

      pdf.save(`${flashcard.group}-flashcard.pdf`);
    } catch (error) {
      console.error("PDF download failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f3ef]">

      {/* ================= NAVBAR ================= */}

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

      {/* ================= MAIN CONTENT ================= */}

      <div
        id="pdf-content"
        className="max-w-6xl mx-auto py-10 px-5"
      >

        {/* PAGE TITLE */}

        <h2 className="text-4xl font-bold text-black mb-8">
          Flashcard Details
        </h2>

        {/* TABS */}

        <div className="flex gap-10 border-b border-gray-300 mb-8">

          <Link
            to="/"
            className="pb-3 text-[#4f6285] font-medium"
          >
            Create New
          </Link>

          <Link
            to="/flashcards"
            className="pb-3 border-b-4 border-red-600 text-red-600 font-semibold"
          >
            My Flashcard
          </Link>

        </div>

        {/* ================= FLASHCARD HEADER ================= */}

        <div className="flex items-center gap-3 mb-4">

          <Link to="/flashcards">

            <IoChevronBackOutline
              className="text-2xl cursor-pointer"
            />

          </Link>

          <h3 className="text-4xl font-bold">
            {flashcard.group}
          </h3>

        </div>

        {/* DESCRIPTION */}

        <p className="text-[#5d6b89] leading-8 mb-10 max-w-5xl">
          {flashcard.description}
        </p>

        {/* ================= CONTENT ================= */}

        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_200px] gap-6">

          {/* ================= LEFT SIDEBAR ================= */}

          <div className="bg-white rounded-lg border border-[#d8dfee] p-5 h-fit">

            <h4 className="text-[#7f8ba3] text-sm border-b border-[#d8dfee] pb-3 mb-4">
              Flashcards
            </h4>

            <div className="space-y-5">

              {flashcard.terms.map((card, index) => (

                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  className={`
                    block
                    w-full
                    text-left
                    font-medium
                    transition
                    ${
                      currentIndex === index
                        ? "text-red-600"
                        : "text-black hover:text-red-500"
                    }
                  `}
                >
                  {card.term || `Card ${index + 1}`}
                </button>

              ))}

            </div>

          </div>

          {/* ================= CENTER ================= */}

          <div>

            {/* TERM CARD */}

            <div className="bg-white rounded-xl border border-[#d8dfee] p-8">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">

                {/* IMAGE */}

                <div>

                  {currentCard.image ? (

                    <img
                      src={currentCard.image}
                      alt={currentCard.term}
                      className="w-full h-[300px] object-cover rounded-md"
                    />

                  ) : (

                    <div className="w-full h-[300px] bg-gray-100 rounded-md flex items-center justify-center text-gray-400">
                      No Image
                    </div>

                  )}

                </div>

                {/* TERM + DEFINITION */}

                <div>

                  <h3 className="text-3xl font-bold mb-5 text-black">
                    {currentCard.term}
                  </h3>

                  <p className="text-[#5c6a86] leading-8 text-lg">
                    {currentCard.definition}
                  </p>

                </div>

              </div>

            </div>

            {/* ================= CAROUSEL ================= */}

            <div className="flex items-center justify-center gap-10 mt-10">

              <button
                type="button"
                onClick={handlePrevious}
                className="text-3xl text-[#607090] hover:text-red-600 transition"
              >
                ‹
              </button>

              <p className="text-[#607090] text-lg">
                {currentIndex + 1}/{flashcard.terms.length}
              </p>

              <button
                type="button"
                onClick={handleNext}
                className="text-3xl text-[#607090] hover:text-red-600 transition"
              >
                ›
              </button>

            </div>

          </div>

          {/* ================= RIGHT BUTTONS ================= */}

          <div className="space-y-4">

            {/* SHARE */}

            <button
              type="button"
              onClick={() => setShowShare(true)}
              className="w-full bg-white border border-[#d8dfee] rounded-lg h-14 px-5 flex items-center gap-4 text-[#5d6b89] font-semibold hover:bg-gray-50 transition"
            >

              <MdOutlineShare size={22} />

              Share

            </button>

            {/* DOWNLOAD */}

            <button
              type="button"
              onClick={handleDownload}
              className="w-full bg-white border border-[#d8dfee] rounded-lg h-14 px-5 flex items-center gap-4 text-[#5d6b89] font-semibold hover:bg-gray-50 transition"
            >

              <MdOutlineFileDownload size={22} />

              Download

            </button>

            {/* PRINT */}

            <button
              type="button"
              onClick={handlePrint}
              className="w-full bg-white border border-[#d8dfee] rounded-lg h-14 px-5 flex items-center gap-4 text-[#5d6b89] font-semibold hover:bg-gray-50 transition"
            >

              <MdOutlinePrint size={22} />

              Print

            </button>

          </div>

        </div>

      </div>

      {/* ================================================= */}
      {/* SHARE MODAL */}
      {/* ================================================= */}

      {showShare && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          onClick={() => setShowShare(false)}
        >

          <div
            className="relative w-full max-w-[400px] rounded-xl bg-white px-10 py-8 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >

            {/* CLOSE BUTTON */}

            <button
              type="button"
              onClick={() => setShowShare(false)}
              className="absolute right-4 top-4 text-[#71809b] hover:text-black transition"
            >
              <MdClose size={22} />
            </button>

            {/* TITLE */}

            <h2 className="text-xl font-bold text-black mb-5">
              Share
            </h2>

            {/* LINK AREA */}

            <div className="flex items-center gap-3">

              <div className="flex h-11 flex-1 items-center rounded-lg border border-dashed border-[#d7def0] px-3 min-w-0">

                <span className="mr-2 text-sm text-[#6c7890]">
                  Link:
                </span>

                <input
                  type="text"
                  value={shareUrl}
                  readOnly
                  className="min-w-0 flex-1 bg-transparent text-xs text-[#3f4d67] outline-none"
                />

              </div>

              {/* COPY */}

              <button
                type="button"
                onClick={copyLink}
                title="Copy link"
                className="text-[#536887] hover:text-red-500 transition"
              >
                <MdContentCopy size={22} />
              </button>

              {/* SHARE */}

              <button
                type="button"
                onClick={handleNativeShare}
                title="Share"
                className="text-[#536887] hover:text-red-500 transition"
              >
                <MdOutlineShare size={22} />
              </button>

            </div>

            {/* ================= SOCIAL ICONS ================= */}

            <div className="mt-7 flex items-center justify-center gap-6">

              {/* FACEBOOK */}

              <button
                type="button"
                onClick={shareOnFacebook}
                title="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f6f8] text-[#1877F2] transition hover:scale-105"
              >
                <FaFacebook size={25} />
              </button>

              {/* LINKEDIN */}

              <button
                type="button"
                onClick={shareOnLinkedIn}
                title="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f6f8] text-[#0A66C2] transition hover:scale-105"
              >
                <FaLinkedin size={25} />
              </button>

              {/* WHATSAPP */}

              <button
                type="button"
                onClick={shareOnWhatsApp}
                title="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f6f8] text-[#25D366] transition hover:scale-105"
              >
                <FaWhatsapp size={25} />
              </button>

              {/* TWITTER */}

              <button
                type="button"
                onClick={shareOnTwitter}
                title="Twitter"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f6f8] text-[#1DA1F2] transition hover:scale-105"
              >
                <FaTwitter size={23} />
              </button>

              {/* EMAIL */}

              <button
                type="button"
                onClick={shareByEmail}
                title="Email"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f6f8] text-[#536887] transition hover:scale-105"
              >
                <FaEnvelope size={22} />
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default FlashcardDetails;