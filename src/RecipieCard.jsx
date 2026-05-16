import { useState } from 'react';


function RecipieCard({name,ingredients,image}) {

  return (
    <div className=" bg-pink-400 m-4 rounded-lg cursor-pointer hover:scale-105   ">
      <img
        src={image}
        alt={name}
        className=" object-contain rounded-lg w-full h-64   "
      />
      <h2 className="text-xl font-bold text-white">Dish = {name}</h2>
      <p className='text-white mt-1'>Ingredients = {ingredients}</p>
    </div>
  );
}

export default RecipieCard
