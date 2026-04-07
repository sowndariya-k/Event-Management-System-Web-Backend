/* =======================================================
   EMS - Client-Side Database (LocalStorage)
   ======================================================= */

const SEED = {
  roles: [
    { id: 1, name: 'ADMIN' },
    { id: 2, name: 'ATTENDEE' },
    { id: 3, name: 'ORGANIZER' }
  ],
  users: [
    { id: 1, full_name: 'Admin User', email: 'admin@ems.com', phone: '9876543210', gender: 'Male', role_id: 1, status: 'ACTIVE', password: 'admin123' },
    { id: 2, full_name: 'Sowndariya K', email: 'sowndariya@gmail.com', phone: '6374867255', gender: 'Female', role_id: 2, status: 'ACTIVE', password: 'user123' },
    { id: 3, full_name: 'Kavin Kumar', email: 'kavin@ems.com', phone: '9001234567', gender: 'Male', role_id: 3, status: 'ACTIVE', password: 'org123' },
    { id: 4, full_name: 'Priya Dharshini', email: 'priya@ems.com', phone: '8122334455', gender: 'Female', role_id: 3, status: 'ACTIVE', password: 'org123' },
    { id: 5, full_name: 'Arjun Velmurugan', email: 'arjun@ems.com', phone: '7010112233', gender: 'Male', role_id: 3, status: 'ACTIVE', password: 'org123' }
  ],
  categories: [
    { id: 1, name: 'Technology', description: 'Conferences, hackathons, AI and software events.', status: 'ACTIVE' },
    { id: 2, name: 'Music', description: 'Live concerts, indie nights and music festivals.', status: 'ACTIVE' },
    { id: 3, name: 'Business', description: 'Leadership summits and entrepreneur meetups.', status: 'ACTIVE' },
    { id: 4, name: 'Health & Wellness', description: 'Fitness, wellness and lifestyle programs.', status: 'ACTIVE' },
    { id: 5, name: 'Education', description: 'Workshops, seminars and learning sessions.', status: 'ACTIVE' },
    { id: 6, name: 'Arts & Culture', description: 'Art exhibitions, cultural showcases and theatre.', status: 'ACTIVE' },
    { id: 7, name: 'Sports', description: 'Sports competitions and fan engagement events.', status: 'ACTIVE' },
    { id: 8, name: 'Food & Beverage', description: 'Food festivals, tastings and culinary fairs.', status: 'ACTIVE' },
    { id: 9, name: 'Networking', description: 'Industry networking and community mixers.', status: 'ACTIVE' },
    { id: 10, name: 'Entertainment', description: 'Stand-up, shows and mass entertainment events.', status: 'ACTIVE' }
  ],
  venues: [
    { id: 1, name: 'Chennai Trade Centre', city: 'Chennai', address: '1 Nandambakkam Main Rd, Chennai, Tamil Nadu 600089', capacity: 5000 },
    { id: 2, name: 'ITC Grand Chola Ballroom', city: 'Chennai', address: '63 Mount Road, Chennai, Tamil Nadu 600032', capacity: 800 },
    { id: 3, name: 'CODISSIA Trade Fair Complex', city: 'Coimbatore', address: '1050 Avinashi Rd, Coimbatore, Tamil Nadu 641014', capacity: 3000 },
    { id: 4, name: 'Trichy Rockfort Convention', city: 'Trichy', address: '12 Rockfort Road, Trichy, Tamil Nadu 620001', capacity: 1200 },
    { id: 5, name: 'Madurai Convention Centre', city: 'Madurai', address: '5 Bypass Road, Madurai, Tamil Nadu 625016', capacity: 2000 },
    { id: 6, name: 'Anna Centenary Library Hall', city: 'Chennai', address: 'Kotturpuram, Chennai, Tamil Nadu 600085', capacity: 600 },
    { id: 7, name: 'Nehru Indoor Stadium', city: 'Chennai', address: 'Periyamet, Chennai, Tamil Nadu 600003', capacity: 4000 },
    { id: 8, name: 'PSG Tech Auditorium', city: 'Coimbatore', address: 'Peelamedu, Coimbatore, Tamil Nadu 641004', capacity: 1000 }
  ],
  events: [
    { id: 1, organizer_id: 3, title: 'AI & Machine Learning Summit 2026', description: 'Deep-dive into latest advances in AI and ML with industry experts from across India. Featuring keynotes, workshops, and live demos.', category_id: 1, venue_id: 1, start_datetime: '2026-04-10T09:00', end_datetime: '2026-04-10T18:00', capacity: 1000, tickets_available: 847, price: 999.00, status: 'APPROVED', image: 'assets/images/event-card-tech.webp' },
    { id: 2, organizer_id: 4, title: 'Blockchain Expo 2026', description: 'Explore blockchain innovations and Web3 applications transforming finance, supply chain, and digital identity.', category_id: 1, venue_id: 2, start_datetime: '2026-07-01T09:00', end_datetime: '2026-07-01T17:00', capacity: 500, tickets_available: 412, price: 750.00, status: 'PUBLISHED', image: 'assets/images/event-card-tech.webp' },
    { id: 3, organizer_id: 5, title: 'Music Night Live 2026', description: 'An unforgettable live concert featuring top indie bands and Carnatic fusion artists performing across three stages.', category_id: 2, venue_id: 7, start_datetime: '2026-07-20T18:00', end_datetime: '2026-07-20T23:00', capacity: 3000, tickets_available: 2540, price: 1500.00, status: 'CANCELLED', image: 'assets/images/hero-event-festival.jpg' },
    { id: 4, organizer_id: 3, title: 'Business Growth Summit', description: 'Strategies for scaling businesses with real-world case studies from founders building 100Cr+ companies.', category_id: 3, venue_id: 3, start_datetime: '2026-07-22T09:00', end_datetime: '2026-07-22T17:00', capacity: 400, tickets_available: 289, price: 2500.00, status: 'DRAFT', image: 'assets/images/hero-event-main.jpg' },
    { id: 5, organizer_id: 4, title: 'Fitness Bootcamp Outdoor', description: 'High-intensity training and wellness sessions led by certified fitness coaches. Group workouts, diet planning, and yoga.', category_id: 4, venue_id: 7, start_datetime: '2026-07-10T06:00', end_datetime: '2026-07-10T09:00', capacity: 300, tickets_available: 221, price: 300.00, status: 'PUBLISHED', image: 'assets/images/hero-event-main.jpg' },
    { id: 6, organizer_id: 5, title: 'Photography Masterclass', description: 'Hands-on photography training with renowned visual artists. Covers portrait, landscape, and event photography.', category_id: 6, venue_id: 6, start_datetime: '2026-07-05T10:00', end_datetime: '2026-07-05T16:00', capacity: 200, tickets_available: 154, price: 600.00, status: 'PUBLISHED', image: 'assets/images/event-card-photo.jpg' },
    { id: 7, organizer_id: 3, title: 'Startup Networking Meetup', description: 'Connect with investors, mentors and founders. Pitch your startup to a panel of angel investors. Speed networking rounds.', category_id: 9, venue_id: 2, start_datetime: '2026-07-12T18:00', end_datetime: '2026-07-12T21:00', capacity: 150, tickets_available: 98, price: 400.00, status: 'PUBLISHED', image: 'assets/images/hero-event-main.jpg' },
    { id: 8, organizer_id: 4, title: 'Food Carnival Chennai', description: 'Explore diverse cuisines from 50+ vendors, live cooking shows, and food competitions. Tamil street food and global flavors.', category_id: 8, venue_id: 1, start_datetime: '2026-07-15T11:00', end_datetime: '2026-07-15T20:00', capacity: 1000, tickets_available: 789, price: 200.00, status: 'PUBLISHED', image: 'assets/images/hero-event-main.jpg' },
    { id: 9, organizer_id: 5, title: 'Art & Culture Festival', description: 'Celebrating traditional and modern art across media. Includes exhibitions, live murals, classical dance, and theatre performances.', category_id: 6, venue_id: 5, start_datetime: '2026-07-25T10:00', end_datetime: '2026-07-26T18:00', capacity: 600, tickets_available: 503, price: 450.00, status: 'PUBLISHED', image: 'assets/images/event-card-photo.jpg' },
    { id: 10, organizer_id: 3, title: 'Cybersecurity Workshop 2026', description: 'Learn ethical hacking, penetration testing, and secure coding from certified security professionals.', category_id: 1, venue_id: 8, start_datetime: '2026-08-05T09:00', end_datetime: '2026-08-05T17:00', capacity: 250, tickets_available: 210, price: 1200.00, status: 'PUBLISHED', image: 'assets/images/event-card-tech.webp' }
  ],
  tickets: [
    { id: 1, event_id: 1, ticket_type: 'General', price: 999.00, total_quantity: 700, available_quantity: 590 },
    { id: 2, event_id: 1, ticket_type: 'VIP', price: 2500.00, total_quantity: 300, available_quantity: 257 },
    { id: 3, event_id: 2, ticket_type: 'General', price: 750.00, total_quantity: 500, available_quantity: 412 },
    { id: 4, event_id: 3, ticket_type: 'General', price: 1500.00, total_quantity: 3000, available_quantity: 2540 },
    { id: 5, event_id: 4, ticket_type: 'General', price: 2500.00, total_quantity: 400, available_quantity: 289 },
    { id: 6, event_id: 5, ticket_type: 'General', price: 300.00, total_quantity: 300, available_quantity: 221 },
    { id: 7, event_id: 6, ticket_type: 'General', price: 600.00, total_quantity: 200, available_quantity: 154 },
    { id: 8, event_id: 7, ticket_type: 'General', price: 400.00, total_quantity: 150, available_quantity: 98 },
    { id: 9, event_id: 8, ticket_type: 'General', price: 200.00, total_quantity: 1000, available_quantity: 789 },
    { id: 10, event_id: 9, ticket_type: 'General', price: 450.00, total_quantity: 600, available_quantity: 503 },
    { id: 11, event_id: 10, ticket_type: 'General', price: 1200.00, total_quantity: 250, available_quantity: 210 }
  ],
  registrations: [
    { id: 101, user_id: 2, event_id: 1, ticket_id: 1, quantity: 2, registration_date: '2026-03-20T11:15:00', status: 'CONFIRMED' },
    { id: 102, user_id: 2, event_id: 3, ticket_id: 4, quantity: 1, registration_date: '2026-03-24T09:20:00', status: 'CONFIRMED' },
    { id: 103, user_id: 2, event_id: 4, ticket_id: 5, quantity: 1, registration_date: '2026-03-28T17:40:00', status: 'PENDING' },
    { id: 104, user_id: 2, event_id: 8, ticket_id: 9, quantity: 3, registration_date: '2026-03-29T13:05:00', status: 'CANCELLED' },
    { id: 105, user_id: 2, event_id: 2, ticket_id: 3, quantity: 1, registration_date: '2026-04-01T10:50:00', status: 'CONFIRMED' }
  ],
  payments: [
    { id: 201, registration_id: 101, amount: 1998.00, payment_method: 'UPI', payment_status: 'SUCCESS', payment_date: '2026-03-20T11:17:00' },
    { id: 202, registration_id: 102, amount: 1500.00, payment_method: 'CARD', payment_status: 'SUCCESS', payment_date: '2026-03-24T09:23:00' },
    { id: 203, registration_id: 103, amount: 2500.00, payment_method: 'NETBANKING', payment_status: 'PENDING', payment_date: '2026-03-28T17:42:00' },
    { id: 204, registration_id: 104, amount: 600.00, payment_method: 'WALLET', payment_status: 'FAILED', payment_date: '2026-03-29T13:07:00' },
    { id: 205, registration_id: 105, amount: 750.00, payment_method: 'UPI', payment_status: 'SUCCESS', payment_date: '2026-04-01T10:53:00' }
  ],
  notifications: [
    { id: 401, user_id: 2, message: 'Welcome to SyncEvent. Explore upcoming events and complete your first booking.', type: 'WELCOME', read_status: 0, created_at: '2026-04-01T09:15:00' },
    { id: 402, user_id: 3, message: 'Your event "AI & Machine Learning Summit 2026" was approved by admin.', type: 'EVENT_APPROVED', read_status: 0, created_at: '2026-04-01T10:00:00' },
    { id: 403, user_id: 1, message: 'Daily summary is ready. Check reports for registration and revenue trends.', type: 'DAILY_SUMMARY', read_status: 0, created_at: '2026-04-03T08:00:00' }
  ],
  feedback: [
    { id: 301, event_id: 1, user_id: 2, rating: 5, comments: 'Very smooth registration and well-organized sessions.', submitted_at: '2026-03-21T12:20:00' },
    { id: 302, event_id: 3, user_id: 2, rating: 4, comments: 'Great event atmosphere and good lineup.', submitted_at: '2026-03-25T18:45:00' }
  ],
  offers: [
    { id: 1, event_id: 1, code: 'AISUMMIT20', discount_percentage: 20, valid_from: '2026-01-01', valid_to: '2026-12-31' },
    { id: 2, event_id: 2, code: 'BLOCKCHAIN10', discount_percentage: 10, valid_from: '2026-01-01', valid_to: '2026-12-31' }
  ]
};

