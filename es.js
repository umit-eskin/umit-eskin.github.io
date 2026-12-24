(function(){
const q=document.querySelector('.find')
const works=Array.from(document.querySelectorAll('#results article'))
const tags=Array.from(document.querySelectorAll('[data-tag]'))
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g,'').replace(/ı/g,'i').replace(/[’‘ʿʾ–\-']/g,' ').replace(/\s+/g,' ').trim()
let active='-1'
if(q){
 /* Türe göre süzme: seçenekler listedeki türlerden çıkarılır */
 const turler=new Map();works.forEach(r=>{const t=r.querySelector('.type')?.textContent.trim();if(t)turler.set(t,(turler.get(t)||0)+1)})
 const [tumTur,turAdi]={tr:['Bütün türler','Yayın türü'],en:['All types','Publication type'],ar:['كل الأنواع','نوع المؤلَّف'],'zh-Hans':['全部类型','成果类型'],es:['Todos los tipos','Tipo de publicación'],fr:['Tous les types','Type de publication'],de:['Alle Arten','Publikationsart']}[document.documentElement.lang]||['All types','Publication type']
 const tur=document.createElement('select');tur.className='tur';tur.setAttribute('aria-label',turAdi);tur.add(new Option(tumTur,''));[...turler].sort((a,b)=>b[1]-a[1]).forEach(([t,k])=>tur.add(new Option(t+' ('+k+')',t)))
 const kutu=q.closest('label');const sar=document.createElement('div');sar.className='suz';kutu.before(sar);sar.append(tur,kutu)
 const filtered=()=>{
   const terms=plain(q.value).split(' ');let n=0
   for(const r of works){
     const good=(active==='-1'||active===r.dataset.topic)&&(!tur.value||r.querySelector('.type')?.textContent.trim()===tur.value)&&terms.every(s=>plain(r.dataset.q).includes(s))
     r.hidden=!good;if(good)n++
   }
   document.getElementById('count').textContent=n
   document.querySelector('.empty').hidden=n>0
 }
 for(const e of tags)e.addEventListener('click',()=>{active=e.dataset.tag;tags.forEach(t=>t.setAttribute('aria-pressed',t===e?'true':'false'));filtered()})
 q.addEventListener('input',filtered)
 tur.addEventListener('change',filtered)
 filtered()
}
const copy=document.getElementById('copy')
if(copy)copy.onclick=async()=>{
 const text=document.getElementById('citation')
 let ok=false
 try{await navigator.clipboard.writeText(text.textContent);ok=true}catch(e){const a=document.createRange();a.selectNodeContents(text);window.getSelection().removeAllRanges();window.getSelection().addRange(a);try{ok=document.execCommand('copy')}catch(e){}}
 if(ok){const old=copy.textContent;copy.disabled=true;copy.textContent=copy.dataset.yes;setTimeout(()=>{copy.textContent=old;copy.disabled=false},1750)}
}
})();
/* Each site's primary text remains on the page. The four alternative
   languages work as an ordinary disclosure even with scripts disabled. */
;(() => {
  const lang = document.documentElement.lang
  const label = {es:'Otros idiomas',fr:'Autres langues',de:'Andere Sprachen',tr:'Özetler',en:'Summaries',ar:'الملخصات','zh-Hans':'其他语言'}[lang]
  const keys = {tr:'Türkçe',en:'English',ar:'العربية',es:'Español','zh-Hans':'简体中文'}
  const shortcuts = new Map()
  document.querySelectorAll('details.translations[data-work]').forEach(el => {
    const sections = [...el.querySelectorAll('.variants > section')]
    if (sections.length !== 4) return
    const box = document.createElement('div')
    box.className = 'abstract-languages'
    const row = document.createElement('div')
    row.className = 'reader-choices'
    row.setAttribute('role','group')
    row.setAttribute('aria-label',label)
    const caption = document.createElement('span')
    caption.textContent = label
    row.append(caption)
    const panels = document.createElement('div')
    panels.className = 'reader-panels'
    const buttons = []
    function show(index) {
      sections.forEach((panel,i) => {
        panel.hidden = i !== index
        buttons[i].setAttribute('aria-expanded',String(i === index))
      })
      panels.hidden = index < 0
    }
    sections.forEach((panel,i) => {
      panel.id ||= 'work-' + el.dataset.work + '-' + panel.lang
      const button = document.createElement('button')
      button.type = 'button'
      button.id = 'choose-' + panel.id
      button.setAttribute('aria-controls',panel.id)
      button.textContent = keys[panel.lang]
      button.lang = panel.lang
      button.dir = panel.dir
      button.addEventListener('click',() => {
        const next = panel.hidden ? i : -1
        show(next)
        if (shortcuts.has(location.hash) && !el.dataset.catalog && location.hash !== '#' + panel.id) {
          history.replaceState(null,'',next === -1 ? location.pathname + location.search : '#' + panel.id)
        } else if (next === -1 && location.hash === '#' + panel.id) {
          history.replaceState(null,'',location.pathname + location.search)
        }
      })
      panel.setAttribute('aria-labelledby',button.id)
      panel.setAttribute('role','region')
      buttons.push(button)
      row.append(button)
      panels.append(panel)
      if (!el.dataset.catalog) shortcuts.set('#'+panel.id,()=>{show(i);box.scrollIntoView({block:'start'})})
    })
    box.append(row,panels)
    show(-1)
    el.replaceWith(box)
  })
  function reveal() {
    const open = shortcuts.get(location.hash)
    if (open) open()
  }
  if (shortcuts.size) {
    window.addEventListener('hashchange',reveal)
    reveal()
  }
})()

/* Google Sites çerçevesinde dış bağlantılar yeni sekmede açılır. */
if(window.top!==window.self)document.querySelectorAll('a[href^="http"]').forEach(a=>{if(a.host!==location.host){a.target="_blank";a.rel=(a.rel+" noopener").trim()}});
