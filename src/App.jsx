import { useState, useEffect, useMemo } from "react";
import debounce from "lodash/debounce";
import "./App.css";
import PokemonCard from "./PokemonCard";
import pickachu from "./assets/pikachu.png";

function App() {
  const [pokemonData, setpokemonData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const fetchPokemon = async () => {
    try {
      const API = "https://pokeapi.co/api/v2/pokemon?limit=300";
      const res = await fetch(API);

      const result = await res.json();

      const pokemonData = result.results.map(async (item) => {
        const currentPokemon = await fetch(item.url);
        const pokemon = await currentPokemon.json();
        return pokemon;
      });

      const pokemonDetailedData = await Promise.all(pokemonData);

      setpokemonData(pokemonDetailedData);

      setLoading(false);
    } catch (error) {
      setLoading(false);
      setError(error);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);
  //search Funcanility
  const handleSearch = useMemo(
    () =>
      debounce((value) => {
        setSearch(value);
      }, 100),
    []
  );

  const searchData = pokemonData.filter((curr) => {
    console.log(curr.name.toLowerCase().includes(search.toLowerCase()));
    console.log("nameee", curr.name.toLowerCase());
    return curr.name.toLowerCase().includes(search.toLowerCase());
  });

  console.log("this is seachrdata", searchData);

  console.log(" this isseach", search);
  if (loading) {
    return (
      <div>
        <h1 className=" text-black font-bold  text-center font-serif">
          Loading ......
        </h1>
      </div>
    );
  }
  if (error) {
    return (
      <div className=" text-black  mt-4 font-bold  text-center font-serif">
        {error.message}
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col items-center mt-10 ">
        <h1 className="flex items-center justify-center gap-4 text-4xl font-extrabold text-orange-500 tracking-wide text-center mb-6 drop-shadow-md">
          <img
            src={pickachu}
            alt="Pikachu"
            className="w-12 h-12 object-contain drop-shadow-sm"
          />
          Let's Catch Pokémon!
        </h1>

        <input
          type="text"
          placeholder="🔍 Search Pokémon..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-72 sm:w-80 px-4 py-2 text-sm rounded-full border border-orange-300 focus:ring-2 focus:ring-orange-400 shadow-md bg-white placeholder-orange-300 text-gray-800 font-medium transition-all duration-300 outline-none"
        />

        <div className="grid grid-cols-5 gap-5 ">
          {searchData.length > 0 ? (
            searchData &&
            searchData.map((currPokemon) => {
              return (
                <PokemonCard key={currPokemon.id} pokemonData={currPokemon} />
              );
            })
          ) : (
            <div className="col-span-5 flex flex-col items-center justify-center mt-14 bg-gradient-to-br from-yellow-50 via-white to-orange-50 border border-yellow-300 rounded-2xl shadow-xl px-8 py-10 relative overflow-hidden">
              {/* Background glow or shine */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-300 rounded-full blur-2xl opacity-20"></div>
              <div className="absolute bottom-0 right-0 w-28 h-28 bg-orange-400 rounded-full blur-xl opacity-10"></div>

              {/* Icon */}
              <div className="text-5xl mb-4 animate-bounce text-orange-400">
                🕵️‍♂️
              </div>

              {/* Heading */}
              <h2 className="text-orange-600 text-xl font-extrabold tracking-wide mb-1">
                No Pokémon Found
              </h2>

              {/* Description */}
              <p className="text-sm text-orange-500 text-center">
                Hmm... We couldn't find any Pokémon matching your search.
              </p>
              <p className="text-xs text-orange-400 mt-1">
                Double-check the name or try a new one!
              </p>
            </div>
          )}
        </div>
      </div>``
    </>
  );
}

export default App;
