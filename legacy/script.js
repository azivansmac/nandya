const PROMOS = [
  {
    type: 'bogo',
    title: 'BUY 1 GET 1 FREE TICKET',
    subtitle: 'UNTUK PERIODE: 25 MEI 2026',
    movie: 'TumbaltheDarkness of Universe'
  },
  {
    type: 'dana',
    brand: 'DANA',
    title: 'CASHBACK SENILAI Rp 20.000*',
    subtitle: 'Khusus pembayaran via DANA'
  }
];

const MOVIES = [
  {
    id: 7,
    title: 'The Mandalorian and Grogu',
    genre: ['Sci-Fi', 'Fantasi'],
    rating: 4.6,
    duration: '120 min',
    director: 'Jon Favreau',
    ageRating: 'R 13+',
    watchlistCount: 7583,
    synopsis: 'Petualangan Mandalorian dan Grogu dalam galaksi yang penuh bahaya dan misteri. Mereka menjelajahi dunia baru sambil dikejar oleh kekuatan gelap yang mengancam masa depan mereka.',
    poster: 'assets/posters/mandalorian.png',
    banner: 'assets/posters/mandalorian.png',
    status: 'now',
    cinemas: ['XXI'],
    featured: true
  },
  {
    id: 8,
    title: 'Ghost in the Shell',
    genre: ['Sci-Fi', 'Action', 'Animation'],
    rating: 4.4,
    duration: '110 min',
    synopsis: 'Major Motoko Kusanagi memimpin tim elit untuk melawan ancaman siber di masa depan.',
    poster: 'assets/posters/ghost-in-the-shell.png',
    banner: 'assets/posters/ghost-in-the-shell.png',
    status: 'now',
    cinemas: ['Cinépolis']
  },
  {
    id: 9,
    title: 'Michael',
    genre: ['Biography', 'Drama', 'Music'],
    rating: 4.5,
    duration: '155 min',
    synopsis: 'Kisah hidup legendaris Michael Jackson, sang King of Pop.',
    poster: 'assets/posters/michael.png',
    banner: 'assets/posters/michael.png',
    status: 'now',
    cinemas: ['XXI', 'Cinépolis']
  },
  {
    id: 10,
    title: 'Mortal Kombat II',
    genre: ['Action', 'Fantasy', 'Adventure'],
    rating: 4.3,
    duration: '115 min',
    synopsis: 'Petarung terbaik dari berbagai dunia bersiap untuk turnamen Mortal Kombat yang memutuskan nasib bumi.',
    poster: 'assets/posters/mortal-kombat-ii.png',
    banner: 'assets/posters/mortal-kombat-ii.png',
    status: 'now',
    cinemas: ['XXI']
  },
  {
    id: 1,
    title: 'Dune: Part Two',
    genre: ['Sci-Fi', 'Action', 'Adventure'],
    rating: 4.8,
    duration: '166 min',
    synopsis: 'Paul Atreides bersatu dengan Chani dan Fremen sambil mencari balas dendam terhadap para konspirator yang menghancurkan keluarganya. Dihadapkan pada pilihan antara cintanya dan takdir alam semesta, ia berusaha mencegah masa depan mengerikan yang hanya bisa ia lihat.',
    poster: 'assets/posters/dune-part-two.png',
    banner: 'assets/posters/dune-part-two.png',
    status: 'now',
    cinemas: ['XXI', 'Cinépolis'],
    featured: true
  },
  {
    id: 2,
    title: 'Oppenheimer',
    genre: ['Drama', 'History', 'Biography'],
    rating: 4.7,
    duration: '180 min',
    synopsis: 'Kisah J. Robert Oppenheimer, fisikawan jenius yang memimpin Proyek Manhattan dan menciptakan bom atom selama Perang Dunia II, serta konsekuensi moral yang ia hadapi setelahnya.',
    poster: 'assets/posters/oppenheimer.png',
    banner: 'assets/posters/oppenheimer.png',
    status: 'now',
    cinemas: ['XXI'],
    featured: true
  },
  {
    id: 3,
    title: 'Deadpool & Wolverine',
    genre: ['Action', 'Comedy', 'Adventure'],
    rating: 4.5,
    duration: '128 min',
    synopsis: 'Deadpool bergabung dengan Wolverine dalam petualangan epik yang akan mengubah sejarah Marvel Cinematic Universe selamanya.',
    poster: 'assets/posters/deadpool-wolverine.png',
    banner: 'assets/posters/deadpool-wolverine.png',
    status: 'now',
    cinemas: ['Cinépolis']
  },
  {
    id: 4,
    title: 'Inside Out 2',
    genre: ['Animation', 'Family', 'Comedy'],
    rating: 4.6,
    duration: '96 min',
    synopsis: 'Riley memasuki masa remaja dan emosi baru muncul di Headquarters, mengubah dinamika yang sudah dikenal.',
    poster: 'assets/posters/inside-out-2.png',
    banner: 'assets/posters/inside-out-2.png',
    status: 'now',
    cinemas: ['XXI', 'Cinépolis']
  },
  {
    id: 5,
    title: 'Gladiator II',
    genre: ['Action', 'Drama', 'Adventure'],
    rating: 4.4,
    duration: '148 min',
    synopsis: 'Setelah kehilangan segalanya, Lucius harus memasuki Colosseum dan mengembalikan kehormatan Roma.',
    poster: 'https://image.tmdb.org/t/p/w500/2cxhvwyEwRlysAmRH4iodkvo2zM.jpg',
    banner: 'https://image.tmdb.org/t/p/w780/2cxhvwyEwRlysAmRH4iodkvo2zM.jpg',
    status: 'coming',
    cinemas: ['XXI']
  },
  {
    id: 6,
    title: 'Wicked',
    genre: ['Musical', 'Fantasy', 'Drama'],
    rating: 4.3,
    duration: '160 min',
    synopsis: 'Kisah persahabatan Elphaba dan Glinda sebelum Dorothy tiba di Oz.',
    poster: 'https://image.tmdb.org/t/p/w500/c5Tqxeo1UpBvnG3dn7bV7t5TevP.jpg',
    banner: 'https://image.tmdb.org/t/p/w780/c5Tqxeo1UpBvnG3dn7bV7t5TevP.jpg',
    status: 'coming',
    cinemas: ['Cinépolis']
  }
];

const CITIES = [
  'Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Semarang',
  'Yogyakarta', 'Denpasar', 'Makassar', 'Palembang', 'Malang',
  'Surakarta', 'Batam', 'Pekanbaru', 'Balikpapan', 'Manado',
  'Bogor', 'Tangerang', 'Bekasi', 'Pontianak', 'Bandar Lampung'
];

