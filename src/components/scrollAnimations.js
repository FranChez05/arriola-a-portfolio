// Repeatable come-in / come-out animation for every section.
// Add a selector here to animate another element. Don't list an element
// together with one of its parents, or the two movements will stack.
const TARGETS = {
  home: [".hero-backdrop-title-wrap", ".portrait-frame-wrapper"],
  about: [".section-title-wrapper", ".cv-hello", ".cv-portrait-slot", ".cv-bio", ".cv-resume-download", ".cv-card"],
  projects: [".psp-header-container", ".gal-stage", ".gal-caption-row"],
  skills: [".techstack-inner-container"],
  achievements: [".ach-stage"],
  contact: [".section-title-wrapper", ".contact-form-wrapper", ".contact-links", ".copyright"]
};

const SELECTOR = Object.entries(TARGETS)
  .flatMap(([id, list]) => list.map((item) => `#${id} ${item}`))
  .join(",");

export default function initSectionAnimations() {
  if (typeof IntersectionObserver === "undefined") return () => { };

  const seen = new Set();
  const show = (el) => {
    el.classList.add("sa-in");
    el.classList.remove("sa-above");
  };

  // Come in: the element is well inside the screen.
  const enter = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && show(e.target)),
    { rootMargin: "-6% 0px" }
  );

  // Come out: the element has almost left the screen. The gap between the two
  // margins prevents flickering at the edge.
  const leave = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) return;
        const middle = window.innerHeight / 2;
        e.target.classList.toggle("sa-above", e.boundingClientRect.top < middle);
        e.target.classList.remove("sa-in");
      }),
    { rootMargin: "-2% 0px" }
  );

  const scan = () => {
    seen.forEach((el) => {
      if (el.isConnected) return;
      enter.unobserve(el);
      leave.unobserve(el);
      seen.delete(el);
    });
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      el.classList.add("sa-item");
      enter.observe(el);
      leave.observe(el);
    });
  };

  // At the very top or bottom of the page an element can't scroll further
  // inward, so show whatever is on screen there.
  let frame = 0;
  const checkEnds = () => {
    frame = 0;
    const page = document.scrollingElement;
    const atTop = page.scrollTop <= 2;
    const atBottom = page.scrollTop + window.innerHeight >= page.scrollHeight - 2;
    if (!atTop && !atBottom) return;
    seen.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) show(el);
    });
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(checkEnds);
  };

  scan();
  onScroll();
  // Picks up sections that are rendered or lazy-loaded later.
  let scanFrame = 0;
  const mutations = new MutationObserver(() => {
    if (scanFrame) return;
    scanFrame = requestAnimationFrame(() => {
      scanFrame = 0;
      scan();
    });
  });
  mutations.observe(document.body, { childList: true, subtree: true });
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    enter.disconnect();
    leave.disconnect();
    mutations.disconnect();
    window.removeEventListener("scroll", onScroll);
    cancelAnimationFrame(frame);
    cancelAnimationFrame(scanFrame);
    seen.forEach((el) => el.classList.remove("sa-item", "sa-in", "sa-above"));
  };
}