import Navbar from "./src/components/Navbar";
import RecipeCard from "./src/components/RecipeCard";

export default function Home() {
  return (
    <div className="bg-[#e5e7eb] min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto mt-8 px-2">

        {/* RECENT VIEWS */}
        <h2 className="text-xl font-extrabold mb-4 text-black">RECENT VIEWS</h2>

        <div className="grid grid-cols-3 gap-16 mb-2">

       <RecipeCard
  id="pie-de-limon"
  title="Pie de limón"
  img="/recents/3.png"
  comments={50}
  likes={1500}
/>

          <RecipeCard 
            id="pasta"
            title="Pasta"
            img="/recents/1.png"
            comments={12}
            likes={342}
          />

          <RecipeCard 
            id="carne"
            title="Carne"
            img="/recents/2.png"
            comments={8}
            likes={190}
          />

        </div>

        {/* TRENDING */}
        <h2 className="text-xl font-extrabold mb-4 text-black mt-8">TRENDING</h2>

        <div className="grid grid-cols-3 gap-16 mb-2">

          <RecipeCard id="receta-1" title="Receta 1" img="/trend/1.png" />
          <RecipeCard id="receta-2" title="Receta 2" img="/trend/2.png" />
          <RecipeCard id="receta-3" title="Receta 3" img="/trend/3.png" />
          <RecipeCard id="receta-4" title="Receta 4" img="/trend/4.png" />
          <RecipeCard id="receta-5" title="Receta 5" img="/trend/5.png" />
          <RecipeCard id="receta-6" title="Receta 6" img="/trend/6.png" />
          <RecipeCard id="receta-7" title="Receta 7" img="/trend/7.png" />
          <RecipeCard id="receta-8" title="Receta 8" img="/trend/8.png" />
          <RecipeCard id="receta-9" title="Receta 9" img="/trend/9.png" />

        </div>

      </main>
    </div>
  );
}
