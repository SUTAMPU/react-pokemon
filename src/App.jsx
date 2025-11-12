import Header from './Header.jsx'
import List from './List.jsx'
import Footer from './Footer.jsx'
import pokemon from './assets/larvitar.avif'

function App() {

  const data = [
    {id: 1, name: "National №", text: "0246"},
    {id: 2, name: "Type", text: ""},
    {id: 3, name: "Species", text: "Rock Skin Pokémon"},
    {id: 4, name: "Height", text: "0.6 m (2′00″)"},
    {id: 5, name: "Weight", text: "72.0 kg (158.7 lbs)"},
    {id: 6, name: "Abilities", text: "1. Guts \n Sand Veil (hidden ability)"},
    {id: 7, name: "Local №", text: "0244 (Gold/Silver/Crystal) \n 0249 (HeartGold/SoulSilver) \n 0292 (Black 2/White 2) \n 0102 (X/Y — Mountain Kalos) \n 0247 (U.Sun/U.Moon — Alola dex) \n 0383 (Sword/Shield) \n 0316 (Scarlet/Violet) \n 0206 (Legends: Z-A) \n 0139 (The Crown Tundra)"}
  ]

  const training = [
    {id: 8, name: "EV yield", text: "1 Attack"}, 
    {id: 9, name: "Catch rate", text: "45 (5.9% with PokéBall, full HP)"}, 
    {id: 10, name: "Base Friendship", text: "35 (lower than normal)"}, 
    {id: 11, name: "Base Exp.", text: "60"}, 
    {id: 12, name: "Growth Rate", text: "Slow"}];

  const breeding = [
    {id: 13, name: "Egg Groups", text: "Monster"}, 
    {id: 14, name: "Gender", text: "50% male, 50% female"}, 
    {id: 15, name: "Egg cycles", text: "40 (10,024–10,280 steps)"}];

  return(
    <div className='home'>

      <div className='container'>

        <Header />

        <div className='section-start'>
        <p><i>Larvitar</i> is a <span style={{color: "#ba6"}}>Rock</span>/<span style={{color: "#db5"}}>Ground</span> type Pokémon introduced in Generation 2.</p>
        </div>

        <div className='section-info'>
          <div className='left'>
            <img src={pokemon} alt="larvitar"></img>
            <a href='https://pokemondb.net/artwork/larvitar'>Additional artwork</a>
          </div>
          <div className='mid'>
            {data.length > 0 && <List items={data} category="Pokédex data"/>}
          </div>
          <div className='right'>
            {training.length > 0 && <List items={training} category="Training"/>}
            {breeding.length > 0 && <List items={breeding} category="Breeding"/>}
          </div>
        </div>

        <Footer />

      </div>

    </div>
  );
}

export default App