const CINEMAS = [
  { id: 1, name: 'XXI Grand Indonesia', address: 'Jl. MH Thamrin, Jakarta Pusat', brand: 'XXI', city: 'Jakarta' },
  { id: 2, name: 'CGV Pacific Place', address: 'Jl. Jend. Sudirman, Jakarta Selatan', brand: 'XXI', city: 'Jakarta' },
  { id: 3, name: 'Cinepolis Senayan City', address: 'Jl. Asia Afrika, Jakarta Pusat', brand: 'Cinépolis', city: 'Jakarta' },
  { id: 6, name: 'XXI Tunjungan Plaza', address: 'Jl. Basuki Rahmat, Surabaya', brand: 'XXI', city: 'Surabaya' },
  { id: 7, name: 'Cinépolis Galaxy Mall', address: 'Jl. Dharmahusada, Surabaya', brand: 'Cinépolis', city: 'Surabaya' },
  { id: 8, name: 'XXI Trans Studio Mall', address: 'Jl. Gatot Subroto, Bandung', brand: 'XXI', city: 'Bandung' },
  { id: 9, name: 'Cinépolis Paris Van Java', address: 'Jl. Sukajadi, Bandung', brand: 'Cinépolis', city: 'Bandung' },
  { id: 10, name: 'XXI Centre Point', address: 'Jl. Jawa, Medan', brand: 'XXI', city: 'Medan' },
  { id: 11, name: 'Cinépolis Sun Plaza', address: 'Jl. Zainul Arifin, Medan', brand: 'Cinépolis', city: 'Medan' },
  { id: 4, name: 'CITRA XXI SEMARANG', address: 'Jl. Pemuda, Semarang', brand: 'XXI', city: 'Semarang', defaultFavorite: true },
  { id: 5, name: 'DP MALL PREMIERE', address: 'Jl. Gatot Subroto, Semarang', brand: 'XXI', city: 'Semarang', defaultFavorite: true },
  { id: 27, name: 'PARAGON XXI', address: 'Jl. Pemuda, Semarang', brand: 'XXI', city: 'Semarang', defaultFavorite: true },
  { id: 28, name: 'TENTREM MALL PREMIERE', address: 'Jl. Gajahmada, Semarang', brand: 'XXI', city: 'Semarang', defaultFavorite: true },
  { id: 29, name: 'TENTRAM MALL XXI', address: 'Jl. Tentram, Semarang', brand: 'XXI', city: 'Semarang', defaultFavorite: true },
  { id: 30, name: 'THE PARK SEMARANG IMAX', address: 'Jl. Pandanaran, Semarang', brand: 'XXI', city: 'Semarang', defaultFavorite: true },
  { id: 31, name: '23 SEMARANG PREMIERE', address: 'Jl. Pemuda No.23, Semarang', brand: 'XXI', city: 'Semarang', defaultFavorite: false },
  { id: 12, name: 'XXI Ambarrukmo Plaza', address: 'Jl. Laksda Adisucipto, Yogyakarta', brand: 'XXI', city: 'Yogyakarta' },
  { id: 13, name: 'Cinépolis Lippo Mall', address: 'Jl. Imam Bonjol, Denpasar', brand: 'Cinépolis', city: 'Denpasar' },
  { id: 14, name: 'XXI Trans Studio Mall', address: 'Jl. Metro Tj. Bunga, Makassar', brand: 'XXI', city: 'Makassar' },
  { id: 15, name: 'XXI Palembang Icon', address: 'Jl. POM IX, Palembang', brand: 'XXI', city: 'Palembang' },
  { id: 16, name: 'Cinépolis Malang Town Square', address: 'Jl. Veteran, Malang', brand: 'Cinépolis', city: 'Malang' },
  { id: 17, name: 'XXI Solo Paragon', address: 'Jl. Yos Sudarso, Surakarta', brand: 'XXI', city: 'Surakarta' },
  { id: 18, name: 'XXI Nagoya Hill', address: 'Jl. Nagoya, Batam', brand: 'XXI', city: 'Batam' },
  { id: 19, name: 'Cinépolis Living World', address: 'Jl. HR Rasuna Said, Pekanbaru', brand: 'Cinépolis', city: 'Pekanbaru' },
  { id: 20, name: 'XXI Balikpapan Superblock', address: 'Jl. Jenderal Sudirman, Balikpapan', brand: 'XXI', city: 'Balikpapan' },
  { id: 21, name: 'XXI Mega Mall', address: 'Jl. Pierre Tendean, Manado', brand: 'XXI', city: 'Manado' },
  { id: 22, name: 'Cinépolis Botani Square', address: 'Jl. Raya Pajajaran, Bogor', brand: 'Cinépolis', city: 'Bogor' },
  { id: 23, name: 'XXI AEON Mall', address: 'Jl. BSD Raya, Tangerang', brand: 'XXI', city: 'Tangerang' },
  { id: 24, name: 'XXI Summarecon Bekasi', address: 'Jl. Bulevar Ahmad Yani, Bekasi', brand: 'XXI', city: 'Bekasi' },
  { id: 25, name: 'Cinépolis Ayani Mega Mall', address: 'Jl. Ahmad Yani, Pontianak', brand: 'Cinépolis', city: 'Pontianak' },
  { id: 26, name: 'XXI Chandra Kartika', address: 'Jl. Wolter Monginsidi, Bandar Lampung', brand: 'XXI', city: 'Bandar Lampung' }
];

const TICKET_STATUS_STEPS = [
  { id: 1, label: 'MENUNGGU PEMBAYARAN', icon: 'clock' },
  { id: 2, label: 'PEMBAYARAN BERHASIL', icon: 'rp' },
  { id: 3, label: 'TIKET DITERBITKAN', icon: 'ticket' },
  { id: 4, label: 'TIKET ANDA', icon: 'qr' }
];

const SAMPLE_TRANSACTIONS = [
  {
    id: 'sample-1',
    movie: 'STAR WARS: THE MANDALORIAN AND GROGU',
    poster: 'assets/posters/mandalorian.png',
    cinema: 'TENTREM MALL XXI',
    studio: 'STUDIO 1',
    ticketCount: 1,
    date: 'Minggu 24 Mei 2026',
    time: '14:25',
    dateTime: 'Minggu 24 Mei 2026, 14:25',
    type: 'film',
    status: 'active',
    step: 4
  },
  {
    id: 'sample-2',
    movie: 'AVATAR: FIRE AND ASH',
    poster: 'https://image.tmdb.org/t/p/w200/5PSoL2Lf2FzJNMXjpHUyKcKcBA7.jpg',
    cinema: 'PARAGON XXI',
    ticketCount: 2,
    dateTime: 'Minggu, 24 Mei 2026, 19:00',
    type: 'film',
    status: 'past'
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'promo',
    title: 'Cashback DANA Rp20.000',
    body: 'Bayar tiket bioskop pakai DANA dan dapatkan cashback senilai Rp20.000. Syarat dan ketentuan berlaku.',
    time: 'Baru saja',
    read: false,
    action: 'home'
  },
  {
    id: 'notif-2',
    type: 'ticket',
    title: 'Tiket Anda sudah aktif',
    body: 'STAR WARS: THE MANDALORIAN AND GROGU di TENTREM MALL XXI, Minggu 24 Mei 2026 pukul 14.25.',
    time: '30 menit lalu',
    read: false,
    action: 'tickets'
  },
  {
    id: 'notif-3',
    type: 'promo',
    title: 'Buy 1 Get 1 Free Ticket',
    body: 'Promo spesial untuk film TumbaltheDarkness of Universe. Periode 25 Mei 2026.',
    time: '2 jam lalu',
    read: false,
    action: 'home'
  },
  {
    id: 'notif-4',
    type: 'info',
    title: 'Dune: Part Two kini tayang',
    body: 'Nikmati petualangan epik Paul Atreides di bioskop favoritmu sekarang.',
    time: '1 hari lalu',
    read: true,
    action: 'detail',
    movieId: 1
  },
  {
    id: 'notif-5',
    type: 'payment',
    title: 'Pembayaran berhasil',
    body: 'Transaksi tiket film Anda telah dikonfirmasi. E-ticket siap digunakan.',
    time: '2 hari lalu',
    read: true,
    action: 'tickets'
  }
];

const SHOWTIMES = ['10:00', '12:30', '15:00', '17:30', '20:00', '22:30'];
const SEAT_PRICE = 35000;
const SERVICE_FEE = 4000;
const PAYMENT_TIMER_START = 397;
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'];
const SEATS_PER_ROW = 10;

const state = {
  user: null,
  currentMovie: null,
  selectedCinema: null,
  selectedDate: null,
  selectedTime: null,
  selectedSeats: [],
  occupiedSeats: generateOccupiedSeats(),
  heroIndex: 0,
  promoIndex: 0,
  guestFilter: 'all',
  homeFilter: 'all',
  previousScreen: 'guest',
  selectedCity: 'Semarang',
  bioskopTipDismissed: false,
  homeBioskopTipDismissed: false,
  favoriteCinemas: [],
  watchlist: [],
  homePromoIndex: 0,
  ticketTab: 'aktif',
  ticketFilter: 'film',
  transactions: [],
  notifications: [],
  detailTab: 'jadwal',
  cinemaSearch: ''
};