const DB = {
  _read() {
    return JSON.parse(localStorage.getItem('ems_db') || 'null');
  },
  _write(data) {
    localStorage.setItem('ems_db', JSON.stringify(data));
  },
  init() {
    if (!this._read()) {
      this._write(SEED);
      console.log('[EMS DB] Seeded default data');
    }
  },
  get(table) {
    return this._read()?.[table] || [];
  },
  set(table, data) {
    const db = this._read();
    db[table] = data;
    this._write(db);
  },
  insert(table, record) {
    const rows = this.get(table);
    record.id = record.id || Date.now();
    rows.push(record);
    this.set(table, rows);
    return record;
  },
  update(table, id, changes) {
    const rows = this.get(table).map(r => r.id == id ? { ...r, ...changes } : r);
    this.set(table, rows);
  },
  delete(table, id) {
    this.set(table, this.get(table).filter(r => r.id != id));
  },
  findById(table, id) {
    return this.get(table).find(r => r.id == id);
  },
  getOrganizerEvents(userId, includeFallback = true) {
    const mine = this.get('events').filter(e => e.organizer_id == userId);
    if (mine.length || !includeFallback) return mine;
    return this.get('events').slice(0, 8);
  },
  getEvent(id) {
    const ev = this.findById('events', id);
    if (!ev) return null;
    return {
      ...ev,
      category: this.findById('categories', ev.category_id),
      venue: this.findById('venues', ev.venue_id),
      organizer: this.findById('users', ev.organizer_id),
      tickets: this.get('tickets').filter(t => t.event_id == ev.id)
    };
  },
  findUserByEmail(email) {
    return this.get('users').find(u => u.email.toLowerCase() === email.toLowerCase());
  },
  currentUser() {
    const s = localStorage.getItem('ems_user');
    return s ? JSON.parse(s) : null;
  },
  setCurrentUser(user) {
    localStorage.setItem('ems_user', JSON.stringify(user));
  },
  logout() {
    localStorage.removeItem('ems_user');
    const depth = window.location.pathname.split('/pages/').length > 1 ? '../../' : '';
    window.location.href = depth + 'index.html';
  }
};

