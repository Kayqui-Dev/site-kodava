// Leave touch, pinch zoom and nested scrolling to the browser.
export function installInertia() {
  const enabled = matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)')
  let frame = 0, target = 0, previous = 0, position = 0
  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
  }
  function tick(now: number) {
    frame = 0
    if (Math.abs(scrollY - position) > 1) return
    const delta = target - scrollY
    const amount = 1 - Math.exp(-Math.max(1, now - previous) / 85)
    previous = now
    const distance = Math.min(Math.abs(delta), Math.max(1, Math.abs(delta) * amount))
    window.scrollTo({top:scrollY + Math.sign(delta)*distance, behavior:'instant'})
    position = scrollY
    if (Math.abs(delta) > distance && Math.abs(target-position) < Math.abs(delta)) frame = requestAnimationFrame(tick)
  }
  function wheel(event: WheelEvent) {
    if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.deltaX || !event.deltaY ||
        (event.target instanceof Element && event.target.closest('textarea,select,dialog,nav,[contenteditable]'))) {
      stop()
      return
    }
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1)
    const limit = document.documentElement.scrollHeight - innerHeight
    if (!frame || (target-scrollY)*delta < 0) target = scrollY
    target = Math.max(0, Math.min(limit, target + delta))
    if (target === scrollY) return stop()
    event.preventDefault()
    if (!frame) {
      position = scrollY
      previous = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }
  function configure() {
    stop()
    window.removeEventListener('wheel', wheel)
    if (enabled.matches) window.addEventListener('wheel', wheel, {passive:false})
  }
  configure()
  enabled.addEventListener('change', configure)
  const interrupts = ['pointerdown','keydown','blur','resize','touchstart','focusin']
  interrupts.forEach(name => window.addEventListener(name, stop, {passive:true}))
  return () => {
    stop()
    enabled.removeEventListener('change', configure)
    window.removeEventListener('wheel', wheel)
    interrupts.forEach(name => window.removeEventListener(name, stop))
  }
}
