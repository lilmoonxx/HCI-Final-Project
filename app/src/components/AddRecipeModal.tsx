"use client";

import { useState, useEffect } from "react";

export default function AddRecipeModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);

  // Cerrar con ESC
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // CATEGORY SELECTOR
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((x) => x !== cat) : [...prev, cat]
    );
  };

  // KEYWORDS
  const [keywordInput, setKeywordInput] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);

  const handleKeywordKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === ",") {
      e.preventDefault();

      const clean = keywordInput.trim();
      if (clean.length > 0 && !keywords.includes(clean)) {
        setKeywords([...keywords, clean]);
      }
      setKeywordInput("");
    }
  };

  const removeKeyword = (word: string) => {
    setKeywords(keywords.filter((k) => k !== word));
  };

  // ---- THANK YOU STEP ----
  const StepThankYou = ({ onHomepage }: { onHomepage: () => void }) => {
    return (
      <div className="p-8 text-center flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-black mb-4">Thank you!</h2>

        <p className="text-black text-lg leading-relaxed max-w-md">
          Your recipe is being processed for publication.
          <br />
          Keep viewing and sharing your favorite recipes!
        </p>

        <button
          onClick={onHomepage}
          className="
            mt-10 bg-[#1C5A1C] text-white px-8 py-3 rounded-2xl font-semibold
            hover:bg-[#174d17] transition-all
          "
        >
          Homepage
        </button>
      </div>
    );
  };

  // ---- HEADER WITH STEPPER ----
  const StepsHeader = ({ title }: { title: string }) => (
    <>
      {/* Top Green Bar */}
      <div className="w-full h-12 bg-[#1C5A1C] rounded-t-2xl flex items-center justify-between px-6">
        <span className="text-white font-semibold text-lg">New Recipe</span>
        <button className="text-white text-2xl" onClick={onClose}>
          ×
        </button>
      </div>

      {/* Title + Stepper */}
      <div className="mt-6 flex flex-col items-center">
        <h2 className="text-2xl font-bold text-black">{title}</h2>

        {/* STEPPER WITH LINES */}
        <div className="flex items-center mt-4">
          {/* STEP 1 */}
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center border-2
            ${
              step >= 1
                ? "bg-[#1C5A1C] border-[#1C5A1C] text-white"
                : "bg-[#E5E5E5] border-[#C7C7C7] text-black"
            }
          `}
          >
            1
          </div>

          {/* line 1 → 2 */}
          <div
            className={`h-[3px] w-10 mx-2 rounded 
            ${step >= 2 ? "bg-[#1C5A1C]" : "bg-[#C7C7C7]"}
          `}
          ></div>

          {/* STEP 2 */}
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center border-2
            ${
              step >= 2
                ? "bg-[#1C5A1C] border-[#1C5A1C] text-white"
                : "bg-[#E5E5E5] border-[#C7C7C7] text-black"
            }
          `}
          >
            2
          </div>

          {/* line 2 → 3 */}
          <div
            className={`h-[3px] w-10 mx-2 rounded 
            ${step >= 3 ? "bg-[#1C5A1C]" : "bg-[#C7C7C7]"}
          `}
          ></div>

          {/* STEP 3 */}
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center border-2
            ${
              step >= 3
                ? "bg-[#1C5A1C] border-[#1C5A1C] text-white"
                : "bg-[#E5E5E5] border-[#C7C7C7] text-black"
            }
          `}
          >
            3
          </div>
        </div>
      </div>
    </>
  );

  // ---------- STEP CONTENT ----------
  const renderStep = () => {
    switch (step) {
      // STEP 1 ---------------------------------
      case 1:
        return (
          <>
            <StepsHeader title="Give it your signature" />

            <div className="px-6 pb-6">
              {/* Title */}
              <div className="mt-6">
                <h3 className="font-bold mb-1 text-black">Title</h3>
                <input
                  placeholder="Name your recipe..."
                  className="w-full border border-[#1C5A1C] text-black rounded-lg px-3 py-2 focus:outline-none"
                />
              </div>

              {/* Pictures + Keywords */}
              <div className="grid grid-cols-2 gap-8 mt-6">
                {/* Pictures */}
                <div>
                  <h3 className="font-bold mb-1 text-black">Pictures</h3>
                  <div className="border-2 border-[#1C5A1C] rounded-xl flex flex-col items-center justify-center py-14">
                    <span className="text-5xl text-[#1C5A1C]">⬆</span>
                    <p className="mt-4 text-black">Upload your pictures here!</p>
                  </div>

                  <div className="flex gap-3 mt-3">
                    <div className="w-16 h-16 rounded-md bg-gray-200"></div>
                    <div className="w-16 h-16 rounded-md bg-gray-200"></div>
                    <div className="w-16 h-16 rounded-md bg-gray-200"></div>
                  </div>
                </div>

                {/* Keywords */}
<div className="mb-6">
  <label className="block text-black font-semibold mb-2">
    Keywords
  </label>

  {/* Input ARRIBA */}
  <input
    value={keywordInput}
    onChange={(e) => setKeywordInput(e.target.value)}
    onKeyDown={handleKeywordKeyDown}
    placeholder="Type a word and press comma..."
    className="w-full p-3 border border-gray-400 rounded-xl text-black mb-3"
  />

  {/* Tags ABAJO */}
  <div className="flex flex-wrap gap-2">
    {keywords.map((k) => (
      <div
        key={k}
        className="flex items-center bg-[#1C5A1C] text-white px-3 py-1 rounded-full text-sm"
      >
        {k}
        <button
          className="ml-2 font-bold hover:text-gray-200"
          onClick={() => removeKeyword(k)}
        >
          ×
        </button>
      </div>
    ))}
  </div>
</div>

              </div>

              {/* Buttons */}
              <div className="flex justify-between mt-10">
                <button
                  onClick={onClose}
                  className="px-8 py-2 border border-gray-400 rounded-lg text-black bg-[#F4F4F4]"
                >
                  Go back
                </button>
                <button
                  onClick={() => setStep(2)}
                  className="px-8 py-2 bg-[#7FB23A] text-white rounded-lg shadow hover:bg-[#6aa730]"
                >
                  Next Step
                </button>
              </div>
            </div>
          </>
        );

      // STEP 2 ---------------------------------
      case 2:
        return (
          <>
            <StepsHeader title="Prep the station" />

            <div className="px-6 pb-6 mt-8 flex gap-10">
              {/* Ingredients */}
              <div className="flex-1">
                <h3 className="font-bold mb-1 text-black">Ingredients</h3>
                <textarea
                  className="w-full text-black h-56 border border-gray-400 rounded-lg p-3"
                  placeholder="List your ingredients!"
                />
              </div>

              <div className="w-[2px] bg-gray-300"></div>

              {/* Categories */}
              <div className="flex-1">
                <h3 className="font-bold mb-3 text-black">Category</h3>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Breakfast",
                    "Lunch",
                    "Dinner",
                    "Dessert",
                    "Drink",
                    "Keto Friendly",
                    "Side Dish",
                    "Other...",
                  ].map((cat) => {
                    const active = selectedCategories.includes(cat);

                    return (
                      <button
                        key={cat}
                        onClick={() => toggleCategory(cat)}
                        className={`
                          px-4 py-2 rounded-xl border transition 
                          ${
                            active
                              ? "bg-[#E1F3D7] border-[#7FB23A] text-[#1C5A1C]"
                              : "bg-gray-200 border-gray-400 text-black hover:bg-gray-300 hover:border-gray-500"
                          }
                        `}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-between px-6 mt-6 pb-6">
              <button
                onClick={() => setStep(1)}
                className="px-8 py-2 border border-gray-400 rounded-lg text-black bg-[#F4F4F4]"
              >
                Go back
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-8 py-2 bg-[#7FB23A] text-white rounded-lg shadow hover:bg-[#6aa730]"
              >
                Next Step
              </button>
            </div>
          </>
        );

      // STEP 3 ---------------------------------
      case 3:
        return (
          <>
            <StepsHeader title="Bring it to life" />

            <div className="px-6 pb-6 mt-8 flex gap-10">
              {/* Instructions */}
              <div className="flex-1">
                <h3 className="font-bold mb-1 text-black">How to cook!</h3>
                <textarea
                  className="w-full h-56 border border-gray-400 rounded-lg p-3"
                  placeholder="Give instructions!"
                />
              </div>

              <div className="w-[2px] bg-gray-300"></div>

              {/* Tips */}
              <div className="flex-1">
                <h3 className="font-bold mb-1 text-black">Tips</h3>
                <textarea
                  className="w-full h-56 border border-[#1C5A1C] rounded-lg p-3"
                  placeholder="• Give tips here!"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-between px-6 mt-6 pb-6">
              <button
                onClick={() => setStep(2)}
                className="px-8 py-2 border border-gray-400 rounded-lg text-black bg-[#F4F4F4]"
              >
                Go back
              </button>

              {/* NOW GOES TO STEP 4 */}
              <button
                onClick={() => setStep(4)}
                className="px-8 py-2 bg-[#7FB23A] text-white rounded-lg shadow hover:bg-[#6aa730]"
              >
                Share it!
              </button>
            </div>
          </>
        );

      // STEP 4 (THANK YOU) ---------------------------------
      case 4:
        return (
          <StepThankYou
            onHomepage={() => {
              setStep(1);
              onClose();
            }}
          />
        );
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-xl w-[800px] max-w-[90%] overflow-hidden"
      >
        {renderStep()}
      </div>
    </div>
  );
}
