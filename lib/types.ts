export type ScreenId =
  | 'splash'
  | 'login'
  | 'register'
  | 'otp'
  | 'guest'
  | 'guest-bioskop'
  | 'home'
  | 'home-bioskop'
  | 'detail'
  | 'seats'
  | 'payment'
  | 'ticket'
  | 'tickets'
  | 'notifications'
  | 'profile';

export type MovieStatus = 'now' | 'coming';

export interface Movie {
  id: number;
  title: string;
  genre: string[];
  rating: number;
  duration: string;
  director?: string;
  ageRating?: string;
  watchlistCount?: number;
  synopsis: string;
  poster: string;
  banner: string;
  status: MovieStatus;
  cinemas: string[];
  featured?: boolean;
}

export interface Cinema {
  id: number;
  name: string;
  address: string;
  brand: string;
  city: string;
  defaultFavorite?: boolean;
}

export interface User {
  name: string;
  phone?: string;
  email: string;
}

export interface Transaction {
  id: string;
  movie: string;
  poster: string;
  cinema: string;
  studio?: string;
  ticketCount: number;
  date?: string;
  time?: string;
  dateTime: string;
  seats?: string[];
  total?: number;
  type: 'film' | 'makanan' | 'event';
  status: 'active' | 'past';
  step?: number;
}

export type NotificationType = 'promo' | 'ticket' | 'payment' | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  time: string;
  read: boolean;
  action: 'home' | 'tickets' | 'detail';
  movieId?: number;
}

export interface PromoBogo {
  type: 'bogo';
  title: string;
  subtitle: string;
  movie: string;
}

export interface PromoDana {
  type: 'dana';
  brand: string;
  title: string;
  subtitle: string;
}

export type Promo = PromoBogo | PromoDana;

export interface TicketStatusStep {
  id: number;
  label: string;
  icon: 'clock' | 'rp' | 'ticket' | 'qr';
}

export interface FormattedDate {
  day: string;
  date: number;
  month: string;
  full: string;
}

export type MovieFilter = 'all' | 'XXI' | 'Cinépolis' | 'watchlist';
export type TicketTab = 'aktif' | 'transaksi';
export type TicketFilter = 'film' | 'makanan' | 'event';
export type DetailTab = 'sinopsis' | 'jadwal';