function normalizeRegistration(r) {
  return {
    id: r.id || Date.now(),
    user_id: r.user_id ?? r.userId ?? null,
    event_id: r.event_id ?? r.eventId ?? null,
    ticket_id: r.ticket_id ?? r.ticketId ?? null,
    quantity: Number(r.quantity ?? 1),
    registration_date: r.registration_date || r.created_at || r.createdAt || new Date().toISOString(),
    status: String(r.status || 'CONFIRMED').toUpperCase()
  };
}

function normalizePayment(p) {
  return {
    id: p.id || Date.now(),
    registration_id: p.registration_id ?? p.registrationId ?? null,
    amount: Number(p.amount || 0),
    payment_method: p.payment_method || p.method || 'UPI',
    payment_status: String(p.payment_status || p.status || 'SUCCESS').toUpperCase(),
    payment_date: p.payment_date || p.created_at || p.createdAt || new Date().toISOString()
  };
}

function runMigrations() {
  const db = DB._read();
  if (!db) return;

  let changed = false;

  Object.keys(SEED).forEach((table) => {
    if (!Array.isArray(db[table])) {
      db[table] = JSON.parse(JSON.stringify(SEED[table]));
      changed = true;
    }
  });

  const normalizedRegs = db.registrations.map(normalizeRegistration);
  const normalizedPays = db.payments.map(normalizePayment);

  if (JSON.stringify(db.registrations) !== JSON.stringify(normalizedRegs)) {
    db.registrations = normalizedRegs;
    changed = true;
  }
  if (JSON.stringify(db.payments) !== JSON.stringify(normalizedPays)) {
    db.payments = normalizedPays;
    changed = true;
  }

  if (db.registrations.length === 0) {
    db.registrations = JSON.parse(JSON.stringify(SEED.registrations));
    changed = true;
  }
  if (db.payments.length === 0) {
    db.payments = JSON.parse(JSON.stringify(SEED.payments));
    changed = true;
  }
  if ((db.notifications || []).length === 0) {
    db.notifications = JSON.parse(JSON.stringify(SEED.notifications));
    changed = true;
  }

  // If everything is published, make statuses more realistic.
  const hasNonPublished = (db.events || []).some((e) => e.status !== 'PUBLISHED');
  if (!hasNonPublished) {
    db.events = (db.events || []).map((e) => {
      if (e.id == 1) return { ...e, status: 'APPROVED' };
      if (e.id == 3) return { ...e, status: 'CANCELLED' };
      if (e.id == 4) return { ...e, status: 'DRAFT' };
      return e;
    });
    changed = true;
  }

  const localImageMap = {
    1: 'assets/images/hero-event-main.jpg',
    2: 'assets/images/event-card-tech.webp',
    3: 'assets/images/hero-event-festival.jpg',
    4: 'assets/images/hero-event-stage.jpg',
    5: 'assets/images/event-card-sports.jpg',
    6: 'assets/images/event-card-photo.jpg',
    7: 'assets/images/hero-event-stage.jpg',
    8: 'assets/images/hero-event-main.jpg',
    9: 'assets/images/hero-event-festival.jpg',
    10: 'assets/images/event-card-tech.webp'
  };
  const localPool = Object.values(localImageMap);
  db.events = (db.events || []).map((e) => {
    const local = localImageMap[e.id] || localPool[e.id % localPool.length];
    if (local && String(e.image || '') !== local) {
      changed = true;
      return { ...e, image: local };
    }
    return e;
  });

  // Backfill category descriptions and status.
  db.categories = (db.categories || []).map((c) => {
    const seedCat = SEED.categories.find((s) => s.id == c.id);
    return {
      ...c,
      description: c.description || seedCat?.description || `${c.name} related events`,
      status: c.status || 'ACTIVE'
    };
  });

  // Backfill venue address/capacity from legacy fields.
  db.venues = (db.venues || []).map((v) => ({
    ...v,
    address: v.address || v.street || '',
    capacity: Number(v.capacity || v.max_capacity || 0)
  }));

  // Seed feedback if none exists.
  if ((db.feedback || []).length === 0) {
    db.feedback = JSON.parse(JSON.stringify(SEED.feedback));
    changed = true;
  }

  if (changed) {
    DB._write(db);
    console.log('[EMS DB] Migration completed');
  }
}

