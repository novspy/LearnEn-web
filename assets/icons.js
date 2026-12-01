'use strict';

window.islandIcon = (() => {
  const paths = {
    bookSpark: '<path d="M12 19a9 9 0 0 0-7-2H3V5h2a9 9 0 0 1 7 2m0 12a9 9 0 0 1 7-2h2v-6m-9 8V7l1.5-1"/><path d="M18.5 2v6m-3-3h6"/>',
    book: '<path d="M12 19a9 9 0 0 0-7-2H3V5h2a9 9 0 0 1 7 2 9 9 0 0 1 7-2h2v12h-2a9 9 0 0 0-7 2Zm0 0V7"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15"/>',
    pencil: '<path d="m4 16-1 5 5-1L20 8a2.8 2.8 0 0 0-4-4L4 16Zm10-10 4 4M4 16l4 4"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 13V9m-2-7h4m-2 0v3m5.7 2.3 1.8-1.8"/>',
    clipboard: '<path d="M9 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3"/><rect x="9" y="3" width="6" height="4" rx="1.3"/><path d="m8 14 2 2 5-5"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16M8 16v-4m5 4V7m5 9V4"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.2l-5-4.9 6.9-1L12 2Z"/>',
    landmark: '<path d="m2 9 10-6 10 6H2Zm2 12h16M6 13v4m6-4v4m6-4v4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/><circle cx="9.5" cy="7" r="4"/>',
    heart: '<path d="M20.8 4.9a5.4 5.4 0 0 0-7.6 0L12 6.1l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2 7.6 7.6 7.6-7.6 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z"/><path d="M3 12h5l2-3 3 6 2-3h6"/>',
    wallet: '<path d="M20 8V6a2 2 0 0 0-2-2H6a3 3 0 0 0 0 6h14a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V7m18 6h-4a2 2 0 0 0 0 4h4"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.2-2 4.5-2 4.5s3.3-.5 4.5-2m2-4 4 4m-4-4-3-3c.6-3 2.4-5.1 5.2-6.4C15 3.7 20 3 21 3c0 1-.7 6-2.6 9.8C17.1 15.6 15 17.4 12 18l-3-3Zm-3-3H3l3-4h3m3 10v3l4-3v-3"/><circle cx="15.5" cy="8.5" r="1"/>',
    leaf: '<path d="M20 4c1 8-2.7 14-8.1 14-3.2 0-5.5-2.2-5.5-5.2 0-6 7.9-5.9 13.6-8.8ZM4 21c2.7-4.2 6.1-7.1 10.9-9.9"/>',
    volume: '<path d="M11 4 6 8H3v8h3l5 4V4Zm4 5a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
    flag: '<path d="M4 22V3m0 1c5-4 9 4 16 0v12c-7 4-11-4-16 0"/>',
    spark: '<path d="M12 2c.9 5.9 3.1 8.1 9 9-5.9.9-8.1 3.1-9 9-.9-5.9-3.1-8.1-9-9 5.9-.9 8.1-3.1 9-9Z"/>',
  };
  return (name) => {
    const fill = name === 'star' ? 'currentColor' : 'none';
    return `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name] || ''}</svg>`;
  };
})();
