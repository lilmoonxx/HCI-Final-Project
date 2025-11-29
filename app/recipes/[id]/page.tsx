import Image from "next/image";

export default function RecipePage() {
  return (
    <div className="w-full flex flex-col gap-10 pb-20">

      {/* TOP SECTION – IMAGE + TIPS */}
      <div className="grid grid-cols-3 gap-8">
        
        {/* IMAGE (takes 2 columns) */}
        <div className="col-span-2">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/recipics/pie-de-limon.jpg"
              width={900}
              height={600}
              alt="Recipe Image"
              className="w-full h-100 object-cover"
            />
          </div>
        </div>

        {/* TIPS BOX (1 column) */}
        <div className="col-span-1">
          <div className="border-4 border-[#7FB23A] bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-[#165106]">Tips</h2>

            <p className="text-black leading-relaxed">
              <strong>1. Tip for the Base (No-Bake):</strong> Use freshly squeezed lemon 
              juice instead of bottled juice. The acid helps the condensed milk 
              set correctly without baking.
            </p>
          </div>
        </div>
      </div>

      {/* TITLE */}
      <h1 className="text-4xl font-extrabold text-black text-start">
        Lemon Pie with Condensed Milk
      </h1>

      {/* INGREDIENTS + INSTRUCTIONS + AUTHOR */}
      <div className="grid grid-cols-3 gap-10">

        {/* INGREDIENTS */}
        <div>
          <h2 className="text-2xl font-extrabold text-black mb-3">Ingredients</h2>

          <div className="bg-white shadow-md rounded-2xl p-6">
            <ul className="text-black space-y-2">
              <li>• Crush the cookies and mix with melted butter.</li>
              <li>• Mix condensed milk, lemon juice, and zest.</li>
              <li>• Chill the pie for 3–4 hours.</li>
              <li>• Optionally add meringue on top.</li>
            </ul>
          </div>
        </div>

        {/* INSTRUCTIONS */}
        <div>
          <h2 className="text-2xl font-extrabold text-black mb-3">Instructions</h2>

          <div className="bg-white shadow-md rounded-2xl p-6">
            <ul className="text-black space-y-2">
              <li>• Maria biscuits – 300g</li>
              <li>• Butter – 120–150g</li>
              <li>• Condensed milk – 1 can</li>
              <li>• Lemon juice – 1/2 to 3/4 cup</li>
            </ul>
          </div>
        </div>

        {/* AUTHOR */}
        <div className="flex flex-col items-center">
          <h2 className="text-2xl font-extrabold text-black mb-3">Author</h2>

          <Image
            src="/recipics/black-man.png"
            alt="Author"
            width={90}
            height={130}
            className="rounded-full w-50 h-70 shadow-md"
          />
        </div>
      </div>
    </div>
  );
}
