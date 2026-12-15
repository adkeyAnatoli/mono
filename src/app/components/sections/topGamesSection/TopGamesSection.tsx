'use client';
import React, { useEffect, useState } from 'react';
import style from './topGamesSection.module.css';
import TopGameBlock from './TopGameBlock';
import Button from '../../buttons/ButtonLink';
import { useOffers } from '@/src/app/context/OffersContext';
import { IGame } from '@/src/app/interfaces/mainInterfaces';

const TopGamesSection: React.FC = () => {
  const { firstOffer } = useOffers();
  const [games, setGames] = useState<IGame[]>([]);

  useEffect(() => {
    let cancelled = false;

    fetch('/api/website/get-games/gambling?view=vertical')
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        setGames(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancelled) setGames([]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const visibleGames = games.slice(0, 12);
  if (visibleGames.length === 0) return null;

  return (
    <section id="games" className={style.section}>
      <div className="container wrapper">
        <h2 className="title-black">Meilleurs jeux</h2>
        <div className={style.games}>
          {visibleGames.map((game, index) => (
            <TopGameBlock
              key={game.id}
              game={game}
              link={firstOffer?.link ?? ''}
              id={firstOffer?.id ?? 0}
              className={index >= 10 ? style.hideOnDesktop : undefined}
            />
          ))}
        </div>
        {firstOffer ? (
          <Button
            text="Tous les jeux"
            id={firstOffer.id}
            link={firstOffer.link}
            classes={`${style.button} button-primary`}
          />
        ) : null}
      </div>
    </section>
  );
};

export default TopGamesSection;
