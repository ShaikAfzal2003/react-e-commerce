import React, { useState, useEffect } from 'react';
import Product from '../../components/Product/Product';
import './Home.css';

const Home = () => {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Using the provided Ditto data
    const dittoData = {
      "abilities": [
        {"ability": {"name": "limber"}, "is_hidden": false, "slot": 1},
        {"ability": {"name": "imposter"}, "is_hidden": true, "slot": 3}
      ],
      "base_experience": 101,
      "name": "ditto",
      "sprites": {
        "front_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/132.png"
      },
      "id": 132
    };

    // Transform data to include price for e-commerce functionality
    const productData = {
      id: dittoData.id,
      name: dittoData.name,
      base_experience: dittoData.base_experience,
      abilities: dittoData.abilities,
      image: dittoData.sprites?.front_default || 'https://via.placeholder.com/200',
      price: Math.floor(dittoData.base_experience * 0.5) // Price based on experience
    };

    setPokemon(productData);
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="loading">Loading amazing Pokémon...</div>;
  }

  return (
    <div className="home">
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>Welcome to PokéMart</h1>
            <p>Discover and collect amazing Pokémon companions!</p>
          </div>
        </div>
      </section>

      <section className="featured-products">
        <div className="container">
          <h2>Featured Pokémon</h2>
          <div className="products-grid">
            {pokemon && <Product product={pokemon} />}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <h2>About Our Store</h2>
          <p>
            PokéMart is your premier destination for discovering and collecting 
            unique Pokémon. Each Pokémon comes with detailed information about 
            their abilities and experience level.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