function generateOccupiedSeats() {
  const occupied = new Set();
  ['A', 'B'].forEach(row => {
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

function formatPrice(amount) {
  return 'Rp ' + amount.toLocaleString('id-ID');
}

function formatPriceCompact(amount) {
  return 'Rp' + amount.toLocaleString('id-ID');
}

function formatMovieScore(rating) {
  return (rating * 2).toFixed(1);
}

function getOrderTotal() {
  return state.selectedSeats.length * SEAT_PRICE + SERVICE_FEE;
}

let paymentTimerInterval = null;
let paymentTimerSeconds = PAYMENT_TIMER_START;

function updatePaymentTimerDisplay() {
  const el = document.getElementById('payment-timer');
  if (!el) return;
  const m = Math.floor(paymentTimerSeconds / 60);
  const s = paymentTimerSeconds % 60;
  el.textContent = `${String(m).padStart(2, '0')} : ${String(s).padStart(2, '0')}`;
}

function startPaymentTimer() {
  clearInterval(paymentTimerInterval);
  paymentTimerSeconds = PAYMENT_TIMER_START;
  updatePaymentTimerDisplay();
  paymentTimerInterval = setInterval(() => {
    if (paymentTimerSeconds <= 0) {
      clearInterval(paymentTimerInterval);
      return;
    }
    paymentTimerSeconds--;
    updatePaymentTimerDisplay();
  }, 1000);
}

function formatDate(date) {
  const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return {
    day: days[date.getDay()],
    date: date.getDate(),
    month: months[date.getMonth()],
    full: date.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  };
}

function navigateTo(screenId) {
  const current = document.querySelector('.screen.active');
  if (current && current.id !== 'screen-splash') {
    state.previousScreen = current.id.replace('screen-', '');
  }
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const screen = document.getElementById(`screen-${screenId}`);
  if (screen) screen.classList.add('active');
}

function isLoggedIn() {
  return state.user !== null;
}

function requireLogin() {
  if (!isLoggedIn()) {
    navigateTo('login');
    return false;
  }
  return true;
}

function goBackFromDetail() {
  navigateTo(isLoggedIn() ? 'home' : 'guest');
}

function goBackToDetail() {
  if (!state.currentMovie) {
    navigateTo(isLoggedIn() ? 'home' : 'guest');
    return;
  }
  renderDetailTabs();
  renderBookingSchedule();
  updateBuyTicketButton();
  navigateTo('detail');
}

function prepareScreen(screenId) {
  switch (screenId) {
    case 'guest':
      renderGuestHome();
      break;
    case 'home':
      if (isLoggedIn()) renderLoggedInHome();
      break;
    case 'tickets':
      renderTicketsPage();
      break;
    case 'detail':
      goBackToDetail();
      return false;
    case 'seats':
      renderSeatMap();
      break;
    case 'payment':
      renderPaymentSummary();
      break;
    case 'home-bioskop':
      renderLoggedInBioskop();
      break;
    case 'guest-bioskop':
      renderGuestBioskop();
      break;
    case 'notifications':
      renderNotifications();
      break;
  }
  return true;
}

function handleNavigation(target) {
  if (target === 'detail') {
    goBackToDetail();
    return;
  }
  if (prepareScreen(target)) {
    navigateTo(target);
  }
}

function goBack() {
  const prev = state.previousScreen;
  if (!prev || prev === 'splash') {
    navigateTo(isLoggedIn() ? 'home' : 'guest');
    return;
  }
  if (prepareScreen(prev)) {
    navigateTo(prev);
  }
}

function renderMovieCard(movie) {
  return `
    <article class="movie-card" data-movie-id="${movie.id}">
      <div class="movie-poster">
        <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
        <span class="movie-rating">★ ${movie.rating}</span>
      </div>
      <div class="movie-info">
        <h4>${movie.title}</h4>
        <p>${movie.genre[0]}</p>
      </div>
    </article>
  `;
}

function bindMovieCards(selector) {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener('click', () => openMovieDetail(+card.dataset.movieId));
  });
}

function buildPromoSlidesHTML() {
  return PROMOS.map(p => {
    if (p.type === 'dana') {
      return `
        <div class="promo-slide promo-slide--dana">
          <div class="promo-slide-content">
            <div class="promo-brand">${p.brand}</div>
            <h4>${p.title}</h4>
            <p>${p.subtitle}</p>
          </div>
        </div>
      `;
    }
    return `
      <div class="promo-slide promo-slide--bogo">
        <div class="promo-slide-content">
          <h4>${p.title}</h4>
          <p>${p.movie}</p>
          <p>${p.subtitle}</p>
        </div>
      </div>
    `;
  }).join('');
}

function renderHomePromoCarousel() {
  const track = document.getElementById('home-promo-track');
  const dots = document.getElementById('home-promo-dots');
  if (!track || !dots) return;

  track.innerHTML = buildPromoSlidesHTML();
  dots.innerHTML = PROMOS.map((_, i) =>
    `<button class="promo-dot${i === 0 ? ' active' : ''}" data-index="${i}"></button>`
  ).join('');

  dots.querySelectorAll('.promo-dot').forEach(dot => {
    dot.addEventListener('click', () => setHomePromoSlide(+dot.dataset.index));
  });

  startHomePromoAutoplay();
}

function setHomePromoSlide(index) {
  state.homePromoIndex = index % PROMOS.length;
  const track = document.getElementById('home-promo-track');
  if (track) track.style.transform = `translateX(-${state.homePromoIndex * 100}%)`;
  document.querySelectorAll('#home-promo-dots .promo-dot').forEach((d, i) => {
    d.classList.toggle('active', i === state.homePromoIndex);
  });
}

let homePromoInterval;
function startHomePromoAutoplay() {
  clearInterval(homePromoInterval);
  homePromoInterval = setInterval(() => {
    setHomePromoSlide((state.homePromoIndex + 1) % PROMOS.length);
  }, 5000);
}

function getFilteredMovies(filter, searchInputId) {
  let movies = MOVIES.filter(m => m.status === 'now');

  if (filter === 'watchlist') {
    movies = movies.filter(m => state.watchlist.includes(m.id));
  } else if (filter !== 'all') {
    movies = movies.filter(m => m.cinemas && m.cinemas.includes(filter));
  }

  const searchEl = document.getElementById(searchInputId);
  const query = searchEl?.value.toLowerCase() || '';
  if (query) {
    movies = movies.filter(m => m.title.toLowerCase().includes(query));
  }

  return movies;
}

function renderMovieScroll(containerId, movies) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (movies.length === 0) {
    container.innerHTML = '<p class="guest-empty">Tidak ada film ditemukan</p>';
    return;
  }

  container.innerHTML = movies.map(m => `
    <div class="movie-scroll-item" data-movie-id="${m.id}">
      <img src="${m.poster}" alt="${m.title}" loading="lazy">
      <p>${m.title}</p>
    </div>
  `).join('');

  container.querySelectorAll('.movie-scroll-item').forEach(item => {
    item.addEventListener('click', () => openMovieDetail(+item.dataset.movieId));
  });
}

function renderHomeMovies() {
  const movies = getFilteredMovies(state.homeFilter, 'home-search');
  renderMovieScroll('home-movies', movies);
}

function renderLoggedInHome() {
  renderHomePromoCarousel();
  renderHomeMovies();
  updateLocationLabel();
}

function renderGuestMovies() {
  if (state.guestFilter === 'watchlist' && !isLoggedIn()) {
    renderMovieScroll('guest-movies', []);
    return;
  }
  renderMovieScroll('guest-movies', getFilteredMovies(state.guestFilter, 'guest-search'));
}

