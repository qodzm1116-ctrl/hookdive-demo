// 메뉴 열고 닫기
const btn = document.querySelector('.menu-btn')
const menu = document.querySelector('#menu')

function setMenu(open) {
  menu.hidden = !open
  btn.setAttribute('aria-expanded', open)
  btn.lastElementChild.textContent = open ? '닫기' : '메뉴'
  btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기')
  document.body.classList.toggle('menu-open', open)
}

setMenu(false)
btn.addEventListener('click', () => setMenu(menu.hidden))
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !menu.hidden) { setMenu(false); btn.focus() }
})

// 첫 화면 심해 영상 (지금 홈페이지에 쓰는 영상). 움직임을 줄인 기기에서는 사진만 보여요
const film = document.querySelector('#film')
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
if (film && !calm && location.protocol !== 'file:') {   // 파일로 바로 열면 유튜브가 안 나와서 사진만 보여요
  const id = 'yctUevEV9yw'
  const f = document.createElement('iframe')
  f.src = `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1&rel=0&disablekb=1`
  f.allow = 'autoplay'
  f.tabIndex = -1
  f.title = '배경 영상'
  f.onload = () => setTimeout(() => film.classList.add('on'), 3500)   // 재생 버튼이 사라진 다음에 보여요
  film.append(f)
}

// 내려간 만큼 수심 표시
const rope = document.querySelector('.rope')
if (rope) {
  const depth = document.querySelector('#depth')
  const dive = () => {
    const p = Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))
    rope.style.setProperty('--p', p)
    depth.textContent = Math.round(p * 30) + 'm'
  }
  addEventListener('scroll', dive, { passive: true })
  addEventListener('resize', dive)
  dive()
}
