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
