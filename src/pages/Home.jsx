import React from 'react';
import HeroSection from '../components/home/HeroSection';
import MovieRow from '../components/home/MovieRow';
import GenreGrid from '../components/home/GenreGrid';
import Recommendations from '../components/home/Recommendations';
import {
  getTrending,
  getTopRated,
  getPopular,
  getUpcoming,
  getNowPlaying,
} from '../services/tmdb';

export default function Home() {
  return (
    <main>
      <HeroSection />

      <MovieRow
        title="Trending This Week"
        emoji="🔥"
        fetchFn={() => getTrending('week')}
        viewAllLink="/explore?sort=popularity.desc"
      />

      <MovieRow
        title="Top Rated Movies"
        emoji="⭐"
        fetchFn={() => getTopRated()}
        viewAllLink="/explore?sort=vote_average.desc"
      />

      <GenreGrid />

      <MovieRow
        title="Upcoming Movies"
        emoji="🗓️"
        fetchFn={() => getUpcoming()}
        viewAllLink="/explore?sort=primary_release_date.desc"
      />

      <MovieRow
        title="Now Playing"
        emoji="🎦"
        fetchFn={() => getNowPlaying()}
        viewAllLink="/explore"
      />

      <Recommendations />
    </main>
  );
}