function renderPromoCarousel() {
  const track = document.getElementById('promo-track');
  const dots = document.getElementById('promo-dots');
  if (!track || !dots) return;

  track.innerHTML = buildPromoSlidesHTML();

  dots.innerHTML = PROMOS.map((_, i) =>
    `<button class="promo-dot${i === 0 ? ' active' : ''}" data-index="${i}"></button>`
  ).join('');

  dots.querySelectorAll('.promo-dot').forEach(dot => {
    dot.addEventListener('click', () => setPromoSlide(+dot.dataset.index));
  });

  startPromoAutoplay();
}

function setPromoSlide(index) {
  state.promoIndex = index % PROMOS.length;
  const track = document.getElementById('promo-track');
  if (track) track.style.transform = `translateX(-${state.promoIndex * 100}%)`;
  document.querySelectorAll('.promo-dot').forEach((d, i) => {
    d.classList.toggle('active', i === state.promoIndex);
  });
}

let promoInterval;
function startPromoAutoplay() {
  clearInterval(promoInterval);
  promoInterval = setInterval(() => {
    setPromoSlide((state.promoIndex + 1) % PROMOS.length);
  }, 5000);
}

function getCinemasByCity(city) {
  return CINEMAS.filter(c => c.city === city);
}

function initFavoriteCinemas() {
  if (state.favoriteCinemas.length > 0) return;
  state.favoriteCinemas = CINEMAS
    .filter(c => c.defaultFavorite)
    .map(c => c.id);
}

function isFavoriteCinema(id) {
  return state.favoriteCinemas.includes(id);
}

function toggleFavoriteCinema(id) {
  const idx = state.favoriteCinemas.indexOf(id);
  if (idx >= 0) state.favoriteCinemas.splice(idx, 1);
  else state.favoriteCinemas.push(id);
  renderLoggedInBioskop();
}

function getSortedCinemas(city, searchQuery) {
  let cinemas = getCinemasByCity(city);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    cinemas = cinemas.filter(c =>
      c.name.toLowerCase().includes(q) || c.address.toLowerCase().includes(q)
    );
  }
  return cinemas.sort((a, b) => {
    const aFav = isFavoriteCinema(a.id) ? 0 : 1;
    const bFav = isFavoriteCinema(b.id) ? 0 : 1;
    return aFav - bFav || a.name.localeCompare(b.name);
  });
}

function renderStarIcon(favorite) {
  if (favorite) {
    return `<svg class="cinema-star cinema-star--active" width="22" height="22" viewBox="0 0 24 24" fill="#F2994A"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
  }
  return `<svg class="cinema-star" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" stroke-width="1.5"/></svg>`;
}

function renderLoggedInBioskop() {
  const tipBanner = document.getElementById('home-bioskop-tip-banner');
  const list = document.getElementById('home-cinema-list');
  if (!list) return;

  initFavoriteCinemas();

  if (tipBanner) {
    tipBanner.classList.toggle('hidden', state.homeBioskopTipDismissed);
  }

  const searchQuery = document.getElementById('home-bioskop-search')?.value || '';
  const cinemas = getSortedCinemas(state.selectedCity, searchQuery);

  if (cinemas.length === 0) {
    list.innerHTML = '';
    return;
  }

  list.innerHTML = cinemas.map(c => {
    const fav = isFavoriteCinema(c.id);
    return `
      <div class="cinema-item" data-cinema-id="${c.id}">
        <button class="cinema-fav-btn" type="button" aria-label="${fav ? 'Hapus favorit' : 'Tandai favorit'}" data-fav-id="${c.id}">
          ${renderStarIcon(fav)}
        </button>
        <span class="cinema-item-name">${c.name}</span>
        <svg class="cinema-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
    `;
  }).join('');

  list.querySelectorAll('.cinema-fav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavoriteCinema(+btn.dataset.favId);
    });
  });
}

function renderGuestBioskop() {
  const tipBanner = document.getElementById('bioskop-tip-banner');
  const emptyState = document.getElementById('bioskop-empty-state');
  const list = document.getElementById('bioskop-list');

  if (tipBanner) {
    tipBanner.classList.toggle('hidden', state.bioskopTipDismissed);
  }

  if (list) list.hidden = true;
  if (emptyState) {
    emptyState.hidden = false;
    emptyState.querySelector('p').textContent = 'Tidak ada lokasi tersedia';
  }
}

function buildLocationListHTML() {
  return CITIES.map(city => `
    <li>
      <button
        class="location-item${city === state.selectedCity ? ' active' : ''}"
        type="button"
        role="option"
        aria-selected="${city === state.selectedCity}"
        data-city="${city}"
      >${city}</button>
    </li>
  `).join('');
}

function renderLocationList() {
  document.querySelectorAll('.location-list').forEach(list => {
    list.innerHTML = buildLocationListHTML();
    list.querySelectorAll('.location-item').forEach(item => {
      item.addEventListener('click', () => selectCity(item.dataset.city));
    });
  });
}

function updateLocationLabel() {
  document.querySelectorAll('.guest-location-label').forEach(label => {
    label.textContent = state.selectedCity;
  });
}

function closeAllLocationDropdowns() {
  document.querySelectorAll('.location-dropdown').forEach(d => { d.hidden = true; });
  document.querySelectorAll('.guest-location').forEach(btn => {
    btn.setAttribute('aria-expanded', 'false');
  });
}

function openLocationDropdown(wrap) {
  closeAllLocationDropdowns();
  renderLocationList();
  const dropdown = wrap.querySelector('.location-dropdown');
  const btn = wrap.querySelector('.guest-location');
  if (dropdown) dropdown.hidden = false;
  if (btn) btn.setAttribute('aria-expanded', 'true');
}

function selectCity(city) {
  state.selectedCity = city;
  updateLocationLabel();
  closeAllLocationDropdowns();
  renderLocationList();
  if (document.getElementById('screen-guest-bioskop')?.classList.contains('active')) {
    renderGuestBioskop();
  }
  if (document.getElementById('screen-home-bioskop')?.classList.contains('active')) {
    renderLoggedInBioskop();
  }
  if (document.getElementById('screen-home')?.classList.contains('active')) {
    renderHomeMovies();
  }
}

function setupLocationPicker() {
  renderLocationList();
  updateLocationLabel();

  document.querySelectorAll('.guest-location-wrap').forEach(wrap => {
    const btn = wrap.querySelector('.guest-location');
    const dropdown = wrap.querySelector('.location-dropdown');
    if (!btn || !dropdown) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (dropdown.hidden) openLocationDropdown(wrap);
      else closeAllLocationDropdowns();
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.guest-location-wrap')) closeAllLocationDropdowns();
  });
}

function setupBioskopTip() {
  const btn = document.getElementById('btn-mengerti');
  if (btn) {
    btn.addEventListener('click', () => {
      state.bioskopTipDismissed = true;
      document.getElementById('bioskop-tip-banner')?.classList.add('hidden');
    });
  }

  const homeBtn = document.getElementById('btn-mengerti-home');
  if (homeBtn) {
    homeBtn.addEventListener('click', () => {
      state.homeBioskopTipDismissed = true;
      document.getElementById('home-bioskop-tip-banner')?.classList.add('hidden');
    });
  }

  const homeBioskopSearch = document.getElementById('home-bioskop-search');
  if (homeBioskopSearch) {
    homeBioskopSearch.addEventListener('input', renderLoggedInBioskop);
  }
}

function renderGuestHome() {
  renderPromoCarousel();
  renderGuestMovies();
}

function formatDurationLabel(duration) {
  const match = duration.match(/(\d+)/);
  if (!match) return duration;
  const mins = parseInt(match[1], 10);
  const hours = Math.floor(mins / 60);
  const remain = mins % 60;
  if (hours === 0) return `${remain} Menit`;
  if (remain === 0) return `${hours} Jam`;
  return `${hours} Jam ${remain} Menit`;
}

function formatBookingDayLabel(date, index) {
  if (index === 0) return 'HARI INI';
  const days = ['MIN', 'SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB'];
  return days[date.getDay()];
}

