;(() => {
  const team = document.getElementById('team')
  const carousel = team.querySelector('.team-carousel')
  const SECONDS = 10 // how long each card stays when playing by itself
  const $ = (i) => document.getElementById(i),
    stage = $('stage'),
    cards = [...stage.querySelectorAll('.card')],
    N = cards.length
  const chips = cards.map((card) => {
    const button = document.createElement('button')
    button.className = 'chip'
    button.title = card.getAttribute('aria-label')
    button.setAttribute('aria-label', button.title)
    button.innerHTML =
      '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><circle class="p" cx="24" cy="24" r="22" pathLength="1"/></svg>'
    const icon = card.querySelector('img').cloneNode()
    icon.alt = ''
    button.append(icon)
    team.querySelector('.chips').append(button)
    return button
  })
  const signatureEffect = typeof signature === 'undefined' ? null : signature

  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
    mod = (a, n) => ((a % n) + n) % n
  cards.forEach((c) =>
    c.style.setProperty('--t', `rgb(${c.dataset.tint.split(',').map((v) => Math.round(v * 255))})`),
  )
  const profileIndex = () => cards.findIndex((c) => '#' + c.id === location.hash)
  const initial = Math.max(0, profileIndex())
  let pos = initial,
    at = initial,
    playing = !calm && profileIndex() < 0,
    held = 0,
    tween = 0,
    drag = null,
    hover = false
  /* place every card on the ring; pos is the card facing you, and may be between two */
  const lay = () => {
    const narrow = stage.clientWidth <= 700
    cards.forEach((c, i) => {
      let d = mod(i - pos + N / 2, N) - N / 2
      const a = Math.abs(d),
        s = Math.sign(d),
        n = Math.min(a, 1)
      c.style.visibility = a > 2.4 ? 'hidden' : 'visible'
      c.style.zIndex = 20 - Math.round(a * 4)
      c.style.transform = `translateX(${s * (n * (narrow ? 78 : 64) + Math.max(0, a - 1) * 26)}%) translateZ(${-n * (narrow ? 210 : 330) - Math.max(0, a - 1) * 240}px) rotateY(${-s * (n * 52 + Math.max(0, a - 1) * 10)}deg)`
      c.style.setProperty('--dim', Math.min(0.82, a * 0.5).toFixed(3))
    })
  }
  const mark = () => {
    cards.forEach((c, i) => {
      const on = i === at
      c.classList.toggle('on', on)
      c.inert = !on
      turn(c, false)
    })
    chips.forEach((b, i) => b.setAttribute('aria-current', i === at))
  }
  const turn = (c, back) => {
    c.classList.toggle('turned', back)
    c.querySelector('.front').inert = back
    c.querySelector('.back').inert = !back
    if (back) c.querySelector('.read').scrollTop = 0
  }
  const slide = (to, ms, ease) => {
    const from = pos,
      t0 = performance.now(),
      me = ++tween
    const f = (t) => {
      if (me !== tween) return
      const x = Math.min(1, Math.max(0, (t - t0) / ms))
      pos = from + (to - from) * ease(x)
      lay()
      if (x < 1) requestAnimationFrame(f)
      else {
        pos = mod(Math.round(to), N)
        lay()
      }
    }
    requestAnimationFrame(f)
  }
  const soft = (x) => x * x * (3 - 2 * x),
    out = (x) => 1 - (1 - x) ** 3
  /* dir: 1 next, -1 previous. The ring turns while the galaxy opens, and the new card gathers out of it */
  function go(i, dir) {
    i = mod(i, N)
    if (i === at && Math.abs(pos - at) < 0.01) return
    const was = pos
    at = i
    held = 0
    let d = mod(i - was + N / 2, N) - N / 2
    if (dir > 0 && d < 0) d += N
    if (dir < 0 && d > 0) d -= N
    mark()
    if (calm) {
      ++tween
      pos = i
      lay()
    } else {
      slide(was + d, 720, soft)
      signatureEffect?.play({
        x: stage.clientWidth / 2,
        y: stage.clientHeight / 2,
        color: cards[i].dataset.tint.split(',').map(Number),
        secs: 1.25,
        swap() {},
      })
    }
    if (!playing || calm) $('say').textContent = cards[i].getAttribute('aria-label')
  }
  const pause = () => {
    playing = false
    held = 0
    show()
  }
  const next = () => {
      pause()
      go(at + 1, 1)
    },
    prev = () => {
      pause()
      go(at - 1, -1)
    }
  $('next').onclick = next
  $('prev').onclick = prev
  chips.forEach(
    (b, i) =>
      (b.onclick = () => {
        pause()
        go(i, 0)
      }),
  )
  const show = () => {
    chips[at].style.setProperty('--p', '0')
    $('play').textContent = playing ? 'Pause' : 'Play'
    stage.classList.toggle('paused', !playing)
    team.querySelector('.chips').classList.toggle('paused', !playing)
  }
  $('play').onclick = () => {
    playing = !playing
    held = 0
    show()
  }
  cards.forEach((c) => {
    c.querySelector('.open').onclick = () => {
      pause()
      turn(c, true)
      c.querySelector('.read').focus({ preventScroll: true })
    }
    c.querySelector('.close').onclick = () => {
      turn(c, false)
      held = 0
      c.querySelector('.open').focus({ preventScroll: true })
    }
  })
  team.addEventListener('keydown', (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey) return
    if (e.key === 'Escape' && cards[at].classList.contains('turned'))
      cards[at].querySelector('.close').click()
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const focusCard = stage.contains(document.activeElement)
      const focusChip = document.activeElement.classList.contains('chip')
      if (e.key === 'ArrowRight') next()
      else prev()
      if (focusCard) cards[at].querySelector('.open').focus({ preventScroll: true })
      if (focusChip) chips[at].focus({ preventScroll: true })
    } else return
    e.preventDefault()
  })
  /* finger or mouse: the ring follows, then lets go into the transition */
  stage.addEventListener('pointerdown', (e) => {
    if (e.button || drag) return
    if (e.pointerType === 'mouse' && e.target.closest('.read')) return
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, from: pos, on: false }
  })
  stage.addEventListener('pointermove', (e) => {
    hover = e.pointerType === 'mouse'
    if (!drag || e.pointerId !== drag.id) return
    const dx = e.clientX - drag.x
    if (!drag.on) {
      if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return
      drag.on = true
      ++tween
      drag.from = pos
      stage.setPointerCapture(e.pointerId)
      stage.classList.add('drag')
    }
    pos = drag.from - dx / (cards[0].offsetWidth * 0.9)
    lay()
  })
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return
    const D = drag,
      dx = e.clientX - D.x,
      fast = Math.abs(dx) / (e.timeStamp - D.t) > 0.45
    drag = null
    stage.classList.remove('drag')
    if (!D.on) return
    const suppress = (k) => {
      k.stopPropagation()
      k.preventDefault()
    }
    stage.addEventListener('click', suppress, { capture: true, once: true })
    setTimeout(() => stage.removeEventListener('click', suppress, true), 0)
    if (e.type === 'pointerup' && (Math.abs(dx) > cards[0].offsetWidth * 0.2 || (fast && Math.abs(dx) > 24)))
      dx < 0 ? next() : prev()
    else slide(at + Math.round((pos - at) / N) * N, 500, out)
  }
  stage.addEventListener('pointerup', drop)
  stage.addEventListener('pointercancel', drop)
  stage.addEventListener('pointerleave', () => (hover = false))
  /* a side card can be clicked too */
  stage.addEventListener('click', (e) => {
    if (e.target.closest('.card.on') || e.detail === 0) return
    const b = cards[at].getBoundingClientRect()
    if (e.clientX > b.right) next()
    else if (e.clientX < b.left) prev()
  })
  let last = 0,
    visible = false
  const tick = (t) => {
    if (!visible) return
    const dt = Math.min(0.1, (t - last) / 1000)
    last = t
    const wait =
      !playing ||
      drag ||
      hover ||
      signatureEffect?.busy ||
      cards[at].classList.contains('turned') ||
      document.activeElement?.matches?.('.card :focus-visible')
    if (!wait) held += dt
    if (!wait) chips[at].style.setProperty('--p', Math.min(1, held / SECONDS).toFixed(3))
    if (held >= SECONDS) go(at + 1, 1)
    frame = requestAnimationFrame(tick)
  }
  let frame
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio >= 0.5
      team.classList.toggle('in-view', visible)
      cancelAnimationFrame(frame)
      if (visible) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    },
    { threshold: [0, 0.5] },
  )
  observer.observe(stage)
  // Keep old links to individual profiles usable on the homepage.
  function selectLinkedProfile() {
    const i = profileIndex()
    if (i < 0) return
    pause()
    go(i, 0)
    team.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
  addEventListener('hashchange', selectLinkedProfile)
  team.classList.add('interactive')
  const fit = () => {
    carousel.style.setProperty('--stage-height', stage.clientHeight + 'px')
    lay()
  }
  new ResizeObserver(fit).observe(stage)
  mark()
  fit()
  show()
  if (profileIndex() >= 0) addEventListener('load', selectLinkedProfile)
})()
