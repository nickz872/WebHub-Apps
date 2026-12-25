const canvas = document.querySelector('body > canvas')
const ctx = canvas.getContext('2d')
function stars(){
  canvas.width = innerWidth
  canvas.height = innerHeight
  for(let n=0;n<innerWidth*innerHeight/2150;n++){
    ctx.fillStyle = 'rgba(165,192,255,' + Math.random()*.65 + ')'
    ctx.beginPath()
    ctx.arc(Math.random()*innerWidth,Math.random()*innerHeight,Math.random()**3+.35,0,Math.PI*2)
    ctx.fill()
  }
}
stars()
window.addEventListener('resize',stars)
const art = document.querySelector('.art img')
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
document.addEventListener('pointermove',event=>{
  if(!motion.matches || event.pointerType !== 'mouse') return
  const x = event.clientX/innerWidth-.5
  const y = event.clientY/innerHeight-.5
  art.style.transform = `perspective(950px) rotateX(${-10*y}deg) rotateY(${10*x}deg) translate(${20*x}px,${20*y}px)`
})
const links = document.querySelectorAll('nav a')
function highlight(){
  let active = '#home'
  for(const section of document.querySelectorAll('section')){
    if(section.getBoundingClientRect().top < innerHeight*.4) active = '#'+section.id
  }
  if(innerHeight+scrollY>=document.body.scrollHeight-1) active='#about'
  links.forEach(link=>{
    if(link.hash===active) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  })
}
addEventListener('scroll',highlight)
highlight()

const sound = document.querySelector('#sound')
let audio
sound.onclick = async ()=>{
  if(!audio){
    audio = new AudioContext()
    const volume = audio.createGain()
    volume.gain.value = 0
    volume.gain.linearRampToValueAtTime(.035,audio.currentTime+2)
    volume.connect(audio.destination)
    for(const pitch of [110,164.81,220.25,277.18,329.63,415.3]){
      const tone = audio.createOscillator()
      const gain = audio.createGain()
      const pulse = audio.createOscillator()
      const depth = audio.createGain()
      tone.frequency.value = pitch
      gain.gain.value = .4
      depth.gain.value = .36
      pulse.frequency.value = pitch/3300
      pulse.connect(depth).connect(gain.gain)
      tone.connect(gain).connect(volume)
      tone.start()
      pulse.start()
    }
    await audio.resume()
  } else if(audio.state==='running') await audio.suspend()
  else await audio.resume()
  const playing = audio.state==='running'
  sound.setAttribute('aria-pressed',playing)
  sound.lastChild.textContent = playing?'Sound on':'Sound off'
}
