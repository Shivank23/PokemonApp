import React from "react";

const PokemonCard = ({ pokemonData }) => {
  console.log("this data is in card", pokemonData);
  return (
    <>
      <div className="w-64 mx-auto mt-10 rounded-2xl border border-yellow-300 overflow-hidden shadow-xl hover:shadow-2xl hover:scale-105 transition-transform duration-500 relative group bg-gradient-to-br from-yellow-100 via-white to-orange-100">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-300 rounded-full blur-2xl opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-orange-400 rounded-full blur-xl opacity-20"></div>

        <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/10 to-transparent backdrop-blur-sm z-0"></div>

        <div className="relative z-10 flex flex-col items-center p-5">
          <div className="relative group-hover:scale-105 transition-transform duration-500">
            <div className="absolute inset-0 flex items-center justify-center z-0">
              <div className="w-28 h-28 rounded-full bg-orange-400 opacity-20 blur-2xl animate-pulse-slow"></div>
            </div>
            <div className="absolute inset-0 z-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border-[6px] border-dashed border-orange-300 opacity-20 scale-110 blur-sm rotate-12"></div>
            </div>
            <div className="absolute -top-6 -left-6 w-24 h-36 bg-white opacity-10 rotate-45 blur-lg z-10 group-hover:animate-shine"></div>

            <div className="relative z-20 bg-gradient-to-tr from-orange-400 to-red-400 p-[3px] rounded-full shadow-xl">
              <div className="bg-white rounded-full p-3">
                <img
                  src={pokemonData.sprites.other.dream_world.front_default}
                  alt="Charmander"
                  className="w-20 h-20 drop-shadow-xl transition duration-300 hover:scale-105"
                />
              </div>
            </div>
          </div>

          <h2 className="text-lg font-extrabold text-orange-600 mt-4 tracking-wider drop-shadow-sm">
            <h2>
              {pokemonData.name[0].toUpperCase() +
                pokemonData.name.slice(1).toLowerCase()}
            </h2>
          </h2>
          <div className="mt-2 bg-yellow-200 text-yellow-800 text-[10px] font-bold px-3 py-1 rounded-full shadow-sm uppercase tracking-wide text-center">
            🧠 Abilities:{" "}
            {pokemonData.abilities
              .map((type) => type.ability.name.toLowerCase())
              .join(", ")}
          </div>

          {/* Stats */}
          <div className="mt-4 text-xs text-gray-700 font-semibold grid gap-1 text-center">
            <p>📏 Height: {pokemonData.height}</p>
            <p>⚖️ Weight: {pokemonData.weight} </p>
            <p>⚡ Speed: {pokemonData.stats[5].base_stat}</p>
            <p>⭐ Experience: {pokemonData.base_experience}</p>
          </div>

          {/* Catch Button */}
          <button className="mt-5 px-4 py-1.5 text-xs bg-gradient-to-r from-orange-400 to-red-400 hover:from-orange-500 hover:to-red-500 text-white rounded-full shadow-md transition-all duration-200 flex items-center gap-1 group-hover:scale-105">
            🎯 <span className="font-semibold">Catch!</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default PokemonCard;
