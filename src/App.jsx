import React, { useState } from 'react'
import RecipieCard from './RecipieCard'
import biryani from './images/biryani.jpg'
import halwapuri from "./images/halwapuri.webp"
import nihari from "./images/nihari.jpg"

const recipies = [
  {id:1 , name:"Biryaani" , ingredients:"Chawal,Maslay,Chicken",image:biryani},
  {id:2 , name:"Halwa puri" , ingredients:"Maida,Sooji,Ghee",image:halwapuri},
  {id:3 , name:"Nihari" , ingredients:"Beef,Masla,Adrek",image:nihari }
]

function App() {
  const [search, setSearch] = useState("");

  const filteredRecipies = recipies.filter((recipie) => (
    recipie.name.toLowerCase().includes(search.toLowerCase())
  ));
  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search Recipies..."
        className="p-2 rounded-lg border border-gray-400 w-full mb-4"
      />

      <div className="w-full h-screen bg-pink-100 p-6">
        <h1 className="text-center text-3xl tracking-wide">
          <b>My Recipie App</b>
        </h1>
        <div className='grid grid-cols-3 gap-4"'>
          {filteredRecipies.length === 0 ? (
            <p>Recipie not found</p>
          ) : (
            filteredRecipies.map((recipie) => (
              <RecipieCard
                key={recipie.id}
                name={recipie.name}
                ingredients={recipie.ingredients}
                image={recipie.image}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App
