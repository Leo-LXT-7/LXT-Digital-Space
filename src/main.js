(() => {
  const $ = s => document.querySelector(s)
  const all = s => [...document.querySelectorAll(s)]
  const file = location.protocol === 'file:'
  const zh = document.documentElement.lang === 'zh-CN'
  const alternate = $('[data-lang]')
  if (!file) alternate.href = zh ? '../' : './zh/'
  // Only a visitor's explicit choice can change the default on a later, unlinked visit.
  try {
    const nav = performance.getEntriesByType('navigation')[0]
    if (!file && !zh && !location.hash && !location.search && !document.referrer &&
        nav?.type === 'navigate' && localStorage.getItem('lxt-edition') === 'zh') {
      location.replace('./zh/')
      return
    }
  } catch {}
  const saveLanguage = () => {
    try { localStorage.setItem('lxt-edition', alternate.dataset.lang) } catch {}
  }
  alternate.addEventListener('click',saveLanguage)
  const syncLink = () => {
    alternate.hash = location.hash && document.getElementById(location.hash.slice(1)) ? location.hash : ''
  }
  syncLink()
  window.addEventListener('hashchange',syncLink)

  const menu = $('button.menu'), nav = $('#primary-nav')
  function showMenu(show) {
    menu.setAttribute('aria-expanded',String(show))
    nav.classList.toggle('open',show)
  }
  menu.addEventListener('click',()=> {
    const opening = !nav.classList.contains('open')
    showMenu(opening)
    if(opening) nav.querySelector('a').focus({preventScroll:true})
  })
  document.addEventListener('click',e=>{
    if (!menu.contains(e.target)) showMenu(false)
  })
  document.addEventListener('focusin',e=>{
    if(!$('header').contains(e.target)) showMenu(false)
  })
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape' && nav.classList.contains('open')) {
      showMenu(false)
      menu.focus()
    }
  })
  matchMedia('(max-width:800px)').addEventListener('change',()=>showMenu(false))

  function view(id) {
    all('[data-view]').forEach(btn=>{
      const show=btn.dataset.view===id
      btn.setAttribute('aria-pressed',String(show))
      document.getElementById(btn.dataset.view).hidden=!show
    })
  }
  all('[data-view]').forEach(btn=>{
    btn.setAttribute('aria-label',btn.textContent.trim())
    btn.addEventListener('click',()=>view(btn.dataset.view))
  })
  function revealProject() {
    const target=document.getElementById(location.hash.slice(1))
    if (target && $('#gallery').hidden && $('#gallery').contains(target)) {
      view('gallery')
      target.scrollIntoView()
    }
  }
  window.addEventListener('hashchange',revealProject)
  all('[data-open]').forEach(btn=>btn.addEventListener('click',()=>{
    const dialog=document.getElementById('case-'+btn.dataset.open)
    dialog.showModal()
    dialog.scrollTop=0
    dialog.querySelectorAll('img').forEach(im=>im.loading='eager')
    dialog.addEventListener('close',()=>btn.focus({preventScroll:true}),{once:true})
  }))
  all('dialog').forEach(dialog=>{
    dialog.querySelector('.close').addEventListener('click',()=>dialog.close())
    dialog.addEventListener('click',e=>{
      if(e.target!==dialog)return
      const box=dialog.getBoundingClientRect()
      if (e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()
    })
  })

  const controls=$('.slide-controls'), gallery=$('.paw')
  const slides=JSON.parse(controls.dataset.slides), descriptions=JSON.parse(controls.dataset.alts)
  let index=0
  const slideBy = async step=>{
    index=(index+step+slides.length)%slides.length
    const requested=index
    const img=new Image()
    img.src=slides[index]
    img.alt=descriptions[index]
    try{await img.decode()}catch{return}
    if (requested!==index) return
    $('.slides').replaceChildren(img)
    gallery.dataset.slide=String(index)
    $('.slide-controls b').textContent='0'+(index+1)
  }
  all('[data-step]').forEach(btn=>btn.addEventListener('click',()=>slideBy(Number(btn.dataset.step))))
  gallery.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      slideBy(e.key==='ArrowLeft'?-1:1)
    }
  })
  let touch
  gallery.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
  gallery.addEventListener('touchend',e=>{
    if (!touch)return
    const dx=e.changedTouches[0].clientX-touch.clientX
    if (Math.abs(dx)>50 && Math.abs(dx)>2*Math.abs(e.changedTouches[0].clientY-touch.clientY))slideBy(dx>0?-1:1)
    touch=null
  })

  const track=$('.track'),audio=$('audio')
  function updatePlayer(){
    const playing=!audio.paused
    track.setAttribute('aria-pressed',String(playing))
    $('[data-track]').textContent=playing?track.dataset.pause:track.dataset.play
    $('.track time').textContent='0:'+String(playing?Math.floor(audio.currentTime):29).padStart(2,'0')
  }
  track.addEventListener('click',async()=>{
    if(!audio.paused) return audio.pause()
    try{await audio.play()}catch{
      track.hidden=true
      $('.audio-backup').hidden=false
    }
  })
  ;['pause','play','timeupdate','ended'].forEach(event=>audio.addEventListener(event,updatePlayer))
  window.addEventListener('pagehide',()=>audio.pause())

  const copy=$('[data-email]'), feedback=$('.channels [role=status]')
  let reset
  copy.addEventListener('click',async()=>{
    clearTimeout(reset)
    try{
      if (!navigator.clipboard?.writeText) throw Error()
      await Promise.race([
        navigator.clipboard.writeText(copy.dataset.email),
        new Promise((_,reject)=>setTimeout(reject,1400))
      ])
      copy.classList.add('ok')
      feedback.textContent=copy.dataset.copied
    }catch{
      const selection=getSelection()
      selection.removeAllRanges()
      const range=document.createRange()
      range.setStart(copy.previousElementSibling.firstChild,0)
      range.setEnd(copy.previousElementSibling.firstChild,copy.dataset.email.length)
      selection.addRange(range)
      feedback.textContent=zh?'已选中邮箱地址，请复制':'Email selected. Copy it now.'
    }
    reset=setTimeout(()=>{copy.classList.remove('ok');feedback.textContent=''},2600)
  })
  const clock=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Shanghai'})
  const tick=()=>{$('[data-clock]').textContent=clock.format(new Date())}
  tick()
  setInterval(tick,15000)
})()
