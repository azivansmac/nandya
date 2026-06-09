'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { CINEMAS, DEFAULT_NOTIFICATIONS, MOVIES, PAYMENT_TIMER_START, PROMOS } from '@/lib/data';
import type {
  DetailTab,
  Movie,
  MovieFilter,
  Notification,
  ScreenId,
  TicketFilter,
  TicketTab,
  Transaction,
  User,
} from '@/lib/types';
import {
  formatDate,
  generateOccupiedSeats,
  generateQRPattern,
  getDefaultSelectedDate,
  getOrderTotal,
  initFavoriteCinemas,
  parseLocalDate,
} from '@/lib/utils';

interface AppContextValue {
  currentScreen: ScreenId;
  user: User | null;
  currentMovie: Movie | null;
  selectedCinema: number | null;
  selectedDate: string | null;
  selectedTime: string | null;
  selectedSeats: string[];
  occupiedSeats: Set<string>;
  promoIndex: number;
  guestFilter: MovieFilter;
  homeFilter: MovieFilter;
  previousScreen: ScreenId;
  selectedCity: string;
  bioskopTipDismissed: boolean;
  homeBioskopTipDismissed: boolean;
  favoriteCinemas: number[];
  watchlist: number[];
  homePromoIndex: number;
  ticketTab: TicketTab;
  ticketFilter: TicketFilter;
  transactions: Transaction[];
  notifications: Notification[];
  detailTab: DetailTab;
  guestSearch: string;
  homeSearch: string;
  homeBioskopSearch: string;
  scheduleCinemaSearch: string;
  ticketSearch: string;
  locationDropdownOpen: boolean;
  passwordVisible: boolean;
  paymentTimerSeconds: number;
  ticketView: Transaction | null;
  qrPattern: boolean[];
  unreadNotifCount: number;

  navigateTo: (screenId: ScreenId) => void;
  goBack: () => void;
  handleNavigation: (target: ScreenId) => void;
  isLoggedIn: () => boolean;
  requireLogin: () => boolean;
  openMovieDetail: (movieId: number) => void;
  toggleSeat: (seatId: string) => void;
  login: (phone: string) => void;
  register: (name: string, email: string) => void;
  verifyOtp: () => void;
  logout: () => void;
  toggleWatchlist: () => void;
  toggleFavoriteCinema: (id: number) => void;
  selectCity: (city: string) => void;
  setGuestFilter: (filter: MovieFilter) => void;
  setHomeFilter: (filter: MovieFilter) => void;
  setDetailTab: (tab: DetailTab) => void;
  selectBookingDate: (date: string) => void;
  selectShowtime: (cinemaId: number, time: string) => void;
  buyTicket: () => void;
  confirmSeats: () => void;
  payNow: () => void;
  setPromoSlide: (index: number) => void;
  setHomePromoSlide: (index: number) => void;
  setTicketTab: (tab: TicketTab) => void;
  setTicketFilter: (filter: TicketFilter) => void;
  dismissBioskopTip: () => void;
  dismissHomeBioskopTip: () => void;
  openNotifications: () => void;
  markAllNotificationsRead: () => void;
  handleNotificationAction: (notif: Notification) => void;
  openExistingTicket: (ticket: Transaction) => void;
  goBackFromDetail: () => void;
  goBackToDetail: () => void;
  handleGuestTab: (tab: string) => void;
  handleHomeTab: (tab: string) => void;
  handleTicketBack: () => void;
  setGuestSearch: (q: string) => void;
  setHomeSearch: (q: string) => void;
  setHomeBioskopSearch: (q: string) => void;
  setScheduleCinemaSearch: (q: string) => void;
  setTicketSearch: (q: string) => void;
  setLocationDropdownOpen: (open: boolean) => void;
  togglePasswordVisible: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash');
  const [user, setUser] = useState<User | null>(null);
  const [currentMovie, setCurrentMovie] = useState<Movie | null>(null);
  const [selectedCinema, setSelectedCinema] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [occupiedSeats, setOccupiedSeats] = useState<Set<string>>(() => new Set());
  const [promoIndex, setPromoIndex] = useState(0);
  const [guestFilter, setGuestFilterState] = useState<MovieFilter>('all');
  const [homeFilter, setHomeFilterState] = useState<MovieFilter>('all');
  const [previousScreen, setPreviousScreen] = useState<ScreenId>('guest');
  const [selectedCity, setSelectedCity] = useState('Semarang');
  const [bioskopTipDismissed, setBioskopTipDismissed] = useState(false);
  const [homeBioskopTipDismissed, setHomeBioskopTipDismissed] = useState(false);
  const [favoriteCinemas, setFavoriteCinemas] = useState<number[]>([]);
  const [watchlist, setWatchlist] = useState<number[]>([]);
  const [homePromoIndex, setHomePromoIndex] = useState(0);
  const [ticketTab, setTicketTabState] = useState<TicketTab>('aktif');
  const [ticketFilter, setTicketFilterState] = useState<TicketFilter>('film');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [detailTab, setDetailTabState] = useState<DetailTab>('jadwal');
  const [guestSearch, setGuestSearch] = useState('');
  const [homeSearch, setHomeSearch] = useState('');
  const [homeBioskopSearch, setHomeBioskopSearch] = useState('');
  const [scheduleCinemaSearch, setScheduleCinemaSearch] = useState('');
  const [ticketSearch, setTicketSearch] = useState('');
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [paymentTimerSeconds, setPaymentTimerSeconds] = useState(PAYMENT_TIMER_START);
  const [ticketView, setTicketView] = useState<Transaction | null>(null);
  const [qrPattern, setQrPattern] = useState<boolean[]>([]);

