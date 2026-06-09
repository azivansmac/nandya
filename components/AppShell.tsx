'use client';

import { FormEvent, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { useApp } from '@/context/AppProvider';
import {
  CINEMAS,
  CITIES,
  PROMOS,
  ROWS,
  SEAT_PRICE,
  SEATS_PER_ROW,
  SERVICE_FEE,
  TICKET_STATUS_STEPS,
} from '@/lib/data';
import type { Notification, Promo, ScreenId, Transaction } from '@/lib/types';
import {
  formatBookingDayLabel,
  formatDate,
  formatDurationLabel,
  formatMovieScore,
  formatPaymentTimer,
  formatPrice,
  formatPriceCompact,
  getBookingDates,
  getCinemaShowtimes,
  getFilteredMovies,
  getFilteredTransactions,
  getOrderTotal,
  getSortedCinemas,
  isFavoriteCinema,
  parseLocalDate,
  toLocalDateISO,
} from '@/lib/utils';

function screenClass(current: ScreenId, id: ScreenId): string {
  return `screen${current === id ? ' active' : ''}`;
}

function NotifBadge() {
  const { unreadNotifCount } = useApp();
  return (
    <span className="notif-badge" hidden={unreadNotifCount === 0}>
      {unreadNotifCount > 9 ? '9+' : String(unreadNotifCount)}
    </span>
  );
}

function PromoSlides({ promo }: { promo: Promo }) {
  if (promo.type === 'dana') {
    return (
      <div className="promo-slide promo-slide--dana">
        <div className="promo-slide-content">
          <div className="promo-brand">{promo.brand}</div>
          <h4>{promo.title}</h4>
          <p>{promo.subtitle}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="promo-slide promo-slide--bogo">
      <div className="promo-slide-content">
        <h4>{promo.title}</h4>
        <p>{promo.movie}</p>
        <p>{promo.subtitle}</p>
      </div>
    </div>
  );
}

function PromoCarousel({
  id,
  index,
  onDotClick,
}: {
  id: string;
  index: number;
  onDotClick: (i: number) => void;
}) {
  return (
    <div className="promo-carousel" id={id}>
      <div
        className="promo-track"
        id={`${id}-track`}
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {PROMOS.map((p, i) => (
          <PromoSlides key={i} promo={p} />
        ))}
      </div>
      <div className="promo-dots" id={`${id}-dots`}>
        {PROMOS.map((_, i) => (
          <button
            key={i}
            className={`promo-dot${i === index ? ' active' : ''}`}
            type="button"
            onClick={() => onDotClick(i)}
          />
        ))}
      </div>
    </div>
  );
}

function LocationPicker() {
  const { selectedCity, locationDropdownOpen, selectCity, setLocationDropdownOpen } = useApp();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.guest-location-wrap')) return;
      setLocationDropdownOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [setLocationDropdownOpen]);

  return (
    <div className="guest-location-wrap">
      <button
        className="guest-location"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={locationDropdownOpen}
        onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
        </svg>
        <span className="guest-location-label">{selectedCity}</span>
        <svg className="guest-location-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <div className="location-dropdown" role="listbox" hidden={!locationDropdownOpen}>
        <p className="location-dropdown-title">Pilih Kota</p>
        <ul className="location-list">
          {CITIES.map((city) => (
            <li key={city}>
              <button
                className={`location-item${city === selectedCity ? ' active' : ''}`}
                type="button"
                role="option"
                aria-selected={city === selectedCity}
                onClick={(e) => {
                  e.stopPropagation();
                  selectCity(city);
                }}
              >
                {city}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function StarIcon({ active }: { active: boolean }) {
  if (active) {
    return (
      <svg className="cinema-star cinema-star--active" width="22" height="22" viewBox="0 0 24 24" fill="#F2994A">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    );
  }
  return (
    <svg className="cinema-star" width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function StatusStepIcon({ type }: { type: string }) {
  switch (type) {
    case 'clock':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
          <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'rp':
      return <span className="status-rp-icon">Rp</span>;
    case 'ticket':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 9a3 3 0 013-3h14a3 3 0 013 3v1H3V9zM3 11h18v4a3 3 0 01-3 3H6a3 3 0 01-3-3v-4z"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      );
    case 'qr':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="2" />
          <rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="2" />
          <rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="2" />
          <path d="M14 14h3v3h-3zM17 17h3v3h-3zM14 20h3" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    default:
      return null;
  }
}

function NotifIcon({ type }: { type: string }) {
  const icons: Record<string, ReactNode> = {
    promo: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M20 12v8H4v-8M12 22V2M12 2L8 6h8l-4-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    ticket: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M2 9a3 3 0 013-3h14a3 3 0 013 3v1H2V9zM2 11h20v4a3 3 0 01-3 3H5a3 3 0 01-3-3v-4z" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    payment: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
        <path d="M8 12l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    info: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
        <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  };
  return <>{icons[type] || icons.info}</>;
}

export function AppShell() {
  const app = useApp();
  const homeContentRef = useRef<HTMLDivElement>(null);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);

  const {
    currentScreen,
    currentMovie,
    selectedCinema,
    selectedDate,
    selectedTime,
    selectedSeats,
    occupiedSeats,
    promoIndex,
    guestFilter,
    homeFilter,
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
    passwordVisible,
    paymentTimerSeconds,
    ticketView,
    qrPattern,
    user,
    navigateTo,
    goBack,
    handleNavigation,
    openMovieDetail,
    toggleSeat,
    login,
    register,
    verifyOtp,
    logout,
    toggleWatchlist,
    toggleFavoriteCinema,
    setGuestFilter,
    setHomeFilter,
    setDetailTab,
    selectBookingDate,
    selectShowtime,
    buyTicket,
    confirmSeats,
    payNow,
    setPromoSlide,
    setHomePromoSlide,
    setTicketTab,
    setTicketFilter,
    dismissBioskopTip,
    dismissHomeBioskopTip,
    openNotifications,
    markAllNotificationsRead,
    handleNotificationAction,
    openExistingTicket,
    goBackFromDetail,
    handleGuestTab,
    handleHomeTab,
    handleTicketBack,
    setGuestSearch,
    setHomeSearch,
    setHomeBioskopSearch,
    setScheduleCinemaSearch,
    setTicketSearch,
    togglePasswordVisible,
  } = app;

  const guestMovies = getFilteredMovies(guestFilter, guestSearch, watchlist);
  const homeMovies = getFilteredMovies(homeFilter, homeSearch, watchlist);
  const homeCinemas = getSortedCinemas(selectedCity, homeBioskopSearch, favoriteCinemas);
  const bookingDates = getBookingDates();
  const bookingCinemas = getSortedCinemas(selectedCity, scheduleCinemaSearch, favoriteCinemas).filter(
    (c) => !currentMovie?.cinemas || currentMovie.cinemas.includes(c.brand),
  );
  const seatCinema = CINEMAS.find((c) => c.id === selectedCinema);
  const activeTickets = getFilteredTransactions(transactions, ticketFilter, true, ticketSearch);
  const allTransactions = getFilteredTransactions(transactions, ticketFilter, false, ticketSearch);
  const seatTotal = selectedSeats.length * SEAT_PRICE;
  const canBuyTicket = !!(selectedCinema && selectedDate && selectedTime);
  const inWatchlist = currentMovie ? watchlist.includes(currentMovie.id) : false;

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const phone = (form.elements.namedItem('login-phone') as HTMLInputElement).value.trim();
    login(phone);
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const name = (form.elements.namedItem('reg-name') as HTMLInputElement).value;
    const email = (form.elements.namedItem('reg-email') as HTMLInputElement).value;
    register(name, email);
  };

  const handleOtpInput = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(0, 1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    if (digit && index < 3) {
      const inputs = document.querySelectorAll<HTMLInputElement>('.otp-digit');
      inputs[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      const inputs = document.querySelectorAll<HTMLInputElement>('.otp-digit');
      inputs[index - 1]?.focus();
    }
  };

  const renderActiveTicketCard = (t: Transaction) => {
    const currentStep = t.step || 4;
    const cinemaLine = `Bioskop ${t.cinema}${t.studio ? ', ' + t.studio : ''}`;
    const dateLine = t.date || t.dateTime?.split(',')[0] || '';
    const timeLine = t.time ? `Jam ${t.time}` : '';

    return (
      <article className="active-ticket-card" key={t.id}>
        <div className="active-ticket-main">
          <img className="active-ticket-poster" src={t.poster} alt={t.movie} loading="lazy" />
          <div className="active-ticket-info">
            <h4 className="active-ticket-title">{t.movie}</h4>
            <p className="active-ticket-date">{dateLine}</p>
            <p className="active-ticket-cinema">{cinemaLine}</p>
            <p className="active-ticket-time">{timeLine}</p>
          </div>
        </div>
        <div className="ticket-status-bar">
          {TICKET_STATUS_STEPS.map((step) => {
            const isActive = step.id === currentStep;
            const classes = ['status-step', isActive ? 'active' : 'muted'].join(' ');
            if (step.id === 4) {
              return (
                <div
                  key={step.id}
                  className={classes}
                  role="button"
                  tabIndex={0}
                  onClick={() => openExistingTicket(t)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openExistingTicket(t);
                    }
                  }}
                >
                  <div className="status-step-icon">
                    <StatusStepIcon type={step.icon} />
                  </div>
                  <span className="status-step-label">{step.label}</span>
                </div>
              );
            }
            return (
              <div key={step.id} className={classes}>
                <div className="status-step-icon">
                  <StatusStepIcon type={step.icon} />
                </div>
                <span className="status-step-label">{step.label}</span>
              </div>
            );
          })}
        </div>
        <p className="ticket-status-hint">
          SILAHKAN KLIK{' '}
          <button type="button" className="ticket-status-link" onClick={() => openExistingTicket(t)}>
            TIKET ANDA
          </button>{' '}
          UNTUK MELIHAT QR TIKET ANDA
        </p>
      </article>
    );
  };

  const renderTransactionItem = (t: Transaction) => (
    <div className="transaction-item" key={t.id}>
      <img className="transaction-poster" src={t.poster} alt={t.movie} loading="lazy" />
      <div className="transaction-info">
        <h4 className="transaction-title">{t.movie}</h4>
        <p className="transaction-meta">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
          </svg>
          {t.cinema}
        </p>
        <p className="transaction-meta">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M2 9a3 3 0 013-3h14a3 3 0 013 3v1H2V9zM2 11h20v4a3 3 0 01-3 3H5a3 3 0 01-3-3v-4z" stroke="currentColor" strokeWidth="2" />
          </svg>
          TIKET ({t.ticketCount})
        </p>
        <p className="transaction-datetime">{t.dateTime}</p>
      </div>
    </div>
  );

  return (
    <div className="app" id="app">
      {/* Splash Screen */}
      <section className={screenClass(currentScreen, 'splash')} id="screen-splash">
        <div className="splash">
          <div className="splash-logo">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="48" height="48" rx="12" fill="#2D9CDB" />
              <path d="M18 16L32 24L18 32V16Z" fill="white" />
            </svg>
          </div>
          <h1 className="splash-title">Big Movies</h1>
          <p className="splash-subtitle">Pesan tiket bioskop dengan mudah</p>
          <div className="splash-loader"></div>
        </div>
      </section>

      {/* Login Screen */}
      <section className={screenClass(currentScreen, 'login')} id="screen-login">
        <div className="login-page">
          <header className="login-header">
            <button className="btn-back login-back" type="button" onClick={() => navigateTo('guest')} aria-label="Kembali">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <h2 className="login-header-title">Masuk ke Big Movies</h2>
            <div className="login-header-spacer"></div>
          </header>
          <div className="login-divider"></div>
          <div className="login-body">
            <form className="login-form" id="login-form" onSubmit={handleLoginSubmit}>
              <div className="login-field">
                <label htmlFor="login-phone">NOMOR TELEPON</label>
                <div className="phone-input">
                  <span className="phone-code">+62</span>
                  <span className="phone-separator" aria-hidden="true"></span>
                  <input type="tel" id="login-phone" name="login-phone" inputMode="numeric" placeholder="81225251488" defaultValue="81225251488" required />
                </div>
              </div>
              <div className="login-field">
                <label htmlFor="login-password">PASSWORD</label>
                <div className="password-input">
                  <input type={passwordVisible ? 'text' : 'password'} id="login-password" placeholder="••••••••" required />
                  <button type="button" className="password-toggle" id="toggle-password" aria-label={passwordVisible ? 'Sembunyikan password' : 'Tampilkan password'} onClick={togglePasswordVisible}>
                    {!passwordVisible && (
                      <svg className="icon-eye-off" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    )}
                    {passwordVisible && (
                      <svg className="icon-eye" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" /></svg>
                    )}
                  </button>
                </div>
              </div>
              <p className="login-forgot">Lupa Password? <a href="#" className="login-link" id="forgot-password" onClick={(e) => e.preventDefault()}>Reset Password</a></p>
              <button type="submit" className="btn-login-submit">MASUK</button>
            </form>
            <p className="login-register-label">Belum Punya Akun?</p>
            <button type="button" className="btn-login-register" onClick={() => navigateTo('register')}>Daftar Sekarang</button>
          </div>
          <p className="login-help">Butuh bantuan? Hubungi kami di <a href="#" className="login-link" onClick={(e) => e.preventDefault()}>Layanan Pelanggan</a></p>
        </div>
      </section>

      {/* Register Screen */}
      <section className={screenClass(currentScreen, 'register')} id="screen-register">
        <div className="auth-container">
          <button className="btn-back" type="button" onClick={() => navigateTo('guest')} aria-label="Kembali">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <h2 className="auth-title">Daftar</h2>
          <p className="auth-subtitle">Buat akun baru</p>
          <form className="auth-form" id="register-form" onSubmit={handleRegisterSubmit}>
            <div className="input-group">
              <label htmlFor="reg-name">Nama Lengkap</label>
              <input type="text" id="reg-name" name="reg-name" placeholder="John Doe" required />
            </div>
            <div className="input-group">
              <label htmlFor="reg-email">Email</label>
              <input type="email" id="reg-email" name="reg-email" placeholder="nama@email.com" required />
            </div>
            <div className="input-group">
              <label htmlFor="reg-password">Password</label>
              <input type="password" id="reg-password" placeholder="Minimal 8 karakter" required />
            </div>
            <button type="submit" className="btn btn-primary btn-full">Daftar</button>
          </form>
          <p className="auth-footer">Sudah punya akun? <a href="#" className="link-text" onClick={(e) => { e.preventDefault(); navigateTo('login'); }}>Masuk</a></p>
        </div>
      </section>

      {/* OTP Verification */}
      <section className={screenClass(currentScreen, 'otp')} id="screen-otp">
        <div className="auth-container">
          <button className="btn-back" type="button" onClick={() => navigateTo('register')} aria-label="Kembali">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <h2 className="auth-title">Verifikasi</h2>
          <p className="auth-subtitle">Masukkan kode OTP yang dikirim ke email Anda</p>
          <div className="otp-inputs" id="otp-inputs">
            {otpDigits.map((digit, i) => (
              <input key={i} type="text" maxLength={1} className="otp-digit" inputMode="numeric" value={digit} onChange={(e) => handleOtpInput(i, e.target.value)} onKeyDown={(e) => handleOtpKeyDown(i, e)} />
            ))}
          </div>
          <button className="btn btn-primary btn-full" id="verify-otp" type="button" onClick={verifyOtp}>Verifikasi</button>
          <p className="auth-footer">Tidak menerima kode? <a href="#" className="link-text" onClick={(e) => e.preventDefault()}>Kirim Ulang</a></p>
        </div>
      </section>

      {/* Guest Home */}
      <section className={screenClass(currentScreen, 'guest')} id="screen-guest">
        <div className="guest-content">
          <div className="guest-top-bar">
            <div className="guest-search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" /><path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              <input type="search" id="guest-search" placeholder="Cari di Big Movies" value={guestSearch} onChange={(e) => setGuestSearch(e.target.value)} />
            </div>
            <button className="guest-profile-btn" type="button" onClick={() => navigateTo('login')} aria-label="Login">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" /></svg>
            </button>
          </div>
          <div className="guest-login-banner">
            <p>Nikmati film favoritmu di Big Movies!</p>
            <button className="btn-login-daftar" type="button" onClick={() => navigateTo('login')}>LOGIN/DAFTAR</button>
          </div>
          <LocationPicker />
          <PromoCarousel id="promo-carousel" index={promoIndex} onDotClick={setPromoSlide} />
          <div className="guest-section-header">
            <div className="guest-section-title">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" /><path d="M2 8h20M7 4v4M17 4v4" stroke="currentColor" strokeWidth="2" /></svg>
              <h3>Sedang Tayang</h3>
            </div>
            <button className="btn-semua" type="button">Semua &gt;</button>
          </div>
          <div className="filter-chips" id="filter-chips">
            {(['all', 'XXI', 'Cinépolis', 'watchlist'] as const).map((f) => (
              <button key={f} className={`filter-chip${guestFilter === f ? ' active' : ''}`} type="button" onClick={() => setGuestFilter(f)}>
                {f === 'watchlist' ? (<><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="currentColor" strokeWidth="2" /></svg> Watchlist</>) : f === 'all' ? 'Semua Film' : f}
              </button>
            ))}
          </div>
          <div className="movie-scroll" id="guest-movies">
            {guestMovies.length === 0 ? (
              <p className="guest-empty">Tidak ada film ditemukan</p>
            ) : (
              guestMovies.map((m) => (
                <div key={m.id} className="movie-scroll-item" onClick={() => openMovieDetail(m.id)}>
                  <img src={m.poster} alt={m.title} loading="lazy" />
                  <p>{m.title}</p>
                </div>
              ))
            )}
          </div>
        </div>
        <nav className="bottom-nav guest-nav">
          <button className="nav-item active" type="button" onClick={() => handleGuestTab('beranda')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 9L12 2L21 9V20a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="2" /><path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="2" /></svg>
            <span>Beranda</span>
          </button>
          <button className="nav-item" type="button" onClick={() => handleGuestTab('bioskop')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span>Bioskop</span>
          </button>
          <button className="nav-item" type="button" onClick={() => handleGuestTab('tiket')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M2 9a3 3 0 013-3h14a3 3 0 013 3v1H2V9zM2 11h20v4a3 3 0 01-3 3H5a3 3 0 01-3-3v-4z" stroke="currentColor" strokeWidth="2" /></svg>
            <span>Tiket</span>
          </button>
        </nav>
      </section>

      {/* Guest Bioskop */}
      <section className={screenClass(currentScreen, 'guest-bioskop')} id="screen-guest-bioskop">
        <div className="guest-content guest-bioskop-content">
          <div className="guest-top-bar">
            <div className="guest-search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" /><path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              <input type="search" id="bioskop-search" placeholder="Cari di Big Movies" />
            </div>
            <button className="guest-profile-btn" type="button" onClick={() => navigateTo('login')} aria-label="Login">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" /></svg>
            </button>
          </div>
          <LocationPicker />
          <div className={`bioskop-tip-banner${bioskopTipDismissed ? ' hidden' : ''}`} id="bioskop-tip-banner">
            <div className="bioskop-tip-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <div className="bioskop-tip-text">
              <h4>Tandai Bioskop favoritmu!</h4>
              <p>Bioskop favoritmu akan berada paling atas pada daftar ini dan pada jadwal film. Login untuk menggunakan fitur ini.</p>
              <button className="btn-mengerti" id="btn-mengerti" type="button" onClick={dismissBioskopTip}>MENGERTI</button>
            </div>
          </div>
          <div className="bioskop-empty-state" id="bioskop-empty-state">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="2" opacity="0.5" />
              <path d="M16 16L64 64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
              <path d="M40 22C33.37 22 28 27.37 28 34c0 8.4 12 18 12 18s12-9.6 12-18c0-6.63-5.37-12-12-12z" stroke="currentColor" strokeWidth="2" />
              <circle cx="40" cy="34" r="4" stroke="currentColor" strokeWidth="2" />
            </svg>
            <p>Tidak ada lokasi tersedia</p>
          </div>
          <div className="bioskop-list" id="bioskop-list" hidden></div>
        </div>
        <nav className="bottom-nav guest-nav">
          <button className="nav-item" type="button" onClick={() => handleGuestTab('beranda')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 9L12 2L21 9V20a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="2" /><path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="2" /></svg>
            <span>Beranda</span>
          </button>
          <button className="nav-item active" type="button" onClick={() => handleGuestTab('bioskop')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span>Bioskop</span>
          </button>
          <button className="nav-item" type="button" onClick={() => handleGuestTab('tiket')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M2 9a3 3 0 013-3h14a3 3 0 013 3v1H2V9zM2 11h20v4a3 3 0 01-3 3H5a3 3 0 01-3-3v-4z" stroke="currentColor" strokeWidth="2" /></svg>
            <span>Tiket</span>
          </button>
        </nav>
      </section>

      {/* Home Bioskop (Logged In) */}
      <section className={screenClass(currentScreen, 'home-bioskop')} id="screen-home-bioskop">
        <div className="guest-content guest-bioskop-content">
          <div className="guest-top-bar">
            <div className="guest-search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" /><path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              <input type="search" id="home-bioskop-search" placeholder="Cari di Big Movies" value={homeBioskopSearch} onChange={(e) => setHomeBioskopSearch(e.target.value)} />
            </div>
            <div className="home-top-actions">
              <button className="guest-profile-btn home-profile-btn" type="button" onClick={() => navigateTo('profile')} aria-label="Profil">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" /></svg>
              </button>
              <button className="home-notif-btn js-open-notifications" type="button" aria-label="Notifikasi" onClick={openNotifications}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <NotifBadge />
              </button>
            </div>
          </div>
          <LocationPicker />
          <div className={`bioskop-tip-banner${homeBioskopTipDismissed ? ' hidden' : ''}`} id="home-bioskop-tip-banner">
            <div className="bioskop-tip-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <div className="bioskop-tip-text">
              <h4>Tandai Bioskop favoritmu!</h4>
              <p>Bioskop favoritmu akan berada paling atas pada daftar ini dan pada jadwal film.</p>
              <button className="btn-mengerti" id="btn-mengerti-home" type="button" onClick={dismissHomeBioskopTip}>MENGERTI</button>
            </div>
          </div>
          <div className="cinema-list" id="home-cinema-list">
            {homeCinemas.map((c) => {
              const fav = isFavoriteCinema(c.id, favoriteCinemas);
              return (
                <div key={c.id} className="cinema-item" data-cinema-id={c.id}>
                  <button className="cinema-fav-btn" type="button" aria-label={fav ? 'Hapus favorit' : 'Tandai favorit'} onClick={(e) => { e.stopPropagation(); toggleFavoriteCinema(c.id); }}>
                    <StarIcon active={fav} />
                  </button>
                  <span className="cinema-item-name">{c.name}</span>
                  <svg className="cinema-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              );
            })}
          </div>
        </div>
        <nav className="bottom-nav guest-nav home-nav">
          <button className="nav-item" type="button" onClick={() => handleHomeTab('beranda')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 9L12 2L21 9V20a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="2" /><path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="2" /></svg>
            <span>Beranda</span>
          </button>
          <button className="nav-item active" type="button" onClick={() => handleHomeTab('bioskop')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span>Bioskop</span>
          </button>
          <button className="nav-item" type="button" onClick={() => handleHomeTab('tiket')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M2 9a3 3 0 013-3h14a3 3 0 013 3v1H2V9zM2 11h20v4a3 3 0 01-3 3H5a3 3 0 01-3-3v-4z" stroke="currentColor" strokeWidth="2" /></svg>
            <span>Tiket</span>
          </button>
        </nav>
      </section>

      {/* Home Screen (Logged In) */}
      <section className={screenClass(currentScreen, 'home')} id="screen-home">
        <div className="guest-content home-logged-content" ref={homeContentRef}>
          <div className="guest-top-bar">
            <div className="guest-search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" /><path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              <input type="search" id="home-search" placeholder="Cari di Big Movies" value={homeSearch} onChange={(e) => setHomeSearch(e.target.value)} />
            </div>
            <div className="home-top-actions">
              <button className="guest-profile-btn home-profile-btn" type="button" onClick={() => navigateTo('profile')} aria-label="Profil">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" /></svg>
              </button>
              <button className="home-notif-btn js-open-notifications" type="button" aria-label="Notifikasi" onClick={openNotifications}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <NotifBadge />
              </button>
            </div>
          </div>
          <LocationPicker />
          <PromoCarousel id="home-promo-carousel" index={homePromoIndex} onDotClick={setHomePromoSlide} />
          <div className="guest-section-header">
            <div className="guest-section-title">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" /><path d="M2 8h20M7 4v4M17 4v4" stroke="currentColor" strokeWidth="2" /></svg>
              <h3>Sedang Tayang</h3>
            </div>
            <button className="btn-semua" type="button">Semua &gt;</button>
          </div>
          <div className="filter-chips" id="home-filter-chips">
            {(['all', 'XXI', 'Cinépolis', 'watchlist'] as const).map((f) => (
              <button key={f} className={`filter-chip${homeFilter === f ? ' active' : ''}`} type="button" onClick={() => setHomeFilter(f)}>
                {f === 'watchlist' ? (<><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="currentColor" strokeWidth="2" /></svg> Watchlist</>) : f === 'all' ? 'Semua Film' : f}
              </button>
            ))}
          </div>
          <div className="movie-scroll" id="home-movies">
            {homeMovies.length === 0 ? (
              <p className="guest-empty">Tidak ada film ditemukan</p>
            ) : (
              homeMovies.map((m) => (
                <div key={m.id} className="movie-scroll-item" onClick={() => openMovieDetail(m.id)}>
                  <img src={m.poster} alt={m.title} loading="lazy" />
                  <p>{m.title}</p>
                </div>
              ))
            )}
          </div>
          <button className="scroll-hint" id="home-scroll-hint" type="button" aria-label="Scroll ke bawah" onClick={() => homeContentRef.current?.scrollBy({ top: 200, behavior: 'smooth' })}>
            <span>Scroll</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M7 13L12 18L17 13M7 6L12 11L17 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <nav className="bottom-nav guest-nav home-nav">
          <button className="nav-item active" type="button" onClick={() => handleHomeTab('beranda')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 9L12 2L21 9V20a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="2" /><path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="2" /></svg>
            <span>Beranda</span>
          </button>
          <button className="nav-item" type="button" onClick={() => handleHomeTab('bioskop')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span>Bioskop</span>
          </button>
          <button className="nav-item" type="button" onClick={() => handleHomeTab('tiket')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M2 9a3 3 0 013-3h14a3 3 0 013 3v1H2V9zM2 11h20v4a3 3 0 01-3 3H5a3 3 0 01-3-3v-4z" stroke="currentColor" strokeWidth="2" /></svg>
            <span>Tiket</span>
          </button>
        </nav>
      </section>

      {/* Movie Detail / Booking */}
      <section className={screenClass(currentScreen, 'detail')} id="screen-detail">
        {currentMovie && (
          <div className="booking-page">
            <header className="booking-header">
              <button className="btn-back" id="detail-back" type="button" onClick={goBackFromDetail} aria-label="Kembali">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button className="btn-share" type="button" aria-label="Bagikan">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </header>
            <div className="movie-info-card">
              <img className="movie-info-poster" id="detail-poster" src={currentMovie.poster} alt={currentMovie.title} />
              <div className="movie-info-text">
                <h2 className="movie-info-title" id="detail-title">{currentMovie.title.toUpperCase()}</h2>
                <p className="movie-info-row"><span className="label">Genre</span><span id="detail-genre">{currentMovie.genre.join(', ')}</span></p>
                <p className="movie-info-row"><span className="label">Durasi</span><span id="detail-duration">{formatDurationLabel(currentMovie.duration)}</span></p>
                <p className="movie-info-row"><span className="label">Sutradara</span><span id="detail-director">{currentMovie.director || '—'}</span></p>
                <p className="movie-info-row"><span className="label">Rating Usia</span><span className="age-badge" id="detail-age">{currentMovie.ageRating || 'SU'}</span></p>
              </div>
            </div>
            <div className="movie-interaction-bar">
              <span className="rating-placeholder">Film ini belum diberi nilai</span>
              <button className={`watchlist-btn${inWatchlist ? ' active' : ''}`} id="detail-watchlist" type="button" onClick={toggleWatchlist}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="currentColor" strokeWidth="2" fill={inWatchlist ? '#EB5757' : 'none'} /></svg>
                <span className="watchlist-label">Masukkan watchlist</span>
                <span className="watchlist-count" id="detail-watchlist-count">{(currentMovie.watchlistCount || 1200).toLocaleString('id-ID')} Orang</span>
              </button>
            </div>
            <div className="detail-tabs">
              <button className={`detail-tab${detailTab === 'sinopsis' ? ' active' : ''}`} type="button" onClick={() => setDetailTab('sinopsis')}>SINOPSIS</button>
              <button className={`detail-tab${detailTab === 'jadwal' ? ' active' : ''}`} type="button" onClick={() => setDetailTab('jadwal')}>JADWAL</button>
            </div>
            <div className="booking-body">
              <div className="detail-panel" id="detail-panel-sinopsis" hidden={detailTab !== 'sinopsis'}>
                <p className="detail-synopsis" id="detail-synopsis">{currentMovie.synopsis}</p>
              </div>
              <div className="detail-panel" id="detail-panel-jadwal" hidden={detailTab !== 'jadwal'}>
                <div className="booking-date-scroll" id="booking-date-scroll">
                  {bookingDates.map((d, i) => {
                    const iso = toLocalDateISO(d);
                    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
                    return (
                      <button key={iso} className={`booking-date-item${selectedDate === iso ? ' active' : ''}`} type="button" onClick={() => selectBookingDate(iso)}>
                        <span className="booking-date-num">{d.getDate()} {months[d.getMonth()]}</span>
                        <span className="booking-date-day">{formatBookingDayLabel(d, i)}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="booking-search-row">
                  <div className="booking-search">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" /><path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                    <input type="search" id="schedule-cinema-search" placeholder="Cari Bioskop" value={scheduleCinemaSearch} onChange={(e) => setScheduleCinemaSearch(e.target.value)} />
                  </div>
                  <button className="btn-filter" type="button">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                    Filter
                  </button>
                </div>
                <div className="booking-cinema-list" id="booking-cinema-schedule">
                  {bookingCinemas.length === 0 ? (
                    <p className="booking-empty">Tidak ada bioskop ditemukan.</p>
                  ) : (
                    bookingCinemas.map((c) => {
                      const fav = isFavoriteCinema(c.id, favoriteCinemas);
                      const showtimes = getCinemaShowtimes(c.id);
                      return (
                        <div key={c.id} className="booking-cinema-card">
                          <div className="booking-cinema-header">
                            <div className="booking-cinema-name">
                              {fav && <svg className="cinema-star-inline" width="16" height="16" viewBox="0 0 24 24" fill="#F2994A"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>}
                              <span>{c.name}</span>
                            </div>
                            <span className="cinema-brand-badge">{c.brand}</span>
                          </div>
                          <div className="booking-cinema-meta">
                            <span className="format-badge">2D</span>
                            <span className="price-badge">{formatPrice(SEAT_PRICE)}</span>
                          </div>
                          <div className="showtime-row">
                            {showtimes.map((time) => (
                              <button key={time} className={`showtime-slot${selectedCinema === c.id && selectedTime === time ? ' active' : ''}`} type="button" onClick={() => selectShowtime(c.id, time)}>{time}</button>
                            ))}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
            <div className="booking-footer">
              <button className="btn btn-primary btn-full" id="buy-ticket" type="button" disabled={!canBuyTicket} onClick={buyTicket}>Beli Tiket</button>
            </div>
          </div>
        )}
      </section>

      {/* Seat Selection */}
      <section className={screenClass(currentScreen, 'seats')} id="screen-seats">
        <div className="seat-page">
          <header className="seat-header">
            <button className="btn-back" type="button" onClick={() => handleNavigation('detail')} aria-label="Kembali">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div className="seat-header-info">
              <h2 id="seat-cinema-name">{seatCinema?.name || 'BIOSKOP'}</h2>
              <p id="seat-datetime">
                {selectedDate && selectedTime
                  ? `${formatDate(parseLocalDate(selectedDate)).date} ${formatDate(parseLocalDate(selectedDate)).month} | ${selectedTime}`
                  : ''}
              </p>
            </div>
            <button className="seat-timer-btn" type="button" aria-label="Timer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" /><path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </header>
          <div className="seat-legend">
            <div className="legend-item"><span className="seat-demo available">A1</span><span>Tersedia</span></div>
            <div className="legend-item"><span className="seat-demo occupied">A2</span><span>Tidak Tersedia</span></div>
            <div className="legend-item"><span className="seat-demo selected">C10</span><span>Pilihanmu</span></div>
          </div>
          <div className="seat-content">
            <div className="seat-map" id="seat-map">
              {ROWS.map((row) => (
                <div className="seat-row" key={row}>
                  <span className="row-label">{row}</span>
                  <div className="seat-row-seats">
                    {Array.from({ length: SEATS_PER_ROW }, (_, i) => {
                      const id = `${row}${i + 1}`;
                      let cls = 'available';
                      if (occupiedSeats.has(id)) cls = 'occupied';
                      else if (selectedSeats.includes(id)) cls = 'selected';
                      return (
                        <button key={id} className={`seat ${cls}`} type="button" disabled={cls === 'occupied'} onClick={() => cls !== 'occupied' && toggleSeat(id)}>{id}</button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="screen-area">
              <p className="screen-label-text">Layar Bioskop</p>
              <div className="screen-line"></div>
            </div>
          </div>
          <div className="seat-order-footer">
            <div className="seat-order-summary">
              <div className="seat-order-col">
                <span className="seat-order-label">TOTAL HARGA</span>
                <span className="seat-order-price" id="seat-total">{selectedSeats.length > 0 ? formatPriceCompact(seatTotal) : 'Rp0'}</span>
              </div>
              <div className="seat-order-col seat-order-col--right">
                <span className="seat-order-label">TEMPAT DUDUK</span>
                <div className="seat-picked-box" id="seat-picked-list">{selectedSeats.length > 0 ? selectedSeats.join(', ') : '—'}</div>
              </div>
            </div>
            <button className="btn btn-order-summary" id="confirm-seats" type="button" disabled={selectedSeats.length === 0} onClick={confirmSeats}>Ringkasan order</button>
          </div>
        </div>
      </section>

      {/* Payment */}
      <section className={screenClass(currentScreen, 'payment')} id="screen-payment">
        {currentMovie && selectedCinema && selectedDate && selectedTime && (
          <div className="order-page">
            <header className="order-header">
              <button className="btn-back" type="button" onClick={() => handleNavigation('seats')} aria-label="Kembali">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <h2>Ringkasan Order</h2>
              <div className="spacer"></div>
            </header>
            <div className="order-content">
              <div className="payment-timer-banner">
                Selesaikan pembayaran anda dalam <strong id="payment-timer">{formatPaymentTimer(paymentTimerSeconds)}</strong>
              </div>
              <div className="order-movie-card" id="order-movie-info">
                <img className="order-movie-poster" src={currentMovie.poster} alt={currentMovie.title} />
                <div className="order-movie-details">
                  <h3 className="order-movie-title">{currentMovie.title.toUpperCase()}</h3>
                  <div className="order-movie-meta">
                    <span className="order-movie-rating">★ {formatMovieScore(currentMovie.rating)}</span>
                    <span className="order-age-badge">{currentMovie.ageRating || 'SU'}</span>
                  </div>
                  <p className="order-movie-cinema">{seatCinema?.name}, STUDIO 1</p>
                  <p className="order-movie-schedule">{formatDate(parseLocalDate(selectedDate)).date} {formatDate(parseLocalDate(selectedDate)).month} | {selectedTime}</p>
                </div>
              </div>
              <div className="order-transaction-card" id="order-transaction">
                <h3 className="order-card-title">Detail Transaksi</h3>
                <div className="order-tx-row">
                  <span className="order-tx-label">{selectedSeats.length} TIKET</span>
                  <span className="order-tx-value">{selectedSeats.join(', ')}</span>
                </div>
                <div className="order-tx-row">
                  <span className="order-tx-label">KURSI REGULER</span>
                  <span className="order-tx-value">{formatPriceCompact(SEAT_PRICE)} x {selectedSeats.length}</span>
                </div>
                <div className="order-tx-row order-tx-row--fee">
                  <div className="order-tx-fee-label">
                    <span>BIAYA LAYANAN</span>
                    <small>Untuk membantu peningkatan pelayanan kami</small>
                  </div>
                  <span className="order-tx-value">{formatPriceCompact(SERVICE_FEE)} x 1</span>
                </div>
                <div className="order-tx-divider"></div>
                <div className="order-tx-row order-tx-row--total">
                  <span className="order-tx-label">TOTAL BAYAR</span>
                  <span className="order-tx-value">{formatPriceCompact(getOrderTotal(selectedSeats))}</span>
                </div>
              </div>
              <div className="order-payment-card">
                <h3 className="order-card-title">Metode Pembayaran</h3>
                <div className="order-payment-selected">
                  <div className="dana-brand">
                    <span className="dana-logo">DANA</span>
                    <span className="dana-name">DANA</span>
                  </div>
                  <span className="payment-check" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="#118EEA" /><path d="M7 12l3 3 7-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                </div>
                <p className="order-payment-promo">Cashback senilai Rp20.000* untuk pengguna DANA. Syarat dan ketentuan berlaku.</p>
                <button className="order-payment-other" type="button">Pilih pembayaran lain &gt;</button>
              </div>
            </div>
            <div className="order-footer">
              <button className="btn-checkout" id="pay-now" type="button" onClick={payNow}>Checkout</button>
            </div>
          </div>
        )}
      </section>

      {/* E-Ticket */}
      <section className={screenClass(currentScreen, 'ticket')} id="screen-ticket">
        {ticketView && (
          <div className="ticket-container">
            <div className="ticket-success">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#56CCF2" strokeWidth="2" /><path d="M8 12L11 15L16 9" stroke="#56CCF2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <h2>Pembayaran Berhasil!</h2>
              <p>Tiket Anda siap digunakan</p>
            </div>
            <div className="ticket-card">
              <div className="ticket-qr" id="ticket-qr">
                {qrPattern.map((filled, i) => (
                  <div key={i} className={`qr-cell${filled ? ' filled' : ''}`} />
                ))}
              </div>
              <div className="ticket-info" id="ticket-info">
                <div className="ticket-info-row"><span className="label">Film</span><span>{ticketView.movie}</span></div>
                <div className="ticket-info-row"><span className="label">Bioskop</span><span>{ticketView.cinema}{ticketView.studio ? ', ' + ticketView.studio : ''}</span></div>
                <div className="ticket-info-row"><span className="label">Tanggal</span><span>{ticketView.date || ticketView.dateTime}</span></div>
                <div className="ticket-info-row"><span className="label">Jam</span><span>{ticketView.time || '—'}</span></div>
                <div className="ticket-info-row"><span className="label">Kursi</span><span>{ticketView.seats ? ticketView.seats.join(', ') : '—'}</span></div>
                {ticketView.total ? <div className="ticket-info-row"><span className="label">Total</span><span>{formatPrice(ticketView.total)}</span></div> : null}
              </div>
              <div className="ticket-divider"></div>
              <p className="ticket-id" id="ticket-id">Booking ID: {ticketView.id}</p>
            </div>
            <button className="btn btn-primary btn-full" id="ticket-back-btn" type="button" onClick={handleTicketBack}>Kembali ke Tiket</button>
          </div>
        )}
      </section>

      {/* Tickets Page */}
      <section className={screenClass(currentScreen, 'tickets')} id="screen-tickets">
        <div className="guest-content tickets-content">
          <div className="guest-top-bar">
            <div className="guest-search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" /><path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              <input type="search" id="ticket-search" placeholder="Cari di Big Movies" value={ticketSearch} onChange={(e) => setTicketSearch(e.target.value)} />
            </div>
            <div className="home-top-actions">
              <button className="guest-profile-btn home-profile-btn" type="button" onClick={() => navigateTo('profile')} aria-label="Profil">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" /></svg>
              </button>
              <button className="home-notif-btn js-open-notifications" type="button" aria-label="Notifikasi" onClick={openNotifications}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <NotifBadge />
              </button>
            </div>
          </div>
          <div className="ticket-main-tabs">
            <button className={`ticket-tab${ticketTab === 'aktif' ? ' active' : ''}`} type="button" onClick={() => setTicketTab('aktif')}>TIKET AKTIF</button>
            <button className={`ticket-tab${ticketTab === 'transaksi' ? ' active' : ''}`} type="button" onClick={() => setTicketTab('transaksi')}>DAFTAR TRANSAKSI</button>
          </div>
          <div className="ticket-sub-filters" id="ticket-sub-filters">
            {(['film', 'makanan', 'event'] as const).map((f) => (
              <button key={f} className={`filter-chip${ticketFilter === f ? ' active' : ''}`} type="button" onClick={() => setTicketFilter(f)}>{f === 'film' ? 'Film' : f === 'makanan' ? 'Makanan' : 'Event'}</button>
            ))}
          </div>
          <div className="ticket-panel" id="ticket-panel-aktif" hidden={ticketTab !== 'aktif'}>
            <div className="transaction-list" id="ticket-aktif-list">
              {ticketFilter !== 'film' ? (
                <p className="ticket-filter-empty">Belum ada tiket untuk kategori ini.</p>
              ) : activeTickets.length > 0 ? (
                activeTickets.map(renderActiveTicketCard)
              ) : null}
            </div>
            <div className="ticket-empty-cta" id="ticket-aktif-empty" hidden={ticketFilter !== 'film' || activeTickets.length > 0}>
              <h3>Nonton Film Yuk!</h3>
              <p>Dapatkan tiket nonton seru di bioskop favoritmu.</p>
              <button className="btn btn-primary btn-lihat-film" type="button" onClick={() => handleHomeTab('beranda')}>Lihat Film</button>
            </div>
          </div>
          <div className="ticket-panel" id="ticket-panel-transaksi" hidden={ticketTab !== 'transaksi'}>
            <div className="transaction-list" id="ticket-transaksi-list">
              {ticketFilter !== 'film' ? (
                <p className="ticket-filter-empty">Belum ada transaksi untuk kategori ini.</p>
              ) : allTransactions.length === 0 ? (
                <p className="ticket-filter-empty">Belum ada transaksi.</p>
              ) : (
                allTransactions.map(renderTransactionItem)
              )}
            </div>
          </div>
        </div>
        <nav className="bottom-nav guest-nav home-nav">
          <button className="nav-item" type="button" onClick={() => handleHomeTab('beranda')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 9L12 2L21 9V20a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="2" /><path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="2" /></svg>
            <span>Beranda</span>
          </button>
          <button className="nav-item" type="button" onClick={() => handleHomeTab('bioskop')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span>Bioskop</span>
          </button>
          <button className="nav-item active" type="button" onClick={() => handleHomeTab('tiket')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M2 9a3 3 0 013-3h14a3 3 0 013 3v1H2V9zM2 11h20v4a3 3 0 01-3 3H5a3 3 0 01-3-3v-4z" stroke="currentColor" strokeWidth="2" /></svg>
            <span>Tiket</span>
          </button>
        </nav>
      </section>

      {/* Notifications */}
      <section className={screenClass(currentScreen, 'notifications')} id="screen-notifications">
        <header className="page-header">
          <button className="btn-back" id="notif-back" type="button" onClick={goBack} aria-label="Kembali">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <h2>Notifikasi</h2>
          <button className="notif-mark-all" type="button" id="mark-all-read" onClick={markAllNotificationsRead}>Tandai dibaca</button>
        </header>
        <div className="notif-content" id="notif-list">
          {notifications.length === 0 ? (
            <div className="notif-empty">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <p>Belum ada notifikasi</p>
              <span>Notifikasi promo dan tiket akan muncul di sini</span>
            </div>
          ) : (
            notifications.map((n: Notification) => (
              <button key={n.id} className={`notif-item${n.read ? '' : ' unread'}`} type="button" onClick={() => handleNotificationAction(n)}>
                <div className={`notif-item-icon notif-item-icon--${n.type}`}><NotifIcon type={n.type} /></div>
                <div className="notif-item-body">
                  <div className="notif-item-top">
                    <h4 className="notif-item-title">{n.title}</h4>
                    {!n.read && <span className="notif-unread-dot"></span>}
                  </div>
                  <p className="notif-item-text">{n.body}</p>
                  <span className="notif-item-time">{n.time}</span>
                </div>
              </button>
            ))
          )}
        </div>
      </section>

      {/* Profile */}
      <section className={screenClass(currentScreen, 'profile')} id="screen-profile">
        <header className="page-header">
          <button className="btn-back" id="profile-back" type="button" onClick={goBack} aria-label="Kembali">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <h2>Profil</h2>
          <div className="spacer"></div>
        </header>
        <div className="profile-header">
          <div className="profile-avatar" id="profile-avatar">{user?.name.charAt(0).toUpperCase() || 'U'}</div>
          <h2 id="profile-name">{user?.name || 'User'}</h2>
          <p id="profile-email">{user?.email || 'user@email.com'}</p>
        </div>
        <div className="profile-menu">
          <button className="profile-menu-item" type="button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" /></svg>
            Edit Profil
          </button>
          <button className="profile-menu-item" type="button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" /></svg>
            Keamanan
          </button>
          <button className="profile-menu-item" type="button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" stroke="currentColor" strokeWidth="2" /></svg>
            Pengaturan
          </button>
          <button className="profile-menu-item logout" id="logout-btn" type="button" onClick={logout}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Keluar
          </button>
        </div>
      </section>
    </div>
  );
}