function getCinemaShowtimes(cinemaId) {
  const pool = ['10.30', '11.45', '13.00', '14.25', '16.00', '17.30', '19.00', '20.15'];
  const start = cinemaId % 5;
  return pool.slice(start, start + 3);
}

function openMovieDetail(movieId) {
  const movie = MOVIES.find(m => m.id === movieId);
  if (!movie) return;
  state.currentMovie = movie;
  state.selectedCinema = null;
  state.selectedTime = null;
  state.detailTab = state.detailTab || 'jadwal';

  const poster = document.getElementById('detail-poster');
  if (poster) {
    poster.src = movie.poster;
    poster.alt = movie.title;
  }

  document.getElementById('detail-title').textContent = movie.title.toUpperCase();
  document.getElementById('detail-genre').textContent = movie.genre.join(', ');
  document.getElementById('detail-duration').textContent = formatDurationLabel(movie.duration);
  document.getElementById('detail-director').textContent = movie.director || '—';
  document.getElementById('detail-age').textContent = movie.ageRating || 'SU';
  document.getElementById('detail-synopsis').textContent = movie.synopsis;
  document.getElementById('detail-watchlist-count').textContent =
    `${(movie.watchlistCount || 1200).toLocaleString('id-ID')} Orang`;

  updateWatchlistButton();
  renderDetailTabs();
  renderBookingSchedule();
  updateBuyTicketButton();
  navigateTo('detail');
}

function updateWatchlistButton() {
  const btn = document.getElementById('detail-watchlist');
  if (!btn || !state.currentMovie) return;
  const inList = state.watchlist.includes(state.currentMovie.id);
  btn.classList.toggle('active', inList);
  btn.querySelector('svg path').setAttribute('fill', inList ? '#EB5757' : 'none');
}

function renderDetailTabs() {
  document.querySelectorAll('.detail-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.detailTab === state.detailTab);
  });
  const sinopsis = document.getElementById('detail-panel-sinopsis');
  const jadwal = document.getElementById('detail-panel-jadwal');
  if (sinopsis) sinopsis.hidden = state.detailTab !== 'sinopsis';
  if (jadwal) jadwal.hidden = state.detailTab !== 'jadwal';
}

