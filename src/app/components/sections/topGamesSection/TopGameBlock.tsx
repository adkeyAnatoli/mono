import { ITopGameProps } from '@/src/app/interfaces/topGamesSectionInterface';
import Image from 'next/image';
import style from './topGamesSection.module.css';
import React from 'react';
import BlockLink from '../../blocksLink/BlockLink';
import { apiGameImageUrl } from '@/src/app/utils/apiUrl';

const TopGameBlock: React.FC<ITopGameProps> = ({
  game,
  link,
  id,
  className,
  playLabel = 'Play Now',
}) => {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
  const rootClass = [style.gameBlock, className].filter(Boolean).join(' ');

  const card = (
    <>
      <Image
        width={200}
        height={300}
        className={style.gameImage}
        sizes="(max-width: 760px) 160px, 200px"
        src={apiGameImageUrl(game)}
        alt={`${game.name} in ${siteName}`}
        title={`${game.name} in ${siteName}`}
      />
      <div className={style.gameGradientLayer}>
        <h3>{game.name}</h3>
        <p className={style.gameBlock_text}>{playLabel}</p>
      </div>
    </>
  );

  if (!id || !link) {
    return <div className={rootClass}>{card}</div>;
  }

  return (
    <BlockLink classes={rootClass} link={link} id={id}>
      {card}
    </BlockLink>
  );
};

export default TopGameBlock;