  const previousScreenRef = useRef(previousScreen);
  previousScreenRef.current = previousScreen;

  const isLoggedIn = useCallback(() => user !== null, [user]);

  const navigateTo = useCallback((screenId: ScreenId) => {
    setCurrentScreen((prev) => {
      if (prev !== 'splash') {
        setPreviousScreen(prev);
      }
      return screenId;
    });
  }, []);

  const initNotificationsState = useCallback(() => {
    setNotifications((prev) =>
      prev.length === 0 ? DEFAULT_NOTIFICATIONS.map((n) => ({ ...n })) : prev,
    );
  }, []);

  const initFavorites = useCallback(() => {
    setFavoriteCinemas((prev) => initFavoriteCinemas(prev));
  }, []);

  const requireLogin = useCallback(() => {
    if (!user) {
      navigateTo('login');
      return false;
    }
    return true;
  }, [user, navigateTo]);

  const goBackFromDetail = useCallback(() => {
    navigateTo(user ? 'home' : 'guest');
  }, [user, navigateTo]);

  const goBackToDetail = useCallback(() => {
    if (!currentMovie) {
      navigateTo(user ? 'home' : 'guest');
      return;
    }
    navigateTo('detail');
  }, [currentMovie, user, navigateTo]);

  const prepareScreen = useCallback(
    (screenId: ScreenId): boolean => {
      if (screenId === 'detail') {
        goBackToDetail();
        return false;
      }
      return true;
    },
    [goBackToDetail],
  );

  const handleNavigation = useCallback(
    (target: ScreenId) => {
      if (prepareScreen(target)) {
        navigateTo(target);
      }
    },
    [prepareScreen, navigateTo],
  );

  const goBack = useCallback(() => {
    const prev = previousScreenRef.current;
    if (!prev || prev === 'splash') {
      navigateTo(user ? 'home' : 'guest');
      return;
    }
    if (prepareScreen(prev)) {
      navigateTo(prev);
    }
  }, [user, navigateTo, prepareScreen]);

  const openMovieDetail = useCallback(
    (movieId: number) => {
      const movie = MOVIES.find((m) => m.id === movieId);
      if (!movie) return;
      setCurrentMovie(movie);
      setSelectedCinema(null);
      setSelectedTime(null);
      navigateTo('detail');
    },
    [navigateTo],
  );

  const toggleSeat = useCallback((seatId: string) => {
    setSelectedSeats((prev) => {
      const idx = prev.indexOf(seatId);
      if (idx >= 0) return prev.filter((s) => s !== seatId);
      if (prev.length < 6) return [...prev, seatId];
      return prev;
    });
  }, []);

  const login = useCallback(
    (phone: string) => {
      setUser({
        name: 'Pengguna',
        phone,
        email: phone ? `+62${phone.replace(/^0/, '')}@bigmovies.app` : 'user@bigmovies.app',
      });
      initFavorites();
      initNotificationsState();
      navigateTo('home');
    },
    [initFavorites, initNotificationsState, navigateTo],
  );

  const register = useCallback((name: string, email: string) => {
    setUser({ name, email });
    navigateTo('otp');
  }, [navigateTo]);

  const verifyOtp = useCallback(() => {
    initFavorites();
    initNotificationsState();
    navigateTo('home');
  }, [initFavorites, initNotificationsState, navigateTo]);

  const logout = useCallback(() => {
    setUser(null);
    setTransactions([]);
    setNotifications([]);
    navigateTo('guest');
  }, [navigateTo]);

