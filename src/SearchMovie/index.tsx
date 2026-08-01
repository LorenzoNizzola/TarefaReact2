import { useState,useEffect } from 'react';
import movieData from "../filmes.json"
import { TableElement } from '../TableElement';

export function SearchMovie()
{
  const[searchMovie, setSearchMovie] = useState('');
  const[filteredMovie, setFilteredMovie] = useState(movieData);
  
  useEffect(() => {
    const results = movieData.filter(movie =>
      movie.nome.toLowerCase().includes(searchMovie.toLowerCase())
    );
    setFilteredMovie(results);
  }, [searchMovie]);

  return (
    <div className='container'>
      <input  type="text" placeholder="Nome do Filme" 
              value={searchMovie} 
              onChange={(e) => setSearchMovie(e.target.value)} 
              className='searchBar'/>

      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Imagem</th>
            <th>Nome</th>
            <th>Gênero</th>
          </tr>
        </thead>
        <tbody>
          {
            filteredMovie.map((movie) => (
                    <TableElement key={movie.id} id={movie.id} nome={movie.nome} genero={movie.genero} imagem={movie.imagem}/>
              ))
          }
        </tbody>
      </table>

      {filteredMovie.length === 0 && <p>Nenhum resultado encontrado</p>}
    </div>
  );
}