import { playSound } from "../lib/interfaceSounds";

export const strapLength = 242;
const mobileStrapLength = 112;
const claspLength = 75;
export const restingPivotY = strapLength + claspLength;
export const mobilePivotY = mobileStrapLength + claspLength;

export function cordPath(side: -1 | 1, x = 0, y = strapLength, bend = 0) {
  return `M${side * 107} 0 Q${side * 66 + x * .35 + bend} ${y * .56} ${x} ${y}`;
}

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));
const swingLimit = () => window.innerWidth < 600 ? .54 : 1.53;

type Grab = {
  id: number;
  x: number;
  y: number;
  angle: number;
  target: number;
  moved: boolean;
};

export function attachLanyard(stage: HTMLDivElement) {
  const svg = stage.querySelector<SVGSVGElement>(".id-strap")!;
  const mobile = window.matchMedia("(max-width: 767px)");
  const badge = stage.querySelector<HTMLElement>("[data-badge]")!;
  const button = badge.querySelector("button")!;
  const left = stage.querySelector("[data-cord=left]")!;
  const right = stage.querySelector("[data-cord=right]")!;
  const clasp = stage.querySelector("[data-clasp]")!;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let grab: Grab | null = null;
  let suppressClick = false;
  let visible = false;
  let frame = 0;
  let previousTime = 0;
  let lastX = 0;
  let lastY = 0;
  let lastMove = 0;
  let angle = 0;
  let speed = 0;
  let strap = 0;
  let strapSpeed = 0;
  let swingDirection = 0;
  let lastPush = -Infinity;

  function render() {
    // The SVG is 280 units wide. Its 75-unit clasp ends at the sleeve's pivot.
    const length = mobile.matches ? mobileStrapLength : strapLength;
    const x = -length * Math.sin(strap);
    const y = length * Math.cos(strap);
    const twist = .4 * angle + .6 * strap;
    const pivotX = x - claspLength * Math.sin(twist);
    const pivotY = y + claspLength * Math.cos(twist);
    const bend = clamp(strapSpeed * 24, 35);
    left.setAttribute("d", cordPath(-1, x, y, bend));
    right.setAttribute("d", cordPath(1, x, y, bend));
    clasp.setAttribute("transform", `translate(${x} ${y}) rotate(${twist * 180 / Math.PI})`);

    const yaw = clamp(speed * .12 + (angle - strap) * .15, .45);
    badge.style.transform = `translate(${pivotX / 2.8}%, ${(pivotY - length - claspLength) / 4.3}%) rotate(${angle}rad) rotateY(${yaw}rad)`;
    badge.style.setProperty("--shine", `${50 + yaw * 120 + angle * 24}%`);
    // Keep the cast shadow pointing down and right as the insert rotates.
    const light = .87 - angle;
    const distance = 50 + Math.abs(yaw) * 52;
    badge.style.setProperty("--cast", `${Math.cos(light) * distance}px ${Math.sin(light) * distance}px 8px`);
  }

  function tick(time: number) {
    const dt = Math.min((time - previousTime) / 1000, 1 / 30);
    previousTime = time;
    // A firm grip while dragging, then a roughly three-second pendulum cycle.
    if (grab) {
      speed += (180 * (grab.target - angle) - 22 * speed) * dt;
    } else {
      speed += (-4.2 * Math.sin(angle) - .72 * speed) * dt;
    }
    speed = clamp(speed, 3.4);
    const previousAngle = angle;
    angle += speed * dt;
    // Sound the actual swing, including a strong return through center.
    // The automatic entrance and small settling movements stay silent.
    const direction = Math.sign(speed);
    const pushed = time - lastPush < 300 && Math.abs(speed) > .32;
    const returning = time - lastPush < 2500 && previousAngle * angle < 0 && Math.abs(speed) > .65;
    if (direction !== swingDirection && (pushed || returning)) {
      playSound("swing", Math.min(1, .42 + Math.abs(speed) * .3));
      swingDirection = direction;
    }
    if (Math.abs(speed) < .1) swingDirection = 0;
    const limit = swingLimit();
    if (Math.abs(angle) > limit) {
      angle = clamp(angle, limit);
      speed *= -.15;
    }

    // The fabric trails the heavier card and can overshoot independently.
    strapSpeed += (34 * (.31 * angle - strap) - 6 * strapSpeed) * dt;
    strap += strapSpeed * dt;
    if (Math.abs(angle - (grab?.target ?? 0)) + Math.abs(speed) + Math.abs(strapSpeed) < .004) {
      angle = grab?.target ?? 0;
      strap = .31 * angle;
      speed = strapSpeed = frame = 0;
      render();
      return;
    }
    render();
    frame = requestAnimationFrame(tick);
  }

  function start() {
    if (frame || reduced.matches || !visible) return;
    previousTime = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function down(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    if (reduced.matches) return;
    button.setPointerCapture(event.pointerId);
    grab = { id: event.pointerId, x: event.clientX, y: event.clientY, angle, target: angle, moved: false };
    speed = 0;
  }

  function move(event: PointerEvent) {
    if (reduced.matches || !event.isPrimary) return;
    if (grab) {
      if (event.pointerId !== grab.id) return;
      const dx = event.clientX - grab.x;
      const dy = event.clientY - grab.y;
      if (!grab.moved && Math.hypot(dx, dy) < 5) return;
      grab.moved = true;
      lastPush = performance.now();
      grab.target = clamp(grab.angle - Math.atan2(dx, Math.max(45, 210 + dy)) * 1.45, swingLimit());
    } else {
      if (event.pointerType !== "mouse" || event.buttons) return;
      // Use distance, not the number of events, so fast mice don't add extra energy.
      if (lastMove && event.timeStamp - lastMove < 90 && Math.abs(speed) < 1.45) {
        const lever = event.offsetX / button.clientWidth - .5;
        const push = (event.clientX - lastX) - (event.clientY - lastY) * lever;
        if (push) lastPush = performance.now();
        speed = clamp(speed - push * .007, 1.45);
      }
      lastX = event.clientX;
      lastY = event.clientY;
      lastMove = event.timeStamp;
    }
    start();
  }

  function release(event: PointerEvent) {
    if (grab?.id !== event.pointerId) return;
    suppressClick = grab.moved;
    grab = null;
    lastMove = 0;
    start();
  }

  function click(event: MouseEvent) {
    if (suppressClick && event.detail > 0) event.stopPropagation();
    suppressClick = false;
  }

  function reset() {
    cancelAnimationFrame(frame);
    svg.viewBox.baseVal.height = mobile.matches ? mobilePivotY : restingPivotY;
    grab = null;
    frame = angle = speed = strap = strapSpeed = lastMove = 0;
    swingDirection = 0;
    lastPush = -Infinity;
    render();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) reset();
    else if (!reduced.matches) {
      angle = .16;
      start();
    }
  }, { threshold: .25 });

  reset();
  observer.observe(stage);
  const events = new AbortController();
  const options = { signal: events.signal };
  button.addEventListener("pointerdown", down, options);
  button.addEventListener("pointermove", move, options);
  button.addEventListener("lostpointercapture", release, options);
  button.addEventListener("click", click, options);
  reduced.addEventListener("change", reset, options);
  mobile.addEventListener("change", reset, options);

  return () => {
    events.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
}
