import type { IGame } from '@/app/interfaces/mainInterfaces';
import Image from 'next/image';
import style from './topGamesSection.module.css';
import React from 'react';
import BlockLink from '../../blocksLink/BlockLink';
import { apiGameImageUrl } from '@/app/utils/apiUrl';

type Props = {
  game: IGame;
  link: string;
  id: number;
};

const TopGameBlock: React.FC<Props> = ({ game, link, id }) => {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
  const src = apiGameImageUrl(game);
  const card = (
    <>
      {src ? (
        <Image
          width={200}
          height={300}
          className={style.gameImage}
          sizes="(max-width: 760px) 160px, 200px"
          src={src}
          alt={`${game.name} in ${siteName}`}
          title={`${game.name} in ${siteName}`}
        />
      ) : null}
      <div className={style.gameGradientLayer}>
        <h3>{game.name}</h3>
        <p className={style.gameBlock_text}>Play Now</p>
      </div>
    </>
  );

  if (!id || !link) {
    return <div className={style.gameBlock}>{card}</div>;
  }

  return (
    <BlockLink classes={style.gameBlock} link={link} id={id}>
      {card}
    </BlockLink>
  );
};

export default TopGameBlock;
