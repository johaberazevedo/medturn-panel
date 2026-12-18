const icons = {
  arrow: <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>,
  out: <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M5.5 5H19v13.5"/></svg>,
  down: <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 4v16m-7-7 7 7 7-7"/></svg>,
  expand: <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 4H4v4m16 0V4h-4M4 16v4h4m8 0h4v-4"/></svg>,
  plus: <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16M12 4v16"/></svg>,
  sunrise: <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 18h20M6 21h12M7 15a5 5 0 0 1 10 0M12 7V2M9.5 4.5 12 2l2.5 2.5M5.7 8.7 4 7m14.3 1.7L20 7M4 14H2m18 0h2"/></svg>,
  sun: <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1m0-15.6-2.1 2.1M6.3 17.7l-2.1 2.1"/></svg>,
  moon: <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 14a9.1 9.1 0 0 1-11-11 9.1 9.1 0 1 0 11 11Z"/></svg>,
  mask: <svg aria-hidden="true" viewBox="0 0 32 32"><path d="M8 6V3m0 3H5v7a6 6 0 0 0 12 0V6h-3m0 0V3M11 19v3a7 7 0 0 0 14 0v-6"/><circle cx="25" cy="13" r="3"/></svg>,
  pulse: <svg aria-hidden="true" viewBox="0 0 32 32"><rect x="2.5" y="5.5" width="27" height="19" rx="4"/><path d="M6 16h5l3-6 4.5 10 2.5-4H26M12 28h8"/></svg>,
  cross: <svg aria-hidden="true" viewBox="0 0 32 32"><path d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8Z"/></svg>,
  blade: <svg aria-hidden="true" viewBox="0 0 32 32"><path d="M14 13 24 3a3 3 0 0 1 4 4L18 17m-4-4 5 5-7 7q-3 3-10 2l10-12Z M20 12l3-3"/></svg>,
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return icons[name];
}
