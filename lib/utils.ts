import {
  CINEMAS,
  MOVIES,
  ROWS,
  SAMPLE_TRANSACTIONS,
  SEAT_PRICE,
  SEATS_PER_ROW,
  SERVICE_FEE,
} from './data';
import type { Cinema, FormattedDate, Movie, MovieFilter, TicketFilter, Transaction } from './types';

export function toLocalDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultSelectedDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return toLocalDateISO(d);
}

export function parseLocalDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function generateOccupiedSeats(): Set<string> {
  const occupied = new Set<string>();
  ['A', 'B'].forEach((row) => {
    for (let i = 1; i <= SEATS_PER_ROW; i++) {
      if (Math.random() < 0.75) occupied.add(`${row}${i}`);
    }
  });
  const extra = Math.floor(Math.random() * 8) + 4;
  let added = 0;
  while (added < extra) {
    const row = ROWS[Math.floor(Math.random() * ROWS.length)];
    const seat = Math.floor(Math.random() * SEATS_PER_ROW) + 1;
    const id = `${row}${seat}`;
    if (!occupied.has(id)) {
      occupied.add(id);
      added++;
    }
  }
  return occupied;
}

export function formatPrice(amount: number): string {
  return 'Rp ' + amount.toLocaleString('id-ID');
}

export function formatPriceCompact(amount: number): string {
  return 'Rp' + amount.toLocaleString('id-ID');
}

export function formatMovieScore(rating: number): string {
  return (rating * 2).toFixed(1);
}

export function getOrderTotal(selectedSeats: string[]): number {
  return selectedSeats.length * SEAT_PRICE + SERVICE_FEE;
}

export function formatDate(date: Date): FormattedDate {
  const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return {
    day: days[date.getDay()],
    date: date.getDate(),
    month: months[date.getMonth()],
    full: date.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
  };
}

export function formatDurationLabel(duration: string): string {
  const match = duration.match(/(\d+)/);
  if (!match) return duration;
  const mins = parseInt(match[1], 10);
  const hours = Math.floor(mins / 60);
  const remain = mins % 60;
  if (hours === 0) return `${remain} Menit`;
  if (remain === 0) return `${hours} Jam`;
  return `${hours} Jam ${remain} Menit`;
}

export function formatBookingDayLabel(date: Date, index: number): string {
  if (index === 0) return 'HARI INI';
  const days = ['MIN', 'SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB'];
  return days[date.getDay()];
}

export function getCinemaShowtimes(cinemaId: number): string[] {
  const pool = ['10.30', '11.45', '13.00', '14.25', '16.00', '17.30', '19.00', '20.15'];
  const start = cinemaId % 5;
  return pool.slice(start, start + 3);
}

export function getCinemasByCity(city: string): Cinema[] {
  return CINEMAS.filter((c) => c.city === city);
}

export function isFavoriteCinema(id: number, favoriteCinemas: number[]): boolean {
  return favoriteCinemas.includes(id);
}

export function getSortedCinemas(
  city: string,
  searchQuery: string,
  favoriteCinemas: number[],
): Cinema[] {
  let cinemas = getCinemasByCity(city);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    cinemas = cinemas.filter(
      (c) => c.name.toLowerCase().includes(q) || c.address.toLowerCase().includes(q),
    );
  }
  return cinemas.sort((a, b) => {
    const aFav = isFavoriteCinema(a.id, favoriteCinemas) ? 0 : 1;
    const bFav = isFavoriteCinema(b.id, favoriteCinemas) ? 0 : 1;
    return aFav - bFav || a.name.localeCompare(b.name);
  });
}

export function getFilteredMovies(
  filter: MovieFilter,
  searchQuery: string,
  watchlist: number[],
): Movie[] {
  let movies = MOVIES.filter((m) => m.status === 'now');

  if (filter === 'watchlist') {
    movies = movies.filter((m) => watchlist.includes(m.id));
  } else if (filter !== 'all') {
    movies = movies.filter((m) => m.cinemas && m.cinemas.includes(filter));
  }

  const query = searchQuery.toLowerCase();
  if (query) {
    movies = movies.filter((m) => m.title.toLowerCase().includes(query));
  }

  return movies;
}

export function getAllTransactions(transactions: Transaction[]): Transaction[] {
  const userIds = new Set(transactions.map((t) => t.id));
  const samples = SAMPLE_TRANSACTIONS.filter((s) => !userIds.has(s.id));
  return [...transactions, ...samples];
}

export function getFilteredTransactions(
  transactions: Transaction[],
  ticketFilter: TicketFilter,
  onlyActive: boolean,
  searchQuery: string,
): Transaction[] {
  let items = getAllTransactions(transactions).filter((t) => t.type === ticketFilter);
  if (onlyActive) items = items.filter((t) => t.status === 'active');

  const query = searchQuery.toLowerCase();
  if (query) {
    items = items.filter(
      (t) =>
        t.movie.toLowerCase().includes(query) || t.cinema.toLowerCase().includes(query),
    );
  }
  return items;
}

export function getBookingDates(count = 7): Date[] {
  const dates: Date[] = [];
  for (let i = 0; i < count; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    dates.push(d);
  }
  return dates;
}

export function formatPaymentTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')} : ${String(s).padStart(2, '0')}`;
}

export function generateQRPattern(): boolean[] {
  const size = 21;
  const pattern: boolean[] = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const isCorner =
        (x < 7 && y < 7) || (x > size - 8 && y < 7) || (x < 7 && y > size - 8);
      const isCornerRing =
        isCorner &&
        (x === 0 ||
          x === 6 ||
          y === 0 ||
          y === 6 ||
          (x > size - 8 && (x === size - 7 || x === size - 1)) ||
          (y > size - 8 && (y === size - 7 || y === size - 1)));
      const isCornerInner = isCorner && x >= 2 && x <= 4 && y >= 2 && y <= 4;
      const isCornerInner2 =
        isCorner && x >= size - 5 && x <= size - 3 && y >= 2 && y <= 4;
      const isCornerInner3 =
        isCorner && x >= 2 && x <= 4 && y >= size - 5 && y <= size - 3;
      const filled =
        isCornerRing ||
        isCornerInner ||
        isCornerInner2 ||
        isCornerInner3 ||
        Math.random() > 0.55;
      pattern.push(filled);
    }
  }
  return pattern;
}

export function initFavoriteCinemas(favoriteCinemas: number[]): number[] {
  if (favoriteCinemas.length > 0) return favoriteCinemas;
  return CINEMAS.filter((c) => c.defaultFavorite).map((c) => c.id);
}