  const toggleWatchlist = useCallback(() => {
    if (!requireLogin() || !currentMovie) return;
    setWatchlist((prev) => {
      const idx = prev.indexOf(currentMovie.id);
      if (idx >= 0) return prev.filter((id) => id !== currentMovie.id);
      return [...prev, currentMovie.id];
    });
  }, [requireLogin, currentMovie]);

  const toggleFavoriteCinema = useCallback((id: number) => {
    setFavoriteCinemas((prev) => {
      const idx = prev.indexOf(id);
      if (idx >= 0) return prev.filter((cId) => cId !== id);
      return [...prev, id];
    });
  }, []);

  const selectCity = useCallback((city: string) => {
    setSelectedCity(city);
    setLocationDropdownOpen(false);
  }, []);

  const setGuestFilter = useCallback(
    (filter: MovieFilter) => {
      if (filter === 'watchlist' && !user) {
        navigateTo('login');
        return;
      }
      setGuestFilterState(filter);
    },
    [user, navigateTo],
  );

  const setHomeFilter = useCallback(
    (filter: MovieFilter) => {
      if (filter === 'watchlist' && !user) {
        navigateTo('login');
        return;
      }
      setHomeFilterState(filter);
    },
    [user, navigateTo],
  );

  const selectBookingDate = useCallback((date: string) => {
    setSelectedDate(date);
    setSelectedTime(null);
    setSelectedCinema(null);
  }, []);

  const selectShowtime = useCallback((cinemaId: number, time: string) => {
    setSelectedCinema(cinemaId);
    setSelectedTime(time);
  }, []);

  const buyTicket = useCallback(() => {
    if (!requireLogin()) return;
    if (!(selectedCinema && selectedDate && selectedTime)) return;
    setSelectedSeats([]);
    setOccupiedSeats(generateOccupiedSeats());
    navigateTo('seats');
  }, [requireLogin, selectedCinema, selectedDate, selectedTime, navigateTo]);

  const confirmSeats = useCallback(() => {
    setPaymentTimerSeconds(PAYMENT_TIMER_START);
    navigateTo('payment');
  }, [navigateTo]);

  const payNow = useCallback(() => {
    if (!currentMovie || !selectedCinema || !selectedDate || !selectedTime) return;
    const cinema = CINEMAS.find((c) => c.id === selectedCinema);
    if (!cinema) return;

    const dateObj = parseLocalDate(selectedDate);
    const ticketId = 'CB-' + Date.now().toString(36).toUpperCase();
    const total = getOrderTotal(selectedSeats);
    setQrPattern(generateQRPattern());

    const ticket: Transaction = {
      id: ticketId,
      movie: currentMovie.title.toUpperCase(),
      poster: currentMovie.poster,
      cinema: cinema.name,
      studio: 'STUDIO 1',
      ticketCount: selectedSeats.length,
      dateTime: `${formatDate(dateObj).full}, ${selectedTime}`,
      date: formatDate(dateObj).full,
      time: selectedTime,
      seats: [...selectedSeats],
      total,
      type: 'film',
      status: 'active',
      step: 4,
    };
    setTicketView(ticket);
    setTransactions((prev) => [ticket, ...prev]);
    setNotifications((prev) => [
      {
        id: 'notif-' + Date.now(),
        type: 'payment',
        title: 'Pembayaran berhasil',
        body: `Tiket ${currentMovie.title.toUpperCase()} di ${cinema.name} telah dikonfirmasi. Lihat e-ticket Anda sekarang.`,
        time: 'Baru saja',
        read: false,
        action: 'tickets',
      },
      ...prev,
    ]);
    navigateTo('ticket');
  }, [currentMovie, selectedCinema, selectedDate, selectedTime, selectedSeats, navigateTo]);

  const setPromoSlide = useCallback((index: number) => {
    setPromoIndex(index % PROMOS.length);
  }, []);

  const setHomePromoSlide = useCallback((index: number) => {
    setHomePromoIndex(index % PROMOS.length);
  }, []);

