import React, { useEffect, useRef, useState } from 'react';
import './TitleCards.css';
import { Link } from 'react-router-dom';

const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjYmRkZGM1ZGJlNjczODUzOWE1NGYxNWYwZDQzZDU2NCIsIm5iZiI6MTc1NjEzMjg1OS42MTY5OTk5LCJzdWIiOiI2OGFjNzVmYmQ3MzBiZDA0MmQ5ZGI1MTQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.MhSnEYottWbo-x2P0XuGVc3gsUjRzqKLdPB6Bhgtuls'
    }
  };

  const handleWheel = (event) => {
    event.preventDefault();
    if (cardsRef.current) {
      cardsRef.current.scrollLeft += event.deltaY;
    }
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`,
      options
    )
      .then(response => response.json())
      .then(response => {
        if (response.results) {
          setApiData(response.results);
        }
      })
      .catch(err => console.error(err));
  }, [category]);

  useEffect(() => {
    if (cardsRef.current) {
      const ref = cardsRef.current;
      ref.addEventListener('wheel', handleWheel);

      return () => {
        ref.removeEventListener('wheel', handleWheel);
      };
    }
  }, []);

  return (
    <div className='title-cards'>
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card) => (
          card.backdrop_path && (
            <Link to={`/player/${card.id}`} className="card" key={card.id}>
              <img src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`} alt={card.original_title} />
              <p>{card.original_title}</p>
            </Link>
          )
        ))}
      </div>
    </div>
  );
};

export default TitleCards;
