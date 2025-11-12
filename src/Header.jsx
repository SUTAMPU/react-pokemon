function Header() {
    return(
        <header>
            <div className="nav-container">
                <h1>Larvitar</h1>
                <nav className="nav-list-pokemon">
                    <a href="https://pokemondb.net/pokedex/suicune">◂ #0245 Suicune</a>
                    <a href="https://pokemondb.net/pokedex/pupitar">#0247 Pupitar ▸</a>
                </nav>
                <nav className="nav-list-container">
                    <p>Contents</p>
                    <a href="https://pokemondb.net/pokedex/larvitar#dex-basics">Info</a>
                    <a href="https://pokemondb.net/pokedex/larvitar#dex-stats">Base stats</a>
                    <a href="https://pokemondb.net/pokedex/larvitar#dex-evolution">Evolution chart</a>
                    <a href="https://pokemondb.net/pokedex/larvitar#dex-flavor">Pokédex entries</a>
                    <a href="https://pokemondb.net/pokedex/larvitar#dex-moves">Moves learned</a>

                    <a href="https://pokemondb.net/pokedex/larvitar#dex-sprites">Sprites</a>
                    <a href="https://pokemondb.net/pokedex/larvitar#dex-locations">Locations</a>
                    <a href="https://pokemondb.net/pokedex/larvitar#dex-lang">Language</a>
                </nav>
            </div>
        </header>
    );
}

export default Header