  const openExistingTicket = useCallback(
    (ticket: Transaction) => {
      setTicketView(ticket);
      setQrPattern(generateQRPattern());
      navigateTo('ticket');
    },
    [navigateTo],
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const handleNotificationAction = useCallback(
    (notif: Notification) => {
      markNotificationRead(notif.id);
      switch (notif.action) {
        case 'tickets':
          setTicketTabState('aktif');
          navigateTo('tickets');
          break;
        case 'detail':
          if (notif.movieId) openMovieDetail(notif.movieId);
          break;
        case 'home':
        default:
          navigateTo('home');
          break;
      }
    },
    [markNotificationRead, navigateTo, openMovieDetail],
  );

  const openNotifications = useCallback(() => {
    if (!requireLogin()) return;
    initNotificationsState();
    navigateTo('notifications');
  }, [requireLogin, initNotificationsState, navigateTo]);

  const handleGuestTab = useCallback(
    (tab: string) => {
      if (tab === 'beranda') navigateTo('guest');
      else if (tab === 'bioskop') navigateTo('guest-bioskop');
      else if (tab === 'tiket') {
        if (!requireLogin()) return;
        navigateTo('tickets');
      }
    },
    [navigateTo, requireLogin],
  );

  const handleHomeTab = useCallback(
    (tab: string) => {
      if (tab === 'beranda') navigateTo('home');
      else if (tab === 'bioskop') navigateTo('home-bioskop');
      else if (tab === 'tiket') navigateTo('tickets');
    },
    [navigateTo],
  );

  const handleTicketBack = useCallback(() => {
    if (previousScreenRef.current === 'payment') {
      navigateTo('home');
      return;
    }
    navigateTo('tickets');
  }, [navigateTo]);

  const unreadNotifCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  // Client-only state (avoids SSR hydration mismatch from Math.random / Date)
  useEffect(() => {
    setSelectedDate(getDefaultSelectedDate());
    setOccupiedSeats(generateOccupiedSeats());
  }, []);

  // Splash → guest after 2s
  useEffect(() => {
    const timer = setTimeout(() => navigateTo('guest'), 2000);
    return () => clearTimeout(timer);
  }, [navigateTo]);

  // Payment timer
  useEffect(() => {
    if (currentScreen !== 'payment') return;
    setPaymentTimerSeconds(PAYMENT_TIMER_START);
    const interval = setInterval(() => {
      setPaymentTimerSeconds((s) => {
        if (s <= 0) {
          clearInterval(interval);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [currentScreen]);

  // Guest promo autoplay
  useEffect(() => {
    if (currentScreen !== 'guest') return;
    const interval = setInterval(() => {
      setPromoIndex((i) => (i + 1) % PROMOS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [currentScreen]);

  // Home promo autoplay
  useEffect(() => {
    if (currentScreen !== 'home') return;
    const interval = setInterval(() => {
      setHomePromoIndex((i) => (i + 1) % PROMOS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [currentScreen]);

  const value: AppContextValue = {
    currentScreen,
    user,
    currentMovie,
    selectedCinema,
    selectedDate,
    selectedTime,
    selectedSeats,
    occupiedSeats,
    promoIndex,
    guestFilter,
    homeFilter,
    previousScreen,
    selectedCity,
    bioskopTipDismissed,
    homeBioskopTipDismissed,
    favoriteCinemas,
    watchlist,
    homePromoIndex,
    ticketTab,
    ticketFilter,
    transactions,
    notifications,
    detailTab,
    guestSearch,
    homeSearch,
    homeBioskopSearch,
    scheduleCinemaSearch,
    ticketSearch,
    locationDropdownOpen,
    passwordVisible,
    paymentTimerSeconds,
    ticketView,
    qrPattern,
    unreadNotifCount,
    navigateTo,
    goBack,
    handleNavigation,
    isLoggedIn,
    requireLogin,
    openMovieDetail,
    toggleSeat,
    login,
    register,
    verifyOtp,
    logout,
    toggleWatchlist,
    toggleFavoriteCinema,
    selectCity,
    setGuestFilter,
    setHomeFilter,
    setDetailTab: setDetailTabState,
    selectBookingDate,
    selectShowtime,
    buyTicket,
    confirmSeats,
    payNow,
    setPromoSlide,
    setHomePromoSlide,
    setTicketTab: setTicketTabState,
    setTicketFilter: setTicketFilterState,
    dismissBioskopTip: () => setBioskopTipDismissed(true),
    dismissHomeBioskopTip: () => setHomeBioskopTipDismissed(true),
    openNotifications,
    markAllNotificationsRead,
    handleNotificationAction,
    openExistingTicket,
    goBackFromDetail,
    goBackToDetail,
    handleGuestTab,
    handleHomeTab,
    handleTicketBack,
    setGuestSearch,
    setHomeSearch,
    setHomeBioskopSearch,
    setScheduleCinemaSearch,
    setTicketSearch,
    setLocationDropdownOpen,
    togglePasswordVisible: () => setPasswordVisible((v) => !v),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
