// Stub Meta Pixel: kalau Pixel asli (fbq) dipasang, event langsung terkirim.
function track(ev, custom) {
  if (window.fbq) fbq(custom ? 'trackCustom' : 'track', ev);
  else console.log('[pixel]', ev);
}
