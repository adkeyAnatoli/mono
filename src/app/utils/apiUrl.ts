import type { IGame, IOffer, IPayments, IProviders } from '@/app/interfaces/mainInterfaces';

export function apiGameImageUrl(game: Pick<IGame, 'image_bucket'>): string {
  return game.image_bucket ?? '';
}

export function apiOfferLogoUrl(
  offer: Pick<IOffer, 'logo_light_bucket'>
): string {
  return offer.logo_light_bucket ?? '';
}

export function apiPaymentImageUrl(
  payment: Pick<IPayments, 'image_bucket'>
): string {
  return payment.image_bucket ?? '';
}

export function apiProviderImageUrl(
  provider: Pick<IProviders, 'image_bucket'>
): string {
  return provider.image_bucket ?? '';
}