const DB_VERSION = 7;

(function () {
  DB.init();
  const storedVer = parseInt(localStorage.getItem('ems_ver') || '0', 10);
  if (storedVer < DB_VERSION) {
    localStorage.setItem('ems_ver', String(DB_VERSION));
  }
  runMigrations();
})();

function fmt_date(dt) {
  if (!dt) return 'TBA';
  return new Date(dt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });
}

function fmt_currency(n) {
  return '\u20B9' + Number(n || 0).toLocaleString('en-IN');
}

function fmt_date_only(dt) {
  if (!dt) return 'TBA';
  return new Date(dt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function requireAuth(role) {
  const u = DB.currentUser();
  if (!u) { window.location.href = '../auth/login.html'; return null; }
  if (role && u.role_id != role) { window.location.href = '../index.html'; return null; }
  return u;
}

function showToast(msg, type = 'success') {
  const colors = {
    success: { bg: '#ecfdf5', bd: '#a7f3d0', fg: '#065f46' },
    error:   { bg: '#fef2f2', bd: '#fecaca', fg: '#991b1b' },
    info:    { bg: '#eff6ff', bd: '#bfdbfe', fg: '#1e40af' },
    warning: { bg: '#fffbeb', bd: '#fde68a', fg: '#92400e' }
  };
  const t = document.createElement('div');
  t.className = 'ems-toast';
  t.innerHTML = msg;
  const tone = colors[type] || colors.success;
  t.style.cssText = `position:fixed;bottom:24px;right:24px;background:${tone.bg};border:1px solid ${tone.bd};color:${tone.fg};padding:12px 18px;border-radius:10px;font-weight:600;font-size:13px;z-index:9999;box-shadow:0 8px 24px rgba(17,24,39,.12);animation:slideUp .3s ease`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function initNavAuth() {
  const user = DB.currentUser();
  const guestMenus = document.querySelectorAll('[data-guest]');
  const authMenus = document.querySelectorAll('[data-auth]');
  const userNameEl = document.getElementById('nav-user-name');
  const dashLink = document.getElementById('nav-dashboard-link');

  if (user) {
    guestMenus.forEach(el => el.style.display = 'none');
    authMenus.forEach(el => el.style.display = '');
    if (userNameEl) userNameEl.textContent = user.full_name;
    if (dashLink) {
      if (user.role_id == 1) dashLink.href = '/pages/admin/dashboard.html';
      else if (user.role_id == 3) dashLink.href = '/pages/organizer/dashboard.html';
      else dashLink.href = '/pages/attendee/dashboard.html';
    }
  } else {
    guestMenus.forEach(el => el.style.display = '');
    authMenus.forEach(el => el.style.display = 'none');
  }
}