function renderBookingSchedule() {
  initFavoriteCinemas();

  const dateScroll = document.getElementById('booking-date-scroll');
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    dates.push(d);
  }

  if (!state.selectedDate) {
    state.selectedDate = dates[1]?.toISOString().split('T')[0] || dates[0].toISOString().split('T')[0];
  }

  if (dateScroll) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    dateScroll.innerHTML = dates.map((d, i) => {
      const iso = d.toISOString().split('T')[0];
      const active = state.selectedDate === iso;
      return `
        <button class="booking-date-item${active ? ' active' : ''}" type="button" data-date="${iso}">
          <span class="booking-date-num">${d.getDate()} ${months[d.getMonth()]}</span>
          <span class="booking-date-day">${formatBookingDayLabel(d, i)}</span>
        </button>
      `;
    }).join('');

    dateScroll.querySelectorAll('.booking-date-item').forEach(item => {
      item.addEventListener('click', () => {
        state.selectedDate = item.dataset.date;
        state.selectedTime = null;
        state.selectedCinema = null;
        renderBookingSchedule();
        updateBuyTicketButton();
      });
    });
  }

  const searchQuery = document.getElementById('schedule-cinema-search')?.value || '';
  let cinemas = getSortedCinemas(state.selectedCity, searchQuery);
  cinemas = cinemas.filter(c => !state.currentMovie?.cinemas || state.currentMovie.cinemas.includes(c.brand));

  const container = document.getElementById('booking-cinema-schedule');
  if (!container) return;

  if (cinemas.length === 0) {
    container.innerHTML = '<p class="booking-empty">Tidak ada bioskop ditemukan.</p>';
    return;
  }

  container.innerHTML = cinemas.map(c => {
    const fav = isFavoriteCinema(c.id);
    const showtimes = getCinemaShowtimes(c.id);
    const timesHTML = showtimes.map(time => {
      const selected = state.selectedCinema === c.id && state.selectedTime === time;
      return `<button class="showtime-slot${selected ? ' active' : ''}" type="button" data-cinema-id="${c.id}" data-time="${time}">${time}</button>`;
    }).join('');

    return `
      <div class="booking-cinema-card">
        <div class="booking-cinema-header">
          <div class="booking-cinema-name">
            ${fav ? '<svg class="cinema-star-inline" width="16" height="16" viewBox="0 0 24 24" fill="#F2994A"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>' : ''}
            <span>${c.name}</span>
          </div>
          <span class="cinema-brand-badge">${c.brand}</span>
        </div>
        <div class="booking-cinema-meta">
          <span class="format-badge">2D</span>
          <span class="price-badge">${formatPrice(SEAT_PRICE)}</span>
        </div>
        <div class="showtime-row">${timesHTML}</div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.showtime-slot').forEach(slot => {
    slot.addEventListener('click', () => {
      state.selectedCinema = +slot.dataset.cinemaId;
      state.selectedTime = slot.dataset.time;
      renderBookingSchedule();
      updateBuyTicketButton();
    });
  });
}

function updateBuyTicketButton() {
  const btn = document.getElementById('buy-ticket');
  if (btn) btn.disabled = !(state.selectedCinema && state.selectedDate && state.selectedTime);
}

function setupDetailPage() {
  document.querySelectorAll('[data-detail-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      state.detailTab = tab.dataset.detailTab;
      renderDetailTabs();
    });
  });

  const watchlistBtn = document.getElementById('detail-watchlist');
  if (watchlistBtn) {
    watchlistBtn.addEventListener('click', () => {
      if (!requireLogin()) return;
      const id = state.currentMovie?.id;
      if (!id) return;
      const idx = state.watchlist.indexOf(id);
      if (idx >= 0) state.watchlist.splice(idx, 1);
      else state.watchlist.push(id);
      updateWatchlistButton();
    });
  }

  const cinemaSearch = document.getElementById('schedule-cinema-search');
  if (cinemaSearch) {
    cinemaSearch.addEventListener('input', () => {
      renderBookingSchedule();
    });
  }
}

function updateSeatHeader() {
  const cinema = CINEMAS.find(c => c.id === state.selectedCinema);
  const cinemaEl = document.getElementById('seat-cinema-name');
  const dateEl = document.getElementById('seat-datetime');

  if (cinemaEl) cinemaEl.textContent = cinema?.name || 'BIOSKOP';
  if (dateEl && state.selectedDate && state.selectedTime) {
    const d = new Date(state.selectedDate);
    const f = formatDate(d);
    dateEl.textContent = `${f.date} ${f.month} | ${state.selectedTime}`;
  }
}

function renderSeatMap() {
  updateSeatHeader();
  const map = document.getElementById('seat-map');
  map.innerHTML = ROWS.map(row => {
    const seats = [];
    for (let i = 1; i <= SEATS_PER_ROW; i++) {
      const id = `${row}${i}`;
      let cls = 'available';
      if (state.occupiedSeats.has(id)) cls = 'occupied';
      else if (state.selectedSeats.includes(id)) cls = 'selected';
      seats.push(`<button class="seat ${cls}" data-seat="${id}" ${cls === 'occupied' ? 'disabled' : ''}>${id}</button>`);
    }
    return `<div class="seat-row"><span class="row-label">${row}</span><div class="seat-row-seats">${seats.join('')}</div></div>`;
  }).join('');

  map.querySelectorAll('.seat.available, .seat.selected').forEach(seat => {
    seat.addEventListener('click', () => toggleSeat(seat.dataset.seat));
  });

  updateSeatSummary();
}

function toggleSeat(seatId) {
  const idx = state.selectedSeats.indexOf(seatId);
  if (idx >= 0) {
    state.selectedSeats.splice(idx, 1);
  } else if (state.selectedSeats.length < 6) {
    state.selectedSeats.push(seatId);
  }
  renderSeatMap();
}

function updateSeatSummary() {
  const count = state.selectedSeats.length;
  const total = count * SEAT_PRICE;
  const totalEl = document.getElementById('seat-total');
  const pickedEl = document.getElementById('seat-picked-list');
  const confirmBtn = document.getElementById('confirm-seats');

  if (totalEl) totalEl.textContent = count > 0 ? formatPriceCompact(total) : 'Rp0';
  if (pickedEl) pickedEl.textContent = count > 0 ? state.selectedSeats.join(', ') : '—';
  if (confirmBtn) confirmBtn.disabled = count === 0;
}

function renderPaymentSummary() {
  const movie = state.currentMovie;
  const cinema = CINEMAS.find(c => c.id === state.selectedCinema);
  const dateObj = new Date(state.selectedDate);
  const f = formatDate(dateObj);
  const ticketCount = state.selectedSeats.length;
  const grandTotal = getOrderTotal();
  const seats = state.selectedSeats.join(', ');

  document.getElementById('order-movie-info').innerHTML = `
    <img class="order-movie-poster" src="${movie.poster}" alt="${movie.title}">
    <div class="order-movie-details">
      <h3 class="order-movie-title">${movie.title.toUpperCase()}</h3>
      <div class="order-movie-meta">
        <span class="order-movie-rating">★ ${formatMovieScore(movie.rating)}</span>
        <span class="order-age-badge">${movie.ageRating || 'SU'}</span>
      </div>
      <p class="order-movie-cinema">${cinema.name}, STUDIO 1</p>
      <p class="order-movie-schedule">${f.date} ${f.month} | ${state.selectedTime}</p>
    </div>
  `;

  document.getElementById('order-transaction').innerHTML = `
    <h3 class="order-card-title">Detail Transaksi</h3>
    <div class="order-tx-row">
      <span class="order-tx-label">${ticketCount} TIKET</span>
      <span class="order-tx-value">${seats}</span>
    </div>
    <div class="order-tx-row">
      <span class="order-tx-label">KURSI REGULER</span>
      <span class="order-tx-value">${formatPriceCompact(SEAT_PRICE)} x ${ticketCount}</span>
    </div>
    <div class="order-tx-row order-tx-row--fee">
      <div class="order-tx-fee-label">
        <span>BIAYA LAYANAN</span>
        <small>Untuk membantu peningkatan pelayanan kami</small>
      </div>
      <span class="order-tx-value">${formatPriceCompact(SERVICE_FEE)} x 1</span>
    </div>
    <div class="order-tx-divider"></div>
    <div class="order-tx-row order-tx-row--total">
      <span class="order-tx-label">TOTAL BAYAR</span>
      <span class="order-tx-value">${formatPriceCompact(grandTotal)}</span>
    </div>
  `;

  startPaymentTimer();
}

function generateQRCode(container) {
  const size = 21;
  container.innerHTML = '';
  const pattern = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const isCorner = (x < 7 && y < 7) || (x > size - 8 && y < 7) || (x < 7 && y > size - 8);
      const isCornerRing = isCorner && (
        x === 0 || x === 6 || y === 0 || y === 6 ||
        (x > size - 8 && (x === size - 7 || x === size - 1)) ||
        (y > size - 8 && (y === size - 7 || y === size - 1))
      );
      const isCornerInner = isCorner && x >= 2 && x <= 4 && y >= 2 && y <= 4;
      const isCornerInner2 = isCorner && x >= size - 5 && x <= size - 3 && y >= 2 && y <= 4;
      const isCornerInner3 = isCorner && x >= 2 && x <= 4 && y >= size - 5 && y <= size - 3;
      const filled = isCornerRing || isCornerInner || isCornerInner2 || isCornerInner3 || Math.random() > 0.55;
      const cell = document.createElement('div');
      cell.className = `qr-cell${filled ? ' filled' : ''}`;
      container.appendChild(cell);
    }
  }
}

function renderTicket() {
  const movie = state.currentMovie;
  const cinema = CINEMAS.find(c => c.id === state.selectedCinema);
  const dateObj = new Date(state.selectedDate);
  const ticketId = 'CB-' + Date.now().toString(36).toUpperCase();
  const total = getOrderTotal();

  generateQRCode(document.getElementById('ticket-qr'));

  document.getElementById('ticket-info').innerHTML = `
    <div class="ticket-info-row"><span class="label">Film</span><span>${movie.title}</span></div>
    <div class="ticket-info-row"><span class="label">Bioskop</span><span>${cinema.name}</span></div>
    <div class="ticket-info-row"><span class="label">Tanggal</span><span>${formatDate(dateObj).full}</span></div>
    <div class="ticket-info-row"><span class="label">Jam</span><span>${state.selectedTime}</span></div>
    <div class="ticket-info-row"><span class="label">Kursi</span><span>${state.selectedSeats.join(', ')}</span></div>
    <div class="ticket-info-row"><span class="label">Total</span><span>${formatPrice(total)}</span></div>
  `;
  document.getElementById('ticket-id').textContent = `Booking ID: ${ticketId}`;

  const ticket = {
    id: ticketId,
    movie: movie.title.toUpperCase(),
    poster: movie.poster,
    cinema: cinema.name,
    studio: 'STUDIO 1',
    ticketCount: state.selectedSeats.length,
    dateTime: `${formatDate(dateObj).full}, ${state.selectedTime}`,
    date: formatDate(dateObj).full,
    time: state.selectedTime,
    seats: [...state.selectedSeats],
    total,
    type: 'film',
    status: 'active',
    step: 4
  };
  state.transactions.unshift(ticket);
  addNotification({
    id: 'notif-' + Date.now(),
    type: 'payment',
    title: 'Pembayaran berhasil',
    body: `Tiket ${movie.title.toUpperCase()} di ${cinema.name} telah dikonfirmasi. Lihat e-ticket Anda sekarang.`,
    action: 'tickets'
  });
  renderTicketsPage();
}

function getAllTransactions() {
  const userIds = new Set(state.transactions.map(t => t.id));
  const samples = SAMPLE_TRANSACTIONS.filter(s => !userIds.has(s.id));
  return [...state.transactions, ...samples];
}

function getFilteredTransactions(onlyActive) {
  let items = getAllTransactions().filter(t => t.type === state.ticketFilter);
  if (onlyActive) items = items.filter(t => t.status === 'active');

  const query = document.getElementById('ticket-search')?.value.toLowerCase() || '';
  if (query) {
    items = items.filter(t =>
      t.movie.toLowerCase().includes(query) ||
      t.cinema.toLowerCase().includes(query)
    );
  }
  return items;
}

function getStatusStepIcon(type) {
  const icons = {
    clock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    rp: '<span class="status-rp-icon">Rp</span>',
    ticket: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 9a3 3 0 013-3h14a3 3 0 013 3v1H3V9zM3 11h18v4a3 3 0 01-3 3H6a3 3 0 01-3-3v-4z" stroke="currentColor" stroke-width="2"/></svg>',
    qr: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" stroke="currentColor" stroke-width="2"/><rect x="14" y="3" width="7" height="7" stroke="currentColor" stroke-width="2"/><rect x="3" y="14" width="7" height="7" stroke="currentColor" stroke-width="2"/><path d="M14 14h3v3h-3zM17 17h3v3h-3zM14 20h3" stroke="currentColor" stroke-width="2"/></svg>'
  };
  return icons[type] || '';
}

function openExistingTicket(t) {
  generateQRCode(document.getElementById('ticket-qr'));
  document.getElementById('ticket-info').innerHTML = `
    <div class="ticket-info-row"><span class="label">Film</span><span>${t.movie}</span></div>
    <div class="ticket-info-row"><span class="label">Bioskop</span><span>${t.cinema}${t.studio ? ', ' + t.studio : ''}</span></div>
    <div class="ticket-info-row"><span class="label">Tanggal</span><span>${t.date || t.dateTime}</span></div>
    <div class="ticket-info-row"><span class="label">Jam</span><span>${t.time || '—'}</span></div>
    <div class="ticket-info-row"><span class="label">Kursi</span><span>${t.seats ? t.seats.join(', ') : '—'}</span></div>
    ${t.total ? `<div class="ticket-info-row"><span class="label">Total</span><span>${formatPrice(t.total)}</span></div>` : ''}
  `;
  document.getElementById('ticket-id').textContent = `Booking ID: ${t.id}`;
  navigateTo('ticket');
}

function renderActiveTicketCard(t) {
  const currentStep = t.step || 4;
  const cinemaLine = `Bioskop ${t.cinema}${t.studio ? ', ' + t.studio : ''}`;
  const dateLine = t.date || t.dateTime?.split(',')[0] || '';
  const timeLine = t.time ? `Jam ${t.time}` : '';

  const stepsHtml = TICKET_STATUS_STEPS.map(step => {
    const isActive = step.id === currentStep;
    const classes = ['status-step'];
    if (isActive) classes.push('active');
    else classes.push('muted');
    const attrs = step.id === 4 ? ` data-open-ticket="${t.id}" role="button" tabindex="0"` : '';
    return `
      <div class="${classes.join(' ')}"${attrs}>
        <div class="status-step-icon">${getStatusStepIcon(step.icon)}</div>
        <span class="status-step-label">${step.label}</span>
      </div>
    `;
  }).join('');

  return `
    <article class="active-ticket-card">
      <div class="active-ticket-main">
        <img class="active-ticket-poster" src="${t.poster}" alt="${t.movie}" loading="lazy">
        <div class="active-ticket-info">
          <h4 class="active-ticket-title">${t.movie}</h4>
          <p class="active-ticket-date">${dateLine}</p>
          <p class="active-ticket-cinema">${cinemaLine}</p>
          <p class="active-ticket-time">${timeLine}</p>
        </div>
      </div>
      <div class="ticket-status-bar">${stepsHtml}</div>
      <p class="ticket-status-hint">SILAHKAN KLIK <button type="button" class="ticket-status-link" data-open-ticket="${t.id}">TIKET ANDA</button> UNTUK MELIHAT QR TIKET ANDA</p>
    </article>
  `;
}

function bindActiveTicketActions(container) {
  if (!container) return;
  container.querySelectorAll('[data-open-ticket]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const ticket = getAllTransactions().find(t => t.id === el.dataset.openTicket);
      if (ticket) openExistingTicket(ticket);
    });
    if (el.tagName === 'DIV') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          el.click();
        }
      });
    }
  });
}

function renderTransactionItem(t) {
  return `
    <div class="transaction-item">
      <img class="transaction-poster" src="${t.poster}" alt="${t.movie}" loading="lazy">
      <div class="transaction-info">
        <h4 class="transaction-title">${t.movie}</h4>
        <p class="transaction-meta">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9" r="2.5" stroke="currentColor" stroke-width="2"/></svg>
          ${t.cinema}
        </p>
        <p class="transaction-meta">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M2 9a3 3 0 013-3h14a3 3 0 013 3v1H2V9zM2 11h20v4a3 3 0 01-3 3H5a3 3 0 01-3-3v-4z" stroke="currentColor" stroke-width="2"/></svg>
          TIKET (${t.ticketCount})
        </p>
        <p class="transaction-datetime">${t.dateTime}</p>
      </div>
    </div>
  `;
}

function renderTicketsPage() {
  const aktifEmpty = document.getElementById('ticket-aktif-empty');
  const aktifList = document.getElementById('ticket-aktif-list');
  const transaksiList = document.getElementById('ticket-transaksi-list');
  const panelAktif = document.getElementById('ticket-panel-aktif');
  const panelTransaksi = document.getElementById('ticket-panel-transaksi');

  document.querySelectorAll('.ticket-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.ticketTab === state.ticketTab);
  });

  document.querySelectorAll('#ticket-sub-filters .filter-chip').forEach(chip => {
    chip.classList.toggle('active', chip.dataset.ticketFilter === state.ticketFilter);
  });

  if (panelAktif) panelAktif.hidden = state.ticketTab !== 'aktif';
  if (panelTransaksi) panelTransaksi.hidden = state.ticketTab !== 'transaksi';

  const activeTickets = getFilteredTransactions(true);
  const allTransactions = getFilteredTransactions(false);

  if (state.ticketFilter !== 'film') {
    if (aktifEmpty) aktifEmpty.hidden = true;
    if (aktifList) {
      aktifList.innerHTML = '<p class="ticket-filter-empty">Belum ada tiket untuk kategori ini.</p>';
    }
    if (transaksiList) {
      transaksiList.innerHTML = '<p class="ticket-filter-empty">Belum ada transaksi untuk kategori ini.</p>';
    }
    return;
  }

  if (aktifEmpty) aktifEmpty.hidden = false;

  if (aktifList) {
    aktifList.innerHTML = activeTickets.length > 0
      ? activeTickets.map(renderActiveTicketCard).join('')
      : '';
    bindActiveTicketActions(aktifList);
  }

  if (transaksiList) {
    if (allTransactions.length === 0) {
      transaksiList.innerHTML = '<p class="ticket-filter-empty">Belum ada transaksi.</p>';
    } else {
      transaksiList.innerHTML = allTransactions.map(renderTransactionItem).join('');
    }
  }
}

function renderTicketsList() {
  renderTicketsPage();
}

function setupTicketTabs() {
  document.querySelectorAll('[data-ticket-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      state.ticketTab = tab.dataset.ticketTab;
      renderTicketsPage();
    });
  });

  document.querySelectorAll('[data-ticket-filter]').forEach(chip => {
    chip.addEventListener('click', () => {
      state.ticketFilter = chip.dataset.ticketFilter;
      renderTicketsPage();
    });
  });

  const ticketSearch = document.getElementById('ticket-search');
  if (ticketSearch) ticketSearch.addEventListener('input', renderTicketsPage);

  document.querySelectorAll('.btn-lihat-film').forEach(btn => {
    btn.addEventListener('click', () => {
      renderLoggedInHome();
      navigateTo('home');
    });
  });
}

function updateProfile() {
  if (!state.user) return;
  const initial = state.user.name.charAt(0).toUpperCase();
  document.getElementById('profile-avatar').textContent = initial;
  document.getElementById('profile-name').textContent = state.user.name;
  document.getElementById('profile-email').textContent = state.user.email;
}

function initNotifications() {
  if (state.notifications.length === 0) {
    state.notifications = DEFAULT_NOTIFICATIONS.map(n => ({ ...n }));
  }
  updateNotifBadges();
}

function getUnreadNotifCount() {
  return state.notifications.filter(n => !n.read).length;
}

function updateNotifBadges() {
  const count = getUnreadNotifCount();
  document.querySelectorAll('.notif-badge').forEach(badge => {
    if (count > 0) {
      badge.hidden = false;
      badge.textContent = count > 9 ? '9+' : String(count);
    } else {
      badge.hidden = true;
      badge.textContent = '';
    }
  });
}

function getNotifIcon(type) {
  const icons = {
    promo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M20 12v8H4v-8M12 22V2M12 2L8 6h8l-4-4z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ticket: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M2 9a3 3 0 013-3h14a3 3 0 013 3v1H2V9zM2 11h20v4a3 3 0 01-3 3H5a3 3 0 01-3-3v-4z" stroke="currentColor" stroke-width="2"/></svg>',
    payment: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M8 12l3 3 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    info: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 8v4M12 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  return icons[type] || icons.info;
}

function addNotification(notif) {
  state.notifications.unshift({
    read: false,
    time: 'Baru saja',
    ...notif
  });
  updateNotifBadges();
}

function markNotificationRead(id) {
  const notif = state.notifications.find(n => n.id === id);
  if (notif) notif.read = true;
  updateNotifBadges();
}

function markAllNotificationsRead() {
  state.notifications.forEach(n => { n.read = true; });
  updateNotifBadges();
  renderNotifications();
}

function handleNotificationAction(notif) {
  markNotificationRead(notif.id);
  switch (notif.action) {
    case 'tickets':
      state.ticketTab = 'aktif';
      renderTicketsPage();
      navigateTo('tickets');
      break;
    case 'detail':
      if (notif.movieId) openMovieDetail(notif.movieId);
      break;
    case 'home':
    default:
      renderLoggedInHome();
      navigateTo('home');
      break;
  }
}

function renderNotifications() {
  const list = document.getElementById('notif-list');
  if (!list) return;

  if (state.notifications.length === 0) {
    list.innerHTML = `
      <div class="notif-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <p>Belum ada notifikasi</p>
        <span>Notifikasi promo dan tiket akan muncul di sini</span>
      </div>
    `;
    return;
  }

  list.innerHTML = state.notifications.map(n => `
    <button class="notif-item${n.read ? '' : ' unread'}" type="button" data-notif-id="${n.id}">
      <div class="notif-item-icon notif-item-icon--${n.type}">${getNotifIcon(n.type)}</div>
      <div class="notif-item-body">
        <div class="notif-item-top">
          <h4 class="notif-item-title">${n.title}</h4>
          ${n.read ? '' : '<span class="notif-unread-dot"></span>'}
        </div>
        <p class="notif-item-text">${n.body}</p>
        <span class="notif-item-time">${n.time}</span>
      </div>
    </button>
  `).join('');

  list.querySelectorAll('[data-notif-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const notif = state.notifications.find(n => n.id === btn.dataset.notifId);
      if (notif) handleNotificationAction(notif);
    });
  });
}

function openNotifications() {
  if (!requireLogin()) return;
  initNotifications();
  renderNotifications();
  navigateTo('notifications');
}

function setupNotifications() {
  document.querySelectorAll('.js-open-notifications').forEach(btn => {
    btn.addEventListener('click', openNotifications);
  });

  document.getElementById('notif-back')?.addEventListener('click', goBack);
  document.getElementById('mark-all-read')?.addEventListener('click', markAllNotificationsRead);
}

function setupOTPInputs() {
  const inputs = document.querySelectorAll('.otp-digit');
  inputs.forEach((input, i) => {
    input.addEventListener('input', () => {
      input.value = input.value.replace(/\D/g, '').slice(0, 1);
      if (input.value && i < inputs.length - 1) inputs[i + 1].focus();
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && i > 0) inputs[i - 1].focus();
    });
  });
}

function setupSearch() {
  const guestSearch = document.getElementById('guest-search');
  if (guestSearch) guestSearch.addEventListener('input', renderGuestMovies);

  const homeSearch = document.getElementById('home-search');
  if (homeSearch) homeSearch.addEventListener('input', renderHomeMovies);
}

function setupFilterChips(containerId, filterKey, renderFn) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      if (chip.dataset.filter === 'watchlist' && !isLoggedIn()) {
        navigateTo('login');
        return;
      }
      container.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state[filterKey] = chip.dataset.filter;
      renderFn();
    });
  });
}

function setupGuestFilters() {
  setupFilterChips('filter-chips', 'guestFilter', renderGuestMovies);
}

function setupHomeFilters() {
  setupFilterChips('home-filter-chips', 'homeFilter', renderHomeMovies);
}

function setupHomeTabs() {
  document.querySelectorAll('[data-home-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.homeTab;
      if (target === 'beranda') {
        renderLoggedInHome();
        navigateTo('home');
      } else if (target === 'bioskop') {
        renderLoggedInBioskop();
        navigateTo('home-bioskop');
      } else if (target === 'tiket') {
        renderTicketsList();
        navigateTo('tickets');
      }
    });
  });
}

function setupHomeScrollHint() {
  const btn = document.getElementById('home-scroll-hint');
  const content = document.querySelector('#screen-home .guest-content');
  if (!btn || !content) return;

  btn.addEventListener('click', () => {
    content.scrollBy({ top: 200, behavior: 'smooth' });
  });
}

function setupGuestTabs() {
  document.querySelectorAll('[data-guest-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.guestTab;
      if (target === 'beranda') {
        renderGuestHome();
        navigateTo('guest');
      } else if (target === 'bioskop') {
        renderGuestBioskop();
        navigateTo('guest-bioskop');
      } else if (target === 'tiket') {
        if (!requireLogin()) return;
        renderTicketsList();
        navigateTo('tickets');
      }
    });
  });
}

function init() {
  try {
    setupApp();
  } catch (err) {
    console.error('Init error:', err);
    renderGuestHome();
    navigateTo('guest');
  }
}

function setupApp() {
  setTimeout(() => {
    renderGuestHome();
    navigateTo('guest');
  }, 2000);

  document.querySelectorAll('#screen-login .login-link').forEach(link => {
    link.addEventListener('click', (e) => e.preventDefault());
  });

  document.getElementById('toggle-password')?.addEventListener('click', () => {
    const input = document.getElementById('login-password');
    const btn = document.getElementById('toggle-password');
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    btn.querySelector('.icon-eye-off').hidden = isHidden;
    btn.querySelector('.icon-eye').hidden = !isHidden;
    btn.setAttribute('aria-label', isHidden ? 'Sembunyikan password' : 'Tampilkan password');
  });

  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = document.getElementById('login-phone').value.trim();
    state.user = {
      name: 'Pengguna',
      phone,
      email: phone ? `+62${phone.replace(/^0/, '')}@bigmovies.app` : 'user@bigmovies.app'
    };
    updateProfile();
    initFavoriteCinemas();
    initNotifications();
    renderLoggedInHome();
    navigateTo('home');
  });

  document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.user = {
      name: document.getElementById('reg-name').value,
      email: document.getElementById('reg-email').value
    };
    navigateTo('otp');
  });

  document.getElementById('verify-otp').addEventListener('click', () => {
    updateProfile();
    initFavoriteCinemas();
    initNotifications();
    renderLoggedInHome();
    navigateTo('home');
  });

  document.getElementById('profile-back')?.addEventListener('click', goBack);

  document.getElementById('detail-back')?.addEventListener('click', goBackFromDetail);

  document.addEventListener('click', (e) => {
    const navEl = e.target.closest('[data-nav]');
    if (!navEl) return;
    e.preventDefault();
    handleNavigation(navEl.dataset.nav);
  });

  document.querySelectorAll('[data-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      if (target === 'profile') {
        updateProfile();
        navigateTo('profile');
      }
    });
  });

  document.getElementById('buy-ticket').addEventListener('click', () => {
    if (!requireLogin()) return;
    if (!(state.selectedCinema && state.selectedDate && state.selectedTime)) return;
    state.selectedSeats = [];
    state.occupiedSeats = generateOccupiedSeats();
    renderSeatMap();
    navigateTo('seats');
  });

  document.getElementById('confirm-seats').addEventListener('click', () => {
    renderPaymentSummary();
    navigateTo('payment');
  });

  document.getElementById('pay-now').addEventListener('click', () => {
    renderTicket();
    navigateTo('ticket');
  });

  document.getElementById('ticket-back-btn')?.addEventListener('click', () => {
    if (state.previousScreen === 'payment') {
      navigateTo('home');
      return;
    }
    renderTicketsPage();
    navigateTo('tickets');
  });

  document.getElementById('logout-btn').addEventListener('click', () => {
    state.user = null;
    state.transactions = [];
    state.notifications = [];
    renderGuestHome();
    navigateTo('guest');
  });

  setupOTPInputs();
  setupSearch();
  setupGuestFilters();
  setupHomeFilters();
  setupGuestTabs();
  setupHomeTabs();
  setupLocationPicker();
  setupBioskopTip();
  setupHomeScrollHint();
  setupTicketTabs();
  setupDetailPage();
  setupNotifications();
}

document.addEventListener('DOMContentLoaded', init);
