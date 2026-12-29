import { IGame } from './mainInterfaces';

export interface ITopGamesSectionProps {
  data: IGame[];
}

export interface ITopGameProps {
  game: IGame;
  id: number;
  className?: string;
  playLabel?: string;
}
