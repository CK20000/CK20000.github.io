/* One page size for every screen.
   The design is drawn for a window 1846 px wide. On computers the page is scaled so that it takes the
   same share of the screen at any browser zoom or Windows scaling, and never larger than the design size.
   Phones and tablets keep their normal size. Loaded in <head>, before the first paint.
   Layout widths are set as classes (max-640, ...) because media queries do not follow the page scale. */
(() => {
  const DESIGN = 1846, STEPS = [640, 720, 800, 900, 1060, 1299], root = document.documentElement;
  const size = () => {
    let z = 1;
    if (matchMedia('(pointer: fine)').matches) {
      const share = Math.min(1, Math.max(.2, outerWidth / screen.availWidth || 1)); // window width / screen width
      z = Math.min(1, innerWidth / share / DESIGN);
    }
    const w = innerWidth / z, h = innerHeight / z;
    root.style.zoom = z;
    root.style.setProperty('--vw', w / 100 + 'px');
    root.style.setProperty('--vh', h / 100 + 'px');
    STEPS.forEach(s => root.classList.toggle('max-' + s, w <= s + .5));
  };
  size();
  addEventListener('resize', size);
})();
