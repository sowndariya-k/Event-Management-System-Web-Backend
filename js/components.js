const IC = {
  home: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  grid: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  layers: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  calendar: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  pin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  ticket: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5v2M15 11v2M15 17v2M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V7a2 2 0 0 1 2-2z"/></svg>`,
  user: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  users: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  bar: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  trend: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  bell: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  logout: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.65" y2="16.65"></line></svg>`
};

function fmt_date(dt) {
  if (!dt) return 'TBA';
  return new Date(dt).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function fmt_date_only(dt) {
  if (!dt) return 'TBA';
  return new Date(dt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function fmt_currency(n) {
  return '\u20B9' + Number(n || 0).toLocaleString('en-IN');
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function showToast(msg, type = 'success') {
  const colors = {
    success: { bg: '#ecfdf5', bd: '#a7f3d0', fg: '#065f46' },
    error: { bg: '#fef2f2', bd: '#fecaca', fg: '#991b1b' },
    info: { bg: '#eff6ff', bd: '#bfdbfe', fg: '#1e40af' },
    warning: { bg: '#fffbeb', bd: '#fde68a', fg: '#92400e' }
  };
  const tone = colors[type] || colors.success;
  const t = document.createElement('div');
  t.innerHTML = msg;
  t.style.cssText = `position:fixed;bottom:24px;right:24px;background:${tone.bg};border:1px solid ${tone.bd};color:${tone.fg};padding:12px 16px;border-radius:10px;font-weight:600;font-size:.82rem;z-index:9999;box-shadow:0 8px 24px rgba(17,24,39,.12);animation:slideUp .2s ease;max-width:340px`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

function getNotificationStatus(item) {
  return Boolean(item?.read_status || item?.read || item?.is_read);
}

function resolveUserPaths(user, root) {
  const isAdmin = user?.role_id == 1;
  const isOrganizer = user?.role_id == 3;
  return {
    dash: isAdmin ? `${root}pages/admin/dashboard.html` : isOrganizer ? `${root}pages/organizer/dashboard.html` : `${root}pages/attendee/dashboard.html`,
    notifications: isAdmin ? `${root}pages/admin/notifications.html` : isOrganizer ? `${root}pages/organizer/notifications.html` : `${root}pages/attendee/notifications.html`,
    profile: isAdmin ? `${root}pages/admin/profile.html` : isOrganizer ? `${root}pages/organizer/profile.html` : `${root}pages/profile/index.html`
  };
}

function buildNavbar() {
  const user = DB.currentUser();
  const root = window.location.pathname.includes('/pages/') ? '../../' : '';
  const currentPath = window.location.pathname;
  const logoPath = `${root}index.html`;
  const evPath = `${root}pages/events/index.html`;
  const aboutPath = `${root}pages/about/index.html`;
  const contactPath = `${root}pages/about/contact.html`;
  const isHome = currentPath === '/' || (currentPath.endsWith('/index.html') && !currentPath.includes('/pages/'));
  const isEvents = currentPath.includes('/pages/events/');
  const isAbout = currentPath.includes('/pages/about/index.html');
  const isContact = currentPath.includes('/pages/about/contact.html');
  const navLink = (href, label, isActive) => `<a href="${href}" class="${isActive ? 'active' : ''}">${label}</a>`;

  let navLinks = [
    navLink(logoPath, 'Home', isHome),
    navLink(evPath, 'Browse Events', isEvents),
    navLink(aboutPath, 'About', isAbout),
    navLink(contactPath, 'Contact', isContact)
  ].join('');

  let authArea = '';

  if (!user) {
    authArea = `
      <a href="${root}pages/auth/login.html" class="btn btn-outline btn-sm btn-nav-signin">Sign In</a>
      <a href="${root}pages/auth/register.html" class="btn btn-primary btn-sm btn-nav-cta">Get Started</a>`;
  } else {
    const isAdmin = user.role_id == 1;
    const isOrganizer = user.role_id == 3;
    const isAttendee = user.role_id == 2;
    const paths = resolveUserPaths(user, root);
    const init = String(user.full_name || 'User').split(' ').filter(Boolean).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'U';
    const notifications = DB.get('notifications').filter((item) => item.user_id == user.id).slice().reverse();
    const unreadCount = notifications.filter((item) => !getNotificationStatus(item)).length;
    const notificationItems = notifications.slice(0, 5).map((item) => `
      <a class="nav-menu-item" href="${paths.notifications}">
        <div class="nav-menu-dot" style="background:${getNotificationStatus(item) ? '#cbd5e1' : '#ef4444'}"></div>
        <div>
          <strong>${escapeHtml(item.title || item.type || 'Notification')}</strong>
          <span>${escapeHtml(item.message || 'You have a new update.')}</span>
        </div>
      </a>`).join('');

    if (isAdmin) {
      navLinks = [
        navLink(paths.dash, 'Dashboard', currentPath.includes('/pages/admin/dashboard.html')),
        navLink(`${root}pages/admin/events.html`, 'Management', /\/pages\/admin\/(events|event-approvals|users|user-management|organizer-approval|categories|venues)\.html/.test(currentPath)),
        navLink(`${root}pages/admin/reports.html`, 'Reports', /\/pages\/admin\/(reports|reports-analytics)\.html/.test(currentPath))
      ].join('');
    } else if (isOrganizer) {
      navLinks = [
        navLink(paths.dash, 'Dashboard', currentPath.includes('/pages/organizer/dashboard.html')),
        navLink(`${root}pages/organizer/my-events.html`, 'My Events', currentPath.includes('/pages/organizer/my-events.html')),
        navLink(`${root}pages/organizer/create-event.html`, 'Create Event', currentPath.includes('/pages/organizer/create-event.html')),
        navLink(`${root}pages/organizer/reports.html`, 'Reports', currentPath.includes('/pages/organizer/reports.html'))
      ].join('');
    } else if (isAttendee) {
      navLinks = [
        navLink(paths.dash, 'Home', currentPath.includes('/pages/attendee/dashboard.html')),
        navLink(evPath, 'Browse Events', isEvents),
        navLink(aboutPath, 'About', isAbout),
        navLink(contactPath, 'Contact', isContact)
      ].join('');
    }

    const avatarMarkup = (user.avatar || user.profile_image)
      ? `<img src="${user.avatar || user.profile_image}" alt="${escapeHtml(user.full_name)}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`
      : init;

    const showAttendeeSearch = isAttendee && isHome;
    authArea = `
      ${showAttendeeSearch ? `
      <div class="nav-search nav-search-attendee" data-role-search="attendee">
        ${IC.search}
        <input type="search" placeholder="Search events, category, city..." aria-label="Search">
        <div class="nav-search-pop" data-search-dropdown></div>
      </div>` : ''}
      <div class="nav-user">
        <button type="button" class="nav-icon-btn" data-nav-toggle="notifications" aria-label="Notifications">
          ${IC.bell}
          ${unreadCount ? `<span class="nav-badge">${unreadCount > 9 ? '9+' : unreadCount}</span>` : ''}
        </button>
        <div class="nav-menu-pop" data-nav-menu="notifications">
          <div class="nav-menu-head">
            <strong>Notifications</strong>
            <span>${unreadCount ? `${unreadCount} unread updates` : 'All caught up'}</span>
          </div>
          <div class="nav-menu-list">
            ${notificationItems || '<div class="nav-menu-empty">No notifications available right now.</div>'}
          </div>
        </div>
      </div>
      <div class="nav-user">
        <div class="nav-avatar">${avatarMarkup}</div>
        <div class="nav-dropdown">
          <div style="padding:12px 16px 8px;border-bottom:1px solid var(--border)">
            <div style="font-weight:600;font-size:.875rem;color:var(--text)">${escapeHtml(user.full_name)}</div>
            <div style="font-size:.75rem;color:var(--text-muted)">${escapeHtml(user.email)}</div>
          </div>
          ${isAttendee ? `<a href="${paths.dash}">${IC.grid} Dashboard</a>` : ''}
          <a href="${paths.profile}">${IC.user} Profile</a>
          <div class="sep"></div>
          <a href="#" onclick="DB.logout();return false;" class="danger">${IC.logout} Sign Out</a>
        </div>
      </div>`;
  }

  return `<nav class="navbar">
    <div class="container nav-inner">
      <a href="${logoPath}" class="brand">
        <div class="brand-mark">${IC.layers}</div>SyncEvent
      </a>
      <div class="nav-links">${navLinks}</div>
      <div class="nav-end">${authArea}</div>
    </div>
  </nav>`;
}

function buildFooter() {
  const root = window.location.pathname.includes('/pages/') ? '../../' : '';
  return `<footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand"><div class="brand-mark">${IC.layers}</div>SyncEvent</div>
          <p>Your complete platform for discovering, booking, and managing events across Tamil Nadu.</p>
        </div>
        <div>
          <h5>Platform</h5>
          <div class="footer-links">
            <a href="${root}index.html">Home</a>
            <a href="${root}pages/events/index.html">Browse Events</a>
            <a href="${root}pages/about/index.html">About</a>
            <a href="${root}pages/about/contact.html">Contact</a>
          </div>
        </div>
        <div>
          <h5>Account</h5>
          <div class="footer-links">
            <a href="${root}pages/auth/login.html">Sign In</a>
            <a href="${root}pages/auth/register.html">Sign Up</a>
            <a href="${root}pages/auth/register.html">Become Organizer</a>
          </div>
        </div>
        <div>
          <h5>Contact</h5>
          <div class="footer-links">
            <a href="#">Chennai, Tamil Nadu</a>
            <a href="#">hello@syncevent.in</a>
            <a href="#">+91 89036 73410</a>
          </div>
        </div>
      </div>
      <hr class="footer-line">
      <div class="footer-bottom">
        <span>© 2026 SyncEvent. All rights reserved.</span>
        <div class="footer-socials" aria-label="Social links">
          <a href="#" class="social-pill" aria-label="WhatsApp"><svg class="social-icon" viewBox="0 0 24 24" fill="none"><path d="M20 11.5A8.5 8.5 0 0 1 7.4 19l-3.4 1 1.1-3.2A8.5 8.5 0 1 1 20 11.5z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.3 8.8c.2-.4.4-.4.7-.4h.6c.2 0 .4 0 .6.5.2.6.7 1.8.8 1.9.1.2.1.4 0 .6-.1.2-.2.4-.4.6l-.3.3c-.1.1-.2.3-.1.5.1.2.6 1 1.3 1.6.8.7 1.5 1 1.7 1.1.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1.2.1 1.5.7 1.8.8.3.2.4.3.5.4.1.2.1.9-.2 1.7-.3.7-1.6 1.4-2.2 1.5-.6.1-1.3.1-2.1-.2-.5-.2-1.2-.5-2-.9-3.4-1.8-5.5-5.8-5.7-6.1-.2-.3-1.4-1.9-1.4-3.6 0-1.7.9-2.6 1.2-2.9z" fill="currentColor" stroke="none"/></svg></a>
          <a href="#" class="social-pill" aria-label="Facebook"><svg class="social-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.5-1.5h1.5V5c-.3 0-1.2-.1-2.2-.1-2.7 0-4.5 1.6-4.5 4.6V11H7.5v3h2.3v7h3.7z"/></svg></a>
          <a href="#" class="social-pill" aria-label="Instagram"><svg class="social-icon" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/></svg></a>
          <a href="#" class="social-pill" aria-label="X"><svg class="social-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M5 4h3.6l4 5.4L17.2 4H19l-5.5 6.3L20 20h-3.6l-4.3-5.8L6.8 20H5l5.9-6.8L5 4z"/></svg></a>
          <a href="#" class="social-pill" aria-label="YouTube"><svg class="social-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 8.2a2.9 2.9 0 0 0-2-2C17.9 5.7 12 5.7 12 5.7s-5.9 0-7.6.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 2 12a30 30 0 0 0 .4 3.8 2.9 2.9 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.9 2.9 0 0 0 2-2A30 30 0 0 0 22 12a30 30 0 0 0-.4-3.8zM10 15.3V8.7l5.8 3.3-5.8 3.3z"/></svg></a>
        </div>
      </div>
    </div>
  </footer>`;
}

function renderEventCard(e) {
  const cat = DB.findById('categories', e.category_id);
  const venue = DB.findById('venues', e.venue_id);
  const sold = e.capacity - e.tickets_available;
  const pct = Math.round((sold / e.capacity) * 100);
  const assetRoot = window.location.pathname.includes('/pages/') ? '../../' : '';
  const imgSrc = String(e.image || '');
  const resolvedImg = imgSrc.startsWith('assets/') ? `${assetRoot}${imgSrc}` : imgSrc;
  const root = window.location.pathname.includes('/pages/events') ? '' : window.location.pathname.includes('/pages/') ? '../events/' : 'pages/events/';
  const fallbackImg = imgSrc && imgSrc.startsWith('data:') ? imgSrc : `${assetRoot}assets/images/event-card-tech.webp`;
  return `<div class="ev-card" onclick="location.href='${root}details.html?id=${e.id}'">
    <img class="ev-card-img" src="${resolvedImg}" alt="${escapeHtml(e.title)}" loading="lazy" onerror="this.src='${fallbackImg}'">
    <div class="ev-card-body">
      <span class="badge badge-indigo">${escapeHtml(cat ? cat.name : 'Event')}</span>
      <div class="ev-card-title">${escapeHtml(e.title)}</div>
      <div class="ev-card-desc">${escapeHtml(e.description)}</div>
      <div class="ev-meta">
        <div class="ev-meta-row">${IC.calendar} ${fmt_date(e.start_datetime)}</div>
        <div class="ev-meta-row">${IC.pin} ${escapeHtml(venue ? `${venue.name}, ${venue.city}` : 'TBA')}</div>
        <div class="ev-meta-row">${IC.ticket} ${Number(e.tickets_available || 0).toLocaleString()} tickets remaining</div>
      </div>
      <div class="prog-track mt-2"><div class="prog-fill" style="width:${pct}%"></div></div>
    </div>
    <div class="ev-card-foot">
      <span class="ev-price">${fmt_currency(e.price)}</span>
      <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();location.href='${root}booking.html?id=${e.id}'">${IC.ticket} Book</button>
    </div>
  </div>`;
}

function getSearchDataset(role, user, root) {
  const pageItem = (title, meta, href, extra = '') => ({
    kind: 'link',
    title,
    meta,
    href,
    search_blob: [title, meta, extra].filter(Boolean).join(' ').toLowerCase()
  });

  if (role === 'attendee') {
    return DB.get('events')
      .filter((event) => ['PUBLISHED', 'APPROVED'].includes(event.status))
      .map((event) => {
        const category = DB.findById('categories', event.category_id);
        const venue = DB.findById('venues', event.venue_id);
        return {
          ...event,
          kind: 'event',
          category_name: category?.name || 'Event',
          city: venue?.city || '',
          href: `${root}pages/events/details.html?id=${event.id}`,
          search_blob: [event.title, event.description, category?.name, venue?.city, venue?.name].filter(Boolean).join(' ').toLowerCase()
        };
      });
  }

  if (role === 'organizer') {
    const paths = resolveUserPaths(user, root);
    const pages = [
      pageItem('Dashboard', 'Overview and performance', paths.dash, 'summary stats'),
      pageItem('Create Event', 'Publish a new event', `${root}pages/organizer/create-event.html`, 'new event add'),
      pageItem('My Events', 'All organizer events', `${root}pages/organizer/my-events.html`, 'event list'),
      pageItem('Ticket Management', 'Update ticket types and pricing', `${root}pages/organizer/ticket-management.html`, 'tickets pricing'),
      pageItem('Registrations', 'Track attendee registrations', `${root}pages/organizer/registrations.html`, 'registrations attendees'),
      pageItem('Payments', 'Review organizer payments', `${root}pages/organizer/payments.html`, 'revenue payouts'),
      pageItem('Reports', 'Analytics and charts', `${root}pages/organizer/reports.html`, 'insights analytics'),
      pageItem('Profile', 'Organizer profile settings', `${root}pages/organizer/profile.html`, 'account profile')
    ];
    const myEvents = DB.getOrganizerEvents(user.id, true).map((event) => {
      const category = DB.findById('categories', event.category_id);
      const venue = DB.findById('venues', event.venue_id);
      return {
        kind: 'link',
        title: event.title,
        meta: `${category?.name || 'Event'} • ${venue?.city || 'TBA'}`,
        href: `${root}pages/events/details.html?id=${event.id}`,
        search_blob: [event.title, category?.name, venue?.city, venue?.name, event.status].filter(Boolean).join(' ').toLowerCase()
      };
    });
    return [...pages, ...myEvents];
  }

  const paths = resolveUserPaths(user, root);
  const adminPages = [
    pageItem('Dashboard', 'Admin overview', paths.dash, 'summary'),
    pageItem('Management', 'Events and users', `${root}pages/admin/events.html`, 'management users events'),
    pageItem('User Management', 'Manage platform users', `${root}pages/admin/user-management.html`, 'users attendees organizers'),
    pageItem('Organizer Approvals', 'Review organizer requests', `${root}pages/admin/organizer-approval.html`, 'approvals organizer'),
    pageItem('Reports', 'Platform analytics', `${root}pages/admin/reports.html`, 'reports analytics'),
    pageItem('Profile', 'Admin account settings', `${root}pages/admin/profile.html`, 'profile account')
  ];
  const users = DB.get('users').map((item) => ({
    kind: 'link',
    title: item.full_name,
    meta: `${item.email} • ${item.role_id == 1 ? 'Admin' : item.role_id == 3 ? 'Organizer' : 'Attendee'}`,
    href: `${root}pages/admin/user-management.html`,
    search_blob: [item.full_name, item.email, item.phone, item.role_id == 1 ? 'admin' : item.role_id == 3 ? 'organizer' : 'attendee'].filter(Boolean).join(' ').toLowerCase()
  }));
  return [...adminPages, ...users];
}

function highlightMatch(text, query) {
  const safeText = escapeHtml(text);
  if (!query || query.length < 2) return safeText;
  return safeText.replace(new RegExp(`(${escapeRegExp(query)})`, 'ig'), '<mark>$1</mark>');
}

function searchSuggestions(query, dataset, cache) {
  const normalized = String(query || '').trim().toLowerCase();
  if (!normalized) return [];
  if (cache.has(normalized)) return cache.get(normalized);
  const results = dataset
    .filter((item) => item.search_blob.includes(normalized))
    .sort((a, b) => {
      const aStarts = a.title.toLowerCase().startsWith(normalized) ? 1 : 0;
      const bStarts = b.title.toLowerCase().startsWith(normalized) ? 1 : 0;
      if (aStarts !== bStarts) return bStarts - aStarts;
      return String(a.title).localeCompare(String(b.title));
    })
    .slice(0, 8);
  cache.set(normalized, results);
  return results;
}

function attachNavbarSearch() {
  const user = DB.currentUser();
  if (!user) return;
  const role = user.role_id == 2 ? 'attendee' : user.role_id == 3 ? 'organizer' : 'admin';

  const searchWrap = document.querySelector('[data-role-search]');
  if (!searchWrap) return;
  const input = searchWrap.querySelector('input');
  const dropdown = searchWrap.querySelector('[data-search-dropdown]');
  if (!input || !dropdown) return;

  const root = window.location.pathname.includes('/pages/') ? '../../' : '';
  const resultsBase = `${root}pages/events/index.html?q=`;
  const dataset = getSearchDataset(role, user, root);
  const cache = new Map();
  const recentKey = `ems_recent_searches_${role}`;
  const trending = dataset.slice(0, 5);
  let activeIndex = -1;
  let renderedItems = [];
  let debounceTimer = null;

  const getRecentSearches = () => {
    try {
      return JSON.parse(localStorage.getItem(recentKey) || '[]').slice(0, 5);
    } catch {
      return [];
    }
  };

  const saveRecentSearch = (query) => {
    const trimmed = String(query || '').trim();
    if (!trimmed) return;
    const next = [trimmed, ...getRecentSearches().filter((item) => item.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5);
    localStorage.setItem(recentKey, JSON.stringify(next));
  };

  const openDropdown = () => dropdown.classList.add('nav-open');
  const closeDropdown = () => {
    dropdown.classList.remove('nav-open');
    activeIndex = -1;
  };

  const goToResults = (query) => {
    const trimmed = String(query || '').trim();
    if (!trimmed) return;
    saveRecentSearch(trimmed);
    window.location.href = `${resultsBase}${encodeURIComponent(trimmed)}`;
  };

  const bindRenderedItems = () => {
    dropdown.querySelectorAll('[data-search-index]').forEach((button) => {
      button.addEventListener('click', () => {
        const item = renderedItems[Number(button.dataset.searchIndex)];
        if (!item) return;
        if (item.kind === 'recent') {
          input.value = item.label;
          if (role === 'attendee') goToResults(item.label);
          else {
            const firstMatch = searchSuggestions(item.label, dataset, cache)[0];
            if (firstMatch) window.location.href = firstMatch.href;
          }
          return;
        }
        saveRecentSearch(item.title);
        window.location.href = item.href;
      });
    });
  };

  const renderItems = (items, query, emptyMessage) => {
    renderedItems = items;
    activeIndex = -1;
    if (!items.length) {
      dropdown.innerHTML = `<div class="nav-search-empty">${emptyMessage || 'No results found'}</div>`;
      openDropdown();
      return;
    }
    dropdown.innerHTML = items.map((item, index) => {
      if (item.kind === 'meta') {
        return `<div class="nav-search-meta">${escapeHtml(item.label)}</div>`;
      }
      if (item.kind === 'recent') {
        return `<button type="button" class="nav-search-item" data-search-index="${index}">
          <div>
            <strong>${escapeHtml(item.label)}</strong>
            <span>Recent search</span>
          </div>
        </button>`;
      }
      return `<button type="button" class="nav-search-item" data-search-index="${index}">
        <div>
          <strong>${highlightMatch(item.title, query)}</strong>
          <span>${role === 'attendee'
            ? `${highlightMatch(item.category_name, query)} • ${highlightMatch(item.city, query)}${item.start_datetime ? ` • ${fmt_date_only(item.start_datetime)}` : ''}`
            : highlightMatch(item.meta || 'Open page', query)}</span>
        </div>
      </button>`;
    }).join('');
    bindRenderedItems();
    openDropdown();
  };

  const showIdleState = () => {
    const items = [];
    const recent = getRecentSearches().map((label) => ({ kind: 'recent', label }));
    if (recent.length) items.push({ kind: 'meta', label: 'Recent searches' }, ...recent);
    items.push({ kind: 'meta', label: 'Trending events' }, ...trending);
    renderItems(items, '', '');
  };

  const updateResults = () => {
    const query = input.value.trim();
    if (!query) {
      showIdleState();
      return;
    }
    if (query.length < 2) {
      dropdown.innerHTML = '<div class="nav-search-empty">Type at least 2 characters to search.</div>';
      openDropdown();
      return;
    }
    renderItems(searchSuggestions(query, dataset, cache), query, 'No results found');
  };

  input.addEventListener('focus', showIdleState);
  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(updateResults, 300);
  });
  input.addEventListener('keydown', (event) => {
    const selectable = renderedItems
      .map((item, index) => ({ item, index }))
      .filter((entry) => entry.item.kind !== 'meta');
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!dropdown.classList.contains('nav-open')) showIdleState();
      if (!selectable.length) return;
      event.preventDefault();
      activeIndex = event.key === 'ArrowDown'
        ? (activeIndex + 1 + selectable.length) % selectable.length
        : (activeIndex - 1 + selectable.length) % selectable.length;
      dropdown.querySelectorAll('.nav-search-item').forEach((button) => button.classList.remove('active'));
      const current = selectable[activeIndex];
      const target = dropdown.querySelector(`[data-search-index="${current.index}"]`);
      target?.classList.add('active');
      target?.scrollIntoView({ block: 'nearest' });
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      if (activeIndex >= 0 && selectable[activeIndex]) {
        const current = selectable[activeIndex].item;
        if (current.kind === 'recent') {
          input.value = current.label;
          if (role === 'attendee') goToResults(current.label);
          else {
            const firstMatch = searchSuggestions(current.label, dataset, cache)[0];
            if (firstMatch) window.location.href = firstMatch.href;
          }
          return;
        }
        saveRecentSearch(current.title);
        window.location.href = current.href;
        return;
      }
      if (role === 'attendee') goToResults(input.value);
      else {
        const firstMatch = searchSuggestions(input.value, dataset, cache)[0];
        if (firstMatch) window.location.href = firstMatch.href;
        else openDropdown();
      }
      return;
    }
    if (event.key === 'Escape') closeDropdown();
  });

  searchWrap.addEventListener('click', (event) => event.stopPropagation());
  dropdown.addEventListener('click', (event) => event.stopPropagation());
  document.addEventListener('click', closeDropdown);
}

document.addEventListener('DOMContentLoaded', () => {
  const navEl = document.getElementById('app-navbar');
  const footEl = document.getElementById('app-footer');
  const currentPath = window.location.pathname;
  const isToolPage = /\/pages\/(admin|organizer|attendee|profile|notifications)\//.test(currentPath);

  if (navEl) {
    navEl.innerHTML = buildNavbar();
    document.body.classList.add('has-navbar');
  }
  if (footEl) {
    footEl.innerHTML = isToolPage ? '' : buildFooter();
  }

  if (window.location.pathname.includes('/pages/')) {
    const root = window.location.pathname.includes('/pages/') ? '../../' : '';
    const pageName = ((document.title || '').split('|')[0].trim() || 'Page').replace(/\s*-\s*SyncEvent$/i, '').trim();
    const crumb = document.createElement('div');
    crumb.className = 'page-breadcrumb';
    crumb.innerHTML = `<a href="${root}index.html">Home</a><span class="crumb-sep">›</span><span>${escapeHtml(pageName)}</span>`;
    const slot = document.querySelector('[data-breadcrumb-slot]');
    const head = document.querySelector('.dash-head, .detail-hero-inner, .sec-head') || document.querySelector('.container h1')?.parentElement;
    if (head && !document.querySelector('.page-breadcrumb')) {
      if (slot) slot.appendChild(crumb);
      else head.parentElement?.insertBefore(crumb, head);
    }
  }

  if (!document.querySelector('link[rel="icon"]')) {
    const icon = document.createElement('link');
    icon.rel = 'icon';
    icon.type = 'image/svg+xml';
    icon.href = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#4f46e5"/><path d="M12 24l20-10 20 10-20 10-20-10zm0 10l20 10 20-10M12 44l20 10 20-10" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>')}`;
    document.head.appendChild(icon);
  }

  document.querySelectorAll('table.ems-table').forEach((table, idx) => {
    const headRow = table.querySelector('thead tr');
    if (!headRow || table.dataset.keepId === 'true') return;
    const ths = Array.from(headRow.children);
    const idColIndex = ths.findIndex((th) => th.textContent.trim().toUpperCase() === 'ID');
    if (idColIndex < 0) return;
    const cls = `hide-id-col-${idx}`;
    table.classList.add(cls);
    const style = document.createElement('style');
    const nth = idColIndex + 1;
    style.textContent = `table.${cls} thead th:nth-child(${nth}), table.${cls} tbody td:nth-child(${nth}) { display:none; }`;
    document.head.appendChild(style);
  });

  document.querySelectorAll('table.ems-table').forEach((table) => {
    if (table.dataset.noPagination === 'true') return;
    const tbody = table.querySelector('tbody');
    if (!tbody) return;
    const pageSize = parseInt(table.dataset.pageSize || '6', 10);
    let current = 1;
    let pagerEl = null;

    const draw = () => {
      const rows = Array.from(tbody.querySelectorAll('tr'));
      const dataRows = rows.filter((row) => !row.querySelector('td[colspan]'));
      if (dataRows.length <= pageSize) {
        rows.forEach((row) => row.style.display = '');
        if (pagerEl) pagerEl.remove();
        pagerEl = null;
        return;
      }
      const totalPages = Math.max(Math.ceil(dataRows.length / pageSize), 1);
      current = Math.min(current, totalPages);
      dataRows.forEach((row, index) => {
        const inPage = index >= (current - 1) * pageSize && index < current * pageSize;
        row.style.display = inPage ? '' : 'none';
      });
      if (!pagerEl) {
        pagerEl = document.createElement('div');
        pagerEl.className = 'table-pager';
        table.parentElement.appendChild(pagerEl);
      }
      pagerEl.innerHTML = `<div class="table-pager-info">Page ${current} of ${totalPages}</div><div class="table-pager-actions"><button class="btn btn-soft btn-sm" ${current === 1 ? 'disabled' : ''} data-pg="prev">Previous</button><button class="btn btn-soft btn-sm" ${current === totalPages ? 'disabled' : ''} data-pg="next">Next</button></div>`;
      pagerEl.querySelector('[data-pg="prev"]')?.addEventListener('click', () => { current -= 1; draw(); });
      pagerEl.querySelector('[data-pg="next"]')?.addEventListener('click', () => { current += 1; draw(); });
    };

    draw();
    new MutationObserver(draw).observe(tbody, { childList: true, subtree: true });
  });

  document.querySelectorAll('[data-nav-toggle]').forEach((toggle) => {
    const menuName = toggle.getAttribute('data-nav-toggle');
    const menu = toggle.parentElement?.querySelector(`[data-nav-menu="${menuName}"]`);
    if (!menu) return;
    toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !menu.classList.contains('nav-open');
      document.querySelectorAll('.nav-menu-pop, .nav-dropdown').forEach((pop) => pop.classList.remove('nav-open'));
      menu.classList.toggle('nav-open', willOpen);
    });
    menu.addEventListener('click', (event) => event.stopPropagation());
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-menu-pop, .nav-dropdown').forEach((pop) => pop.classList.remove('nav-open'));
  });

  document.querySelectorAll('.nav-user').forEach((navUser) => {
    const avatar = navUser.querySelector('.nav-avatar');
    const dropdown = navUser.querySelector('.nav-dropdown');
    if (!avatar || !dropdown) return;
    avatar.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = dropdown.classList.contains('nav-open');
      document.querySelectorAll('.nav-menu-pop, .nav-dropdown').forEach((pop) => {
        if (pop !== dropdown) pop.classList.remove('nav-open');
      });
      dropdown.classList.toggle('nav-open', !isOpen);
    });
    dropdown.addEventListener('click', (event) => event.stopPropagation());
  });

  attachNavbarSearch();
});
