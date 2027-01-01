let rules18={}
const enabled18=k=>rules18[k]!==false
let live18=[]
function eventsPanel18(){
 show('Événements',live18.length?live18.map((e,i)=>{
 const date=d=>fmt(d,{day:'numeric',month:'long',year:'numeric'})
 return `<section class="event18"><small>✦ ÉVÉNEMENT DU MOIS</small><h2>${safe17(e.title)}</h2><strong>${date(e.start)} → ${date(e.end)}</strong><p>${safe17(e.body)}</p>${e.outfit&&unlocked15()[e.outfit]?b('try18:'+e.id,'Essayer · '+extra15[e.outfit][0],'primary'):''}</section>`
 }).join(''):'<p>Aucun événement en cours. Les prochains rendez-vous apparaîtront ici.</p>')
}
function apply18(r={},events=[]){
 const updated=JSON.stringify(live18)!==JSON.stringify(events)
 live18=events
 if(!updated&&JSON.stringify(r)===JSON.stringify(rules18))return
 rules18=r
 for(const k of ['photo','week','hearts','bamboo','bed','ask','quiz','invite','talk','join']){
  document.documentElement.classList.toggle('no-'+k,!enabled18(k))
 }
 if(localCopy)render()
}
const field18=[['first','Prénom','given-name'],['last','Nom','family-name'],['city','Ville d’activité','address-level2'],['email','E-mail (facultatif)','email'],['phone','Téléphone (facultatif)','tel']]
function private18(){
 let info={}
 try{info=me?.info18||{}}catch{}
 return '<details class="info18" '+(me?'open':'')+'><summary>Prénom, nom et ville d’activité</summary><small>Facultatif · Uniquement sur cet appareil. Tes amis voient ton pseudo.</small>'+field18.map(([key,title,auto])=>'<label>'+title+'<input maxlength="100" id="p18'+key+'" type="'+(key==='email'?'email':key==='phone'?'tel':'text')+'" autocomplete="'+auto+'" value="'+safe17(info[key]||'').replaceAll('"','&quot;')+'"></label>').join('')+'</details>'
}
const $ = (q) => document.querySelector(q),
  main = $("main"),
  nav = $("nav"),
  dlg = $("dialog"),
  toast = $("#toast");
const paths = {camera:"M2 7H7L9 4H15L17 7H22V20H2ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13",
  home: "M3 10 12 3 21 10V20Q21 21 20 21H15V14H9V21H4Q3 21 3 20Z",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",
  userPlus: "M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21a8 7 0 0 1 14-4M20 9v6m-3-3h6",
  star: "M12 2l3 6.4 7 1-5 5 .9 7-5.9-3-6.1 3 1-7-5-5 7-1Z",
  cup: "M6 3H18V9A6 6 0 0 1 6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V21M7 21H17",
  bell: "M5 10a7 7 0 0 1 14 0Q19 15 21 17H3Q5 15 5 10M10 20Q12 23 14 20",
  plus: "M12 4V20M4 12H20",
  right: "M9 5 16 12 9 19",
  left: "M15 5 8 12 15 19",
  x: "M5 5 19 19M19 5 5 19",
  calendar:
    "M4 5H20Q21 5 21 7V20Q21 21 19 21H5Q3 21 3 20V7Q3 5 4 5M3 10H21M8 3V7M16 3V7M8 15H11",
  chart: "M5 20V13M12 20V4M19 20V9",
  friends:
    "M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20a7 6 0 0 1 14 0M17 4Q23 8 17 12M18 15Q22 16 22 20",
  more: "M5 12h.2M12 12h.2M19 12h.2",
  lock: "M5 10H19V21H5ZM8 10V7a4 4 0 0 1 8 0V10",
};
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
  paths[k] +
  '"/></svg>';
const b = (act, label, cls = "", attrs = "") =>
  `<button type="button" class="${cls}" data-a="${act}" ${attrs}>${label}</button>`;
const circle = (a, i, t) => b(a, icon(i), "circle", 'aria-label="' + t + '"');
const pad = (n) => String(n).padStart(2, "0"),
  parse = (s) => new Date(s + "T12:00:00Z"),
  iso = (d) => d.toISOString().slice(0, 10);
const today = () =>
    new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" }),
  time = () =>
    new Date().toLocaleTimeString("fr-FR", {
      timeZone: "Europe/Paris",
      hour: "2-digit",
      minute: "2-digit",
    });
const shift = (s, n) => iso(new Date(+parse(s) + n * 86400000)),
  fmt = (s, opts) =>
    parse(s).toLocaleDateString("fr-FR", { ...opts, timeZone: "UTC" }),
  cap = (s) => s[0].toUpperCase() + s.slice(1);
const full = (s) =>
    cap(
      fmt(s, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    ),
  mon = (s) => cap(fmt(s + "-01", { month: "long", year: "numeric" }));
const dot = (n) => '<i class="dot d' + Math.min(n || 0, 4) + '"></i>';
let data = [],
  me = null,
  social = null,
  page = 0,
  kind = 0,
  month = today().slice(0, 7),
  year = false,
  other = "",
  league = "",
  mode = 0,
  timer,
  selected,
  editing,
  face = 0,
  daySeen = today();
const counts = (k = 0) =>
  data
    .filter((e) => e.k === k)
    .reduce((d, e) => ((d[e.d] = (d[e.d] || 0) + 1), d), {});
const sum = (d) => Object.values(d).reduce((a, b) => a + b, 0);
const avatar = (u = me) => badgePortrait(u)?'<span class="face"><img class="headIcon" alt="" src="'+badgePortrait(u)+'"></span>': 
  `<span class="face f${u?.face || 0}">${u?.name ? u.name[0].toUpperCase() : '<img src="/buddy.svg" alt="">'}</span>`;
const line = (a, t, r = "") =>
  b(a, '<span class="grow">' + t + "</span>" + r + icon("right"), "line");
const tabs = (a, items, sel) =>
  '<div class="tabs">' +
  items.map((s, i) => b(a + ":" + i, s, i == sel ? "on" : "")).join("") +
  "</div>";
function show(title, html) {
  dlg.innerHTML = `<article class="stack"><div class="row between"><h2 class="grow">${title}</h2>${circle("close", "x", "Fermer")}</div>${html}<div role="alert" class="error"></div></article>`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
function msg(t, id) {
  clearTimeout(timer);
  toast.innerHTML = t + (id ? b("undo:" + id, "Annuler") : "");
  toast.style.display = "flex";
  timer = setTimeout(() => (toast.style.display = "none"), 4500);
}
function error(t) {
  if (dlg.open) $(".error").textContent = t;
  else msg(t);
}
function save(next, id) {
  try {
    commitState({...localCopy,log:next});
  } catch {
    error("Échec de l’enregistrement. Vérifie le stockage disponible.");
    return false;
  }
  data = next;
  dlg.close();
  render();
  if (id) {
    if(enabled18('animation'))navigator.vibrate?.(22);
    const actor=$(".model"),type=next.find(e=>e.id===id)?.k
    if(actor && enabled18('animation') && (type===0||type===1)){
      const words=type===0?["PAF !","PAF !","AAAH !"]:["HOP !","OH !","WOUH !"]
      glowDesk15(actor,type)
      actor.classList.add(type===0?"pump":"leap")
      if(type===0)punch12(actor);else actor.insertAdjacentHTML("beforeend",'<span aria-hidden="true" class="fx6">'+words.map(w=>'<i>'+w+'</i>').join('')+'</span>')
    }
    msg(type===0?"Secouage de bambou !":"Secouage de couette", id);
  }
  if (me) sync();
  return true;
}
const optionsLook=[
['Peau','#ffcc9a','#e99b65','#bd704a','#834630','#532d25','#f1b18a','#c98e71'],
['Coupe','Mèche','Boucles','Rasé','Longue','Chauve','Frange'],
['Cheveux','#2a2029','#683d2b','#dfac5e','#b9512b','#cdc3bc','#977054','#6943cf'],
['Barbe','Courte','Aucune','Moustache','3 jours'],
['Lunettes','Aucune','Vue','Soleil'],
['Vestes','#ff712f','#e83949','#169888','#704acc','#343743','#faf5ed','#2452eb'],['Visage','Ovale','Carré','Fin'],['Sourire','Large','Discret','Malicieux'],['Yeux','#78452b','#58adcf','#71a378','#302037','#ac9139']]
const extra15=[
 ['Classique','Libre','Ta veste personnalisée','#ff8336'],
 ['Club néon','Commun','Bienvenue au club','#7442dd'],
 ['Police','Rare','Personnalise et enregistre ton avatar','#324973'],
 ['Pompier','Rare','Crée ou rejoins une ligue','#c43140'],
 ['Gala','Épique','7 jours depuis ton inscription','#212239'],
 ['Disco','Légendaire','30 jours depuis ton inscription','#ea9b2c'],
 ['Minuit','Commun','Bienvenue au club','#6632bc'],
 ['Cabaret','Épique','7 jours depuis ton inscription','#a72b64'],
 ['Western','Rare','Personnalise et enregistre ton avatar','#985234'],
 ['Jupe plissée','Commun','Bienvenue au club','#6354b6'],
 ['Porte-jarretelles','Commun','Bienvenue au club','#e94784'],
 ['Harnais satin','Commun','Bienvenue au club','#a97cf5'],
 ['Maillot de bain','Commun','Bienvenue au club','#14cabe']
]
const tones15=['#9da4ba','#65dfab','#6eafff','#d49cff','#ffc457','#76f0ff']
function holiday15(){
 const d=today().slice(5)
 return d==='12-31'||d<='01-02'?'Nouvel An':d>='10-25'&&d<='10-31'?'Halloween':d>='12-20'&&d<='12-26'?'Noël':d>='02-12'&&d<='02-15'?'Saint-Valentin':''
}
function book15(add={}){
 const key='ps15.rewards.'+(social?.id||me?.ward15||'local')
 let old={}
 try{old=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const start=social?.people?.[social.id]?.since||old.start||today()
 const age=Math.floor((parse(today())-parse(start))/86400000)
 const flags={...old,...social?.prizes15,...add,start}
 if(age>=7)flags.week=true
 if(age>=30)flags.month=true
 if(social?.groups?.length)flags.team=true
 if(holiday15()==='Nouvel An')flags.nye=true
 try{if(JSON.stringify(old)!==JSON.stringify(flags))localStorage.setItem(key,JSON.stringify(flags))}catch{}
 return flags
}
function unlocked15(){
 const f=book15()
 return [true,true,!!f.style,!!f.team,!!f.week,!!f.month,true,!!f.week,!!f.style,true,true,true,true].map((v,i)=>!i||(enabled18('extras')&&enabled18('item'+i)&&(rules18.free===true||live18.some(e=>e.outfit===i)||v)))
}
function extras15(){
 const ok=unlocked15(),festival=holiday15()
 return `<div class="tally15"><strong>Collection EXTRA</strong><small>${ok.filter(Boolean).length-1} / ${ok.filter((v,i)=>!i||enabled18("item"+i)).length-1} débloquées</small></div>
 <div class="items15">${[0,10,12,11,1,2,3,4,5,6,7,8,9].filter(i=>!i||enabled18("item"+i)).map(i=>{const [label,rare,tip]=extra15[i];const name=i===12&&!draft[12]?"Slip de bain":label;
 const art=[...draft];art[13]=i
 const color=tones15[['Libre','Commun','Rare','Épique','Légendaire','Événement'].indexOf(rare)]
 return b('suit15:'+i,`<div style="--tint:${color}">${figure(art,draft[12]?(i>=10?'0 -26 300 368':'-10 -10 320 430'):'-20 -17 340 471')}<small>${rare}</small>${ok[i]?(draft[13]===i?'<i>✓</i>':''):'<i>'+icon('lock')+'</i>'}</div><strong>${name}</strong><span>${ok[i]?(draft[13]===i?'Équipée':'Disponible'):tip}</span>`,draft[13]===i?'worn15':'','aria-pressed="'+(draft[13]===i)+'" aria-disabled="'+!ok[i]+'"')
 }).join('')}</div>
 <small>Fais défiler les tenues. Les succès restent acquis. L’ancienneté part de l’inscription ou du premier lancement en mode local.</small>
 ${festival?b('event15',(draft[14]?'✓ ':'')+'Étoiles · '+festival+' · temporaire',draft[14]?'primary':'secondary'):''}`
}
function kit15(n){
 const gold='#ffdc70',white='#fffcf0'
 const bib='<path fill="#fff9ee" d="M110 220L149 313L188 220Z"/><path fill="#d63565" d="M126 232L149 241L172 232V254L149 245L126 254Z"/>'
 const star='<path fill="#ffda59" d="M97 249L102 260L114 261L105 270L108 282L97 276L86 282L89 270L80 261L92 260Z"/>'
 const skirt='<path fill="url(#kit4)" d="M72 353H226L259 442Q143 473 37 442Z"/><path stroke="#ffffff70" fill="none" stroke-width="6" d="M90 364L71 438M121 367L112 447M149 368V449M178 367L186 447M209 366L225 438"/>'
 const uniform='<path fill="url(#kit4)" d="M76 217L147 226L222 217L210 276L227 381H69L84 277Z"/>'
 const belt='<path fill="#231931" d="M72 341H225V362H72Z"/><rect x="134" y="338" width="31" height="27" rx="4" fill="#ffce6b"/>'
 return ['', '<path fill="none" stroke="#6bfff1" stroke-width="9" d="M91 245L130 276L111 281L158 320"/>',
 uniform+star+'<path fill="#171c34" d="M138 230H160L155 248L163 305L149 321L135 305L143 248Z"/>'+belt,
 uniform+'<path stroke="#ebff77" stroke-width="16" d="M82 287H216M76 319H221"/><path stroke="white" d="M82 287H216M76 319H221"/>'+belt,
 uniform+bib+'<path fill="#515574" d="M90 218L130 232L149 314L96 262L114 254ZM208 218L168 232L149 314L202 262L184 254Z"/>',
 uniform+'<path fill="#2f194c" d="M105 221L148 305L193 221Z"/>'+star+belt+'<path stroke="#ffefbb" stroke-width="6" d="M91 308H109M100 299V317M173 278H187M180 271V285"/>',
 uniform+bib+star+belt,
 uniform+bib+'<path fill="none" stroke="#ffd99b" d="M118 269L177 319M177 269L118 319M111 290H182"/>'+skirt+belt,
 uniform+'<path fill="#c9352d" d="M94 221L149 285L201 221Z"/>'+star+belt,
 skirt+belt][n]||''
}
function hat15(n){
 const peak='<path fill="#232342" d="M59 66Q149 43 238 66Q190 98 59 66Z"/>'
 return ({2:'<path fill="#39517e" d="M62 65L40 30L148 4L258 30L236 65Z"/>'+peak+'<path fill="#ffd46a" d="M132 28H165Q165 50 149 53Q132 50 132 28"/>',
 3:'<path fill="#e64032" d="M44 70Q47 5 148 5Q248 5 254 70L278 81H20Z"/><path stroke="#ffdf53" stroke-width="11" d="M61 49H237"/><path fill="#ffd863" d="M126 23H172Q175 61 149 69Q122 61 126 23Z"/>',
 5:'<path fill="#ffd447" d="M86 66L73 11L120 38L148 1L179 38L223 11L210 66Z"/><circle cx="149" cy="47" r="11" fill="#ff338e"/>',
 6:'<path fill="#291b47" d="M86 62L79 4H218L211 62L253 69H45Z"/><path stroke="#ffe078" stroke-width="13" d="M89 47H209"/>',
 7:'<path fill="#e54a85" d="M194 64Q175 1 232 0Q253 30 194 64Z"/><circle cx="191" cy="59" r="17" fill="#ffdc82"/>',
 8:'<path fill="#9e5537" d="M30 33Q51 56 79 50L99 5L150 15L199 5L218 50Q248 56 269 33Q266 113 30 78Z"/><path stroke="#ffd686" stroke-width="8" d="M83 47Q145 61 213 47"/>'})[n]||''
}
const questions15=[
 ['Pour un moment intime, je préfère…','La lumière tamisée','Le noir complet'],
 ['Quand le désir monte, je préfère…','Faire le premier pas','Qu’on me séduise'],
 ['Côté bisous, je préfère…','Dans le cou','Sur les lèvres'],
 ['Pour faire monter la tension, je préfère…','Un message coquin','Un regard appuyé'],
 ['Pour les câlins, je suis plutôt…','Au réveil','Tard le soir'],
 ['Pour les préliminaires, je préfère…','Un massage sensuel','Des baisers prolongés'],
 ['Côté ambiance, je préfère…','Une playlist sensuelle','Le silence'],
 ['Dans l’intimité, je préfère…','La spontanéité','Prendre le temps de préparer'],
 ['Pour une soirée à deux, je préfère…','Une douche à deux','Un bain moussant'],
 ['Pendant un moment intime, je préfère…','Des mots doux','Des mots coquins'],
 ['Après un rapport, je préfère…','Rester enlacés','Discuter sous la couette'],
 ['Mon petit faible, c’est…','Un parfum envoûtant','Une voix séduisante']
]
function quizView15(m,mine){
 const [title,...opts]=questions15[m.q]
 const done=m.guess!==undefined
 const choices=opts.map((t,i)=>b('guess15:'+m.id+':'+i,t,'secondary')).join('')
 const result=m.pass?'Défi passé · choix masqué':done?`<strong>${m.guess===m.answer?'Dans le mille !':'Raté !'}</strong><div>${mine?'Ton choix':'Son choix'} · ${opts[m.answer]}</div><div>Pari · ${opts[m.guess]}</div>`:mine?'Ton choix · '+opts[m.answer]+'<small>En attente de son pari</small>':choices+b('pass15:'+m.id,'Passer','link')
 return `<section class="quiz15"><small>⚡ ${mine?'Défi envoyé':'Devine son choix'}</small><b>${title}</b>${result}</section>`
}
function question15(){
 const node=$('#ask15')
 if(!node)return
 const q=+$('#question15').value
 node.innerHTML='<small>Choisis ta préférence pour envoyer le défi. Elle sera révélée après son pari.</small>'+questions15[q].slice(1).map((opt,i)=>b('challenge15:'+q+':'+i,opt,'secondary')).join('')
}
function duel15(){
 return `<details class="duel15"><summary>⚡ Défier mon pote</summary><select id="question15" aria-label="Question du défi">${questions15.map(([q],i)=>'<option value="'+i+'">'+q+'</option>').join('')}</select><div id="ask15"></div></details>`
}
let peer15='',messages15=[],busy15=false
const safe15=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function thread15(){
 const area=$('#messages15')
 if(!area)return
 const near=area.scrollHeight-area.clientHeight-area.scrollTop<65
 area.innerHTML=messages15.map(m=>{
 const mine=m.from===social.id
 const stamp=new Date(m.at).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
 const invite=m.league?`<strong>🏆 ${safe15(m.title)}</strong><small>Invitation à la ligue</small>${m.expired?'Invitation expirée':m.joined?'Déjà membres':mine?'Invitation envoyée':b('accept15:'+m.id,'Rejoindre','secondary')}`:''
 return `<div class="${mine?'mine15':''}">${m.q!==undefined?quizView15(m,mine):invite||safe15(m.text)}<time>${stamp}</time></div>`
 }).join('')||'<p>Envoie un message ou invite ton ami dans une ligue.</p>'
 if(near)area.scrollTop=area.scrollHeight
}
function inbox15(){
 if(!social?.friends.includes(peer15))return
 const leagues=social.groups.filter(g=>!g.members[peer15])
 show(social.people[peer15].name,`<div id="messages15"></div>
 ${duel15()}<details class="invite15"><summary>🏆 Inviter à une ligue</summary>${leagues.map(g=>b('sendLeague15:'+g.code,g.name+' · Inviter','secondary')).join('')||'<p>Tu n’as aucune ligue à proposer. Crée une ligue ou choisis un autre ami.</p>'}</details>
 <div class="row"><input id="write15" maxlength="400" autocomplete="off" placeholder="Ton message" aria-label="Ton message">${b('send15','Envoyer','primary')}</div>
 <small>50 derniers messages sur le serveur, sans chiffrement de bout en bout. Retirer un ami efface la conversation pour vous deux.</small>`)
 thread15()
 $('#messages15').scrollTop=$('#messages15').scrollHeight
 $('#question15').onchange=question15;question15()
 for(const d of dlg.querySelectorAll('details'))d.ontoggle=()=>{if(d.open){for(const x of dlg.querySelectorAll('details'))if(x!==d)x.open=false;d.scrollIntoView({block:'nearest'})}}
 $('#write15').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('[data-a="send15"]').click()}}
}
async function chatAction15(a,x,el){
 if(busy15)return
 const peer=a==='chat15'?x:peer15
 if(!social?.friends.includes(peer))return error('Amitié indisponible.')
 const input=$('#write15'),text=input?.value.trim()
 if(a==='send15'&&!text)return error('Écris un message.')
 if(a==='accept15'&&!confirm('Rejoindre cette ligue ? Tous ses membres verront ton calendrier complet de pafs, y compris les jours passés.'))return
 busy15=true;el.disabled=true
 try{
 const bits=el.dataset.a.split(':')
 const quiz=['challenge15','guess15','pass15'].includes(a)
 const op=quiz?a:a==='chat15'?'read15':a==='accept15'?'accept15':'talk'
 const ok=await sync(op,{peer,...(a==='challenge15'?{q:+x,answer:+bits[2]}:quiz?{message:x,guess:+bits[2]}:a==='send15'?{text}:a==='sendLeague15'?{league15:x}:a==='accept15'?{message:x}:{})})
 if(!ok)return
 if(a==='chat15'){if(page!==3||other||dlg.open)return;peer15=peer;inbox15()}
 else if(dlg.open&&peer15===peer){
 if(a==='send15'&&input?.value.trim()===text)input.value=''
 if(a==='accept15'){inbox15();msg('Ligue rejointe')}
 if($('.invite15'))$('.invite15').open=false;if($('.duel15'))$('.duel15').open=false
 thread15();$('#messages15').scrollTop=$('#messages15').scrollHeight
 }
 }finally{busy15=false;el.disabled=false}
}
dlg.addEventListener('close',()=>{peer15='';messages15=[]})
setInterval(async()=>{
 if(document.hidden||!dlg.open||!peer15||!$('#messages15')||busy15||!me||localDemo)return
 const peer=peer15
 if(await sync('read15',{peer})&&peer===peer15)thread15()
 else if(peer===peer15&&!social?.friends.includes(peer))dlg.close()
},12000)
let draft,cat=0
function lookKey(){return 'ps.style.'+"local"}
function look(){
 const vals=[1,...Array(20).fill(0)]
 try{const a=JSON.parse(localStorage.getItem(lookKey()))||[1,3,0,1,0,3,2,0,0,0,0,0,1,6,1];const ok=unlocked15();if(!localStorage.getItem(lookKey())&&enabled18('extras')&&enabled18('item6'))ok[6]=true;return vals.map((v,i)=>i>=15&&!enabled18('shape')?0:i>=15?(Number.isInteger(a[i])&&Math.abs(a[i])<=5?a[i]:0):i===12?(a[i]===1?1:0):i===13?(Number.isInteger(a[i])&&ok[a[i]]?a[i]:0):i===14?(holiday15()&&a[i]?1:0):Number.isInteger(a[i])&&(i>=9?Math.abs(a[i])<=4:a[i]>=0&&a[i]+1<optionsLook[i].length)?a[i]:v)}catch{return vals}
}
function headArt(a,skin,hair){
 const [,h,,beard,glasses,,shape,smile,eye,gap,nose,width]=a
 const ink='#251931',eyes=optionsLook[8][eye+1]
 const cheeks=['Q72 198 139 211Q148 213 157 211Q224 198 224 148','L79 178Q83 195 113 205Q149 218 185 205Q216 195 219 178L224 148','Q78 183 122 207Q148 222 174 207Q218 183 224 148'][shape]
 const cut=['M73 135L63 97Q43 95 39 69Q51 76 62 70Q43 60 51 35Q68 50 99 30Q152 -2 189 21L186 11Q214 15 213 44Q246 46 236 94L224 135L214 133L209 93Q199 86 193 68Q145 117 86 101L82 134Z','M74 136Q56 129 63 107Q33 97 48 69Q34 42 70 40Q79 12 103 24Q121 0 145 18Q174 -1 189 28Q219 15 230 51Q260 58 239 89Q249 113 220 132L209 105Q188 117 177 89Q156 115 131 93Q106 116 89 98L82 134Z','M73 135Q51 34 148 34Q240 34 223 134L214 133L210 92L191 76Q147 86 106 76L87 92L82 134Z','M71 149Q38 56 93 33Q139 10 162 29Q235 20 238 109L226 158Q208 136 208 102Q180 91 159 58Q144 95 87 108L80 146Z','','M71 138Q39 70 74 46Q98 13 145 29Q219 6 236 78L224 135L213 133L202 81L172 94L176 70L130 99L137 72L84 111L82 135Z'][h]
 return `<g transform="translate(149 212) scale(${[1,.99,.916][shape]} 1) translate(-149 -212)">
 <path fill="${skin}" d="M78 129C46 102 39 169 83 165M219 128C250 101 257 169 215 165"/>
 <path fill="none" stroke="#812c28" stroke-opacity=".44" stroke-width="5" d="M64 139Q68 132 76 151M232 139Q228 132 220 151"/>
 <path fill="url(#skin4)" d="M224 148C238 72 204 43 148 43C92 43 58 72 72 148${cheeks}Z"/>
 <path fill="#952837" stroke="none" opacity=".14" d="M75 132Q76 193 147 208Q84 194 75 157Z"/>
 ${[99,197].map(x=>`<ellipse cx="${x}" cy="157" rx="19" ry="10" stroke="none" fill="url(#blush4)"/>`).join('')}
 ${[112-gap,184+gap].map((x,i)=>`<g transform="translate(${x} 135)">
 <path d="M-17 1Q-15 -19 0 -18Q17 -18 17 1C17 24 -17 24 -17 1" stroke-width="2.4" fill="white"/>
 <ellipse rx="11" ry="14" cy="1" fill="${eyes}" stroke-width="2"/><ellipse fill="#1c1323" rx="6" ry="9"/>
 <circle cx="-4" cy="-6" r="4.3" stroke="none" fill="white"/><circle cx="5" cy="5" r="1.8" stroke="none" fill="white"/>
 <path d="${i?'M-17 -24Q-2 -34 17 -28':'M-17 -28Q-2 -34 17 -24'}" stroke="${hair}" stroke-width="7" fill="none"/>
 </g>`).join('')}
 <path fill="#6d281e" opacity=".32" stroke="none" d="M145 141L137 ${153+nose}Q149 ${165+nose} 160 ${153+nose}Q153 155 145 141"/>
 <path stroke="white" opacity=".47" d="M144 151L149 150"/>
 ${beard===0||beard===3?`<path fill="url(#hair4)" opacity="${beard===3?.38:1}" stroke-width="2" d="M223 144Q210 178 185 178Q148 150 111 178Q86 178 73 144L72 148${cheeks}Z"/>`:''}
 ${beard===2?'<path fill="url(#hair4)" d="M111 175Q128 154 148 165Q168 154 185 175Q161 181 148 173Q135 181 111 175Z"/>':''}
 <g transform="translate(148 176) scale(${1+width*.035} 1)" stroke-width="3">
 ${smile===0?'<path d="M-26 -1Q0 5 26 -3Q4 32 -26 -1Z" fill="#fffdf3"/>':smile===1?'<path d="M-20 1Q0 16 21 0" fill="none"/>':'<path d="M-18 6Q10 10 23 -6" fill="none"/>'}
 </g>
 ${cut?`<path fill="url(#hair4)" d="${cut}"/>`:''}
 ${h===0?'<path stroke="none" fill="white" opacity=".2" d="M60 54Q89 62 129 34Q159 18 179 36Q156 33 136 50Q89 89 60 54M79 90Q156 86 192 41Q172 88 79 90"/>' : h===1?'<path fill="none" stroke="#fff" opacity=".22" stroke-width="8" d="M72 66Q85 42 105 53M113 41Q126 26 141 41M158 57Q180 38 191 60"/>':h!==4?'<path stroke="white" stroke-width="7" fill="none" opacity=".17" d="M89 69Q118 37 169 49"/>':''}
 ${glasses?`<g fill="${glasses===2?'#151c37':'#a1eeff21'}" stroke-width="5">${[111,185].map(x=>`<rect x="${x-29}" y="115" width="58" height="43" rx="17"/><path stroke="white" opacity=".55" d="M${x-17} 134l9 -10"/>`).join('')}<path fill="none" d="M140 130Q148 125 156 130M81 128L72 123M215 128L224 123"/></g>`:''}
 </g>`
}
function fashion151(a,box,serial){
 const femme=a[12]===1,skin=optionsLook[0][1+a[0]],hair=optionsLook[2][1+a[2]],iris=optionsLook[8][a[8]+1]
 const trim=a[13]===10?'#ffce52':'#c6a7ff',ink='#20172b',gold='#ffda91'
 const crop=box==='0 -26 300 368'?box:box.includes('240 2')?'54 -34 192 192':box.includes('270 265')?'37 89 226 292':box.includes('340 471')?'0 0 300 495':'0 -28 300 650'
 const side=fn=>[0,1].map(i=>'<g transform="'+(i?'translate(300 0) scale(-1 1)':'translate(0 0)')+'">'+fn(i)+'</g>').join('')
 const lace=a[13]===10,swim=a[13]===12
 return `<svg viewBox="${crop}" class="playerArt mode151" style="fill:${skin}" stroke="${ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
 <defs><linearGradient id="surf${serial}" x1="0" x2=".95" y2="1"><stop stop-color="#48ffdf"/><stop offset=".54" stop-color="#018fbc"/><stop offset="1" stop-color="#25387f"/></linearGradient><radialGradient id="skin4" cx=".62" cy=".36" r=".72"><stop stop-color="${skin}"/><stop offset=".64" stop-color="${skin}"/><stop offset="1" stop-color="#863737"/></radialGradient>
 <radialGradient id="blush4"><stop stop-color="#f34843" stop-opacity=".42"/><stop offset="1" stop-color="#f34843" stop-opacity="0"/></radialGradient>
 <linearGradient id="hair4" x1="0" y1="0" x2=".28" y2="1"><stop stop-color="${hair}"/><stop offset=".51" stop-color="${hair}"/><stop offset="1" stop-color="#221425"/></linearGradient>
 <linearGradient id="silk${serial}" x1="0" x2="1" y2=".5"><stop stop-color="#161328"/><stop offset=".46" stop-color="${lace?'#5940cf':'#413363'}"/><stop offset="1" stop-color="#151024"/></linearGradient></defs>
 <ellipse cx="149" cy="597" rx="136" ry="12" fill="#12122a" opacity=".6" stroke="none"/>
 <g class="actor"><g class="hip">
 ${side(()=>`<path d="M92 271Q73 307 87 365L91 415C72 462 91 502 91 560H110L125 469Q134 442 128 414L147 306Z"/>
 ${swim?`<path d="M91 550L110 550L116 592Q95 605 52 596Q42 584 68 576Z"/><path fill="#153b5c" d="M48 584L117 585L117 598H48Z"/><path stroke="#48f5d6" stroke-width="8" d="M58 582L83 566L109 582"/>`:`<path fill="${lace?'#302337':'#211f36'}" fill-opacity="${lace?.86:1}" d="M84 348L140 356L128 414Q134 442 125 469L110 565H91C91 502 72 462 91 415Z"/>
 <path fill="#17132a" d="M84 348L140 356L137 378L86 371Z"/><path fill="none" stroke="${trim}" d="M85 353L138 361M88 366L136 372"/>
 <path fill="none" stroke="#fff" opacity=".2" d="M96 387L101 418Q91 456 101 517"/>
 <path fill="#181426" d="M88 542L115 546L118 595H107L103 579L81 598H44Q42 587 59 580L83 566Z"/><path stroke="${trim}" d="M51 591H77L96 574"/>`}
 `)}
 </g><g class="upper">
 ${a[1]===3?`<path fill="${hair}" d="M98 49Q100 -10 150 1Q201 0 201 67L223 169Q197 195 152 184Q100 202 75 172Z"/>`:''}
 <path d="M90 128Q62 121 58 154L37 233Q35 247 47 256L88 290L97 269L65 233L101 173ZM211 124Q237 121 241 154L264 237L239 245L202 164Z"/>
 <path fill="url(#silk${serial})" d="M67 269L82 249L100 267L86 288Z"/>
 <path d="${femme?'M133 81L131 106L90 123Q77 128 88 159L111 220Q114 234 92 268L86 293L214 293L208 268Q186 234 189 220L212 159Q223 128 210 123L169 106L167 81Z':'M130 81L126 104L79 119Q59 127 85 169L103 223L97 285H203L197 223L215 169Q241 127 221 119L174 104L170 81Z'}"/>
 <path stroke="none" fill="#703748" opacity=".32" d="M131 92L129 109L153 127L169 99Z"/>
 ${swim?`${femme?`<path fill="url(#surf${serial})" d="M98 120L111 114Q149 190 189 114L202 120L210 173Q183 212 198 247L216 288Q176 294 163 320H137Q124 294 84 288L102 247Q117 212 90 173Z"/>
<path fill="#183481" d="M103 197Q148 215 204 176L191 217Q153 252 105 232Z" stroke="none"/>
<path stroke="#fff4e8" stroke-width="8" fill="none" d="M104 193Q146 214 205 171M104 231Q149 251 190 218"/>
<path fill="#fc746a" d="M100 253Q144 275 199 243L205 260Q148 289 94 269Z"/>
<path fill="none" stroke="#fff6ea" d="M102 122Q148 206 198 122"/>`:`
<g stroke="#783431" stroke-opacity=".55" fill="none" stroke-width="3"><path d="M149 147V172M97 171Q111 184 140 176M159 176Q190 185 203 171M126 200L140 204M160 204L174 200M127 220L140 224M160 224L173 220M149 241V244"/></g>
<path d="M124 108Q141 158 175 108" fill="none" stroke="#ffd476"/><circle fill="#ffce47" cx="148" cy="135" r="6"/>
<path fill="url(#surf${serial})" d="M96 264Q150 281 204 264L217 296Q191 300 170 327H130Q111 300 83 296Z"/>
<path fill="#fffdf3" d="M95 260Q150 275 205 260L211 276Q150 292 89 276Z"/>
<path stroke="#ff6c53" fill="none" stroke-width="6" d="M89 290Q114 296 131 319M211 290Q186 296 169 319"/>
<path fill="none" stroke="#fff" d="M149 280L142 299M149 280L157 293"/>`}
`:`${lace&&femme?`<path fill="url(#silk${serial})" d="M98 183Q149 198 202 183L188 219Q184 236 209 266Q148 291 91 266Q114 234 110 218Z"/><path fill="none" stroke="#c1abff" d="M113 195Q142 221 112 263M187 195Q158 221 188 263M137 202L163 219L137 239L163 257M163 202L137 219L163 239L137 257"/>`:''}
 <path fill="none" stroke="#894645" opacity=".56" d="M116 130L141 136M159 136L184 130M149 232V232"/>
 ${femme?side(()=>`<path fill="none" stroke="#23162d" stroke-width="7" d="M107 117L109 163"/>
 <path fill="url(#silk${serial})" d="M149 179Q117 144 96 157Q83 196 111 200L149 198Z"/>
 <path fill="none" stroke="${trim}" d="M96 160Q112 148 148 182M97 188Q114 210 148 190"/>
 <path fill="none" stroke="${gold}" stroke-width="2" d="M101 165Q107 174 114 163Q117 177 125 168"/>
 `):`<path fill="#161126" d="M89 118L105 112L137 179L163 179L195 112L211 118L174 194H126Z"/>
 <path fill="none" stroke="${trim}" d="M95 120L129 184H171L205 120"/>
 <path fill="none" stroke="#874748" opacity=".58" d="M149 145V173M121 205L139 209M179 205L161 209M125 222L140 225M175 222L160 225"/>
 `}
 <circle cx="150" cy="186" r="7" fill="${gold}"/>
 <path fill="url(#silk${serial})" d="${lace?'M92 264Q150 286 208 264L217 296Q180 291 165 321H135Q119 291 83 296Z':'M97 263Q150 278 203 263L217 329L158 337L150 319L142 337L83 329Z'}"/>
 <path fill="#181325" d="M95 258Q150 273 205 258L210 276Q150 298 90 276Z"/>
 <path fill="none" stroke="${trim}" d="M96 263Q150 279 204 263"/>
 ${lace?side(()=>`<path fill="none" stroke="#161227" stroke-width="9" d="M107 278L100 356M130 287L126 358"/><path stroke="${trim}" d="M107 281L100 356M130 287L126 358"/><rect x="94" y="346" width="12" height="13" rx="3" fill="${gold}"/><rect x="120" y="349" width="12" height="13" rx="3" fill="${gold}"/>`):'<path fill="none" stroke="'+trim+'" d="M87 323L139 330M161 330L213 323"/>'}
 <path fill="${gold}" d="M139 263H161V283H139Z"/>
 ${lace?`<path fill="#fcf5e2" d="M111 115H189L149 169Z"/><path fill="#f35185" d="M126 119L150 128L174 119V143L150 134L126 143Z"/><circle cx="150" cy="131" r="6" fill="#ffcf60"/><path fill="#ffda59" d="M109 203L114 214L126 215L117 224L120 236L109 230L98 236L101 224L92 215L104 214Z"/>`:''}`}
 <g class="head8"><g transform="translate(57 -18) scale(.625 .62)" stroke-width="6">${headArt(a,skin,hair)}${a[12]?'<path fill="none" stroke="#35192d" d="M92 124l-7 -6M94 120l-4 -8M203 124l7 -6M201 120l4 -8"/><path stroke="#b53a63" fill="none" d="M136 190q12 7 24 -1"/><circle cx="69" cy="162" r="6" fill="#ffdd8e"/><circle cx="227" cy="162" r="6" fill="#ffdd8e"/>':''}${lace?hat15(6):''}</g>
 ${lace?'<path fill="#ffdd70" stroke="#ffe59e" d="M54 33L59 49L72 53L59 58L54 74L49 58L36 53L49 49ZM248 4L253 19L267 23L253 28L248 44L243 28L229 23L243 19Z"/>':''}</g>
 <g class="handMotion"><path d="M240 251Q259 261 265 238L221 182L202 196Z"/><path fill="${swim?'#22b8bd':lace?'#5940cf':'#1e1932'}" d="M200 205L225 182L238 198L214 220Z"/>
 <path d="M201 204L183 182L182 161Q182 153 190 157Q194 146 202 153Q211 147 214 157Q228 155 223 181Z"/><path fill="none" stroke-width="2" d="M190 157L193 169M202 153L205 167M214 157L216 169M221 171Q197 166 199 185"/></g>
 ${a[14]&&holiday15()?'<path fill="#ffda91" d="M100 8L105 21L117 25L105 30L100 42L95 30L82 25L95 20Z"/>':''}
 </g></g></svg>`.replace(/(skin4|blush4|hair4)/g,m=>m+"_"+serial)
}

let artIndex=0
function body154(a){return a.slice(a[12]?18:15,a[12]?21:18)}
function panel154(){
 const labels=['Largeur des hanches',draft[12]?'Volume de la poitrine':'Volume du torse','Volume des fesses']
 return `<section class="morph154"><div class="row between"><strong>Morphologie</strong>${b('default154','Réinitialiser','link')}</div>
 ${body154(draft).map((v,i)=>`<label><span>${labels[i]}<output>${v+5} / 10</output></span><input type="range" min="0" max="10" step="1" value="${v+5}" data-body="${i}"></label>`).join('')}</section>`
}
function mirror154(){
 const close=cat===15&&draft[12]
 return figure(draft,close?(draft[13]>=10?'0 -26 300 368':'-10 -10 320 430'):'0 0 300 620')
}
dlg.addEventListener('input',e=>{
 const slider=e.target
 if(!slider.matches('input[data-body]'))return
 draft[(draft[12]?18:15)+Number(slider.dataset.body)]=Number(slider.value)-5
 slider.parentNode.querySelector('output').textContent=slider.value+' / 10'
 $('.mirror').innerHTML=mirror154()
})
// Apply the same smooth width profile to seams, garments and limbs.
// Sample each original path once, keeping the head and animated hand separate.
const curves154=new Map()
function segments154(d){
 if(curves154.has(d))return curves154.get(d)
 const parts=d.match(/[a-z][^a-z]*/ig)||[],list=[]
 let x=0,y=0,mx=0,my=0
 for(const part of parts){
  const cmd=part[0],v=(part.slice(1).match(/-?\d*\.?\d+/g)||[]).map(Number)
  if(cmd==='M'){[x,y]=v;mx=x;my=y;list.push(['M',x,y]);continue}
  if(!['L','H','V','Q','C','Z'].includes(cmd))return null
  let X=cmd==='H'?v[0]:cmd==='V'?x:cmd==='Z'?mx:v.at(-2),Y=cmd==='V'?v[0]:cmd==='H'?y:cmd==='Z'?my:v.at(-1)
  const count=Math.max(cmd==='C'||cmd==='Q'?10:1,Math.ceil(Math.abs(Y-y)/9))
  for(let i=1;i<=count;i++){
   const t=i/count,u=1-t
   const value=(p,q,j)=>cmd==='Q'?u*u*p+2*u*t*v[j]+t*t*q:cmd==='C'?u**3*p+3*u*u*t*v[j]+3*u*t*t*v[j+2]+t**3*q:u*p+t*q
   list.push(['L',value(x,X,0),value(y,Y,1)])
  }
  if(cmd==='Z')list.push(['Z',mx,my])
  x=X;y=Y
 }
 if(curves154.size>400)curves154.clear()
 curves154.set(d,list)
 return list
}
function figure(a,box='0 0 300 620'){
 const svg=base154(a,box),[hips,chest,seat]=body154(a)
 if(!(hips||chest||seat)||box.includes('240 2'))return svg
 const tall=a[13]>=10,center=tall?150:149
 const bell=(n,w)=>Math.abs(n)>=w?0:(1+Math.cos(Math.PI*n/w))*.5
 function move(x,y,arm=false){
  const dx=x-center
  const shoulder=bell(y-(tall?173:278),tall?62:68)
  const waist=bell(y-(tall?274:363),tall?60:63)
  const lower=bell(y-(tall?324:425),tall?57:65)
  if(arm)return [x+Math.sign(dx)*(chest*2.35*bell(y-171,83)+hips*1.7*waist),y]
  const scale=1+.043*hips*waist+.04*chest*shoulder+.044*seat*lower
  return [center+dx*scale,y+seat*lower*1.35+chest*shoulder*.65]
 }
 const start=svg.indexOf('<g class="hip">'),end=svg.indexOf('<g class="head8">')
 if(start<0||end<0)return svg
 const body=svg.slice(start,end).replace(/ d="([^"]+)"/g,(orig,d)=>{
  const arm=tall&&(d.startsWith("M90 128Q62")||d.startsWith("M67 269L82"))
  const points=segments154(d)
  if(!points)return orig
  return ' d="'+points.map(([op,x,y])=>op==='Z'?op:op+move(x,y,arm).map(n=>Math.round(n*10)/10).join(' ')).join('')+'"'
 }).replace(/<rect x="(\d+)" y="(\d+)"/g,(_,x,y)=>{
  const [u,v]=move(+x,+y);return '<rect x="'+u+'" y="'+v+'"'
 })
 return svg.slice(0,start)+body+svg.slice(end)
}

function base154(a,box='0 0 300 620'){
 const serial=++artIndex
 if(a[13]>=10)return fashion151(a,box,serial)
const [skin,h,hair,beard,glasses,baseShirt]=optionsLook.map((o,i)=>o[1].startsWith('#')?o[a[i]+1]:a[i]),ink='#211b37'
const suit=a[13]||0,shirt=suit?extra15[suit][3]:baseShirt
return `<svg class="playerArt" viewBox="${box}" aria-hidden="true" style="fill:${skin}" stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<defs>
 <radialGradient id="skin4" cx=".62" cy=".36" r=".72"><stop stop-color="${skin}"/><stop offset=".64" stop-color="${skin}"/><stop offset="1" stop-color="#863737"/></radialGradient>
 <radialGradient id="blush4"><stop stop-color="#f34843" stop-opacity=".42"/><stop offset="1" stop-color="#f34843" stop-opacity="0"/></radialGradient>
 <linearGradient id="hair4" x1="0" y1="0" x2=".28" y2="1"><stop stop-color="${hair}"/><stop offset=".51" stop-color="${hair}"/><stop offset="1" stop-color="#221425"/></linearGradient>
 <linearGradient id="kit4" x1=".7" y1=".1" x2=".3" y2="1"><stop stop-color="${shirt}"/><stop offset=".55" stop-color="${shirt}"/><stop offset="1" stop-color="#111947"/></linearGradient></defs>
<ellipse class="shadow6" cx="149" cy="598" rx="137" ry="14" fill="#060815" opacity=".58" stroke="none"/><g class="actor"><g class="hip">
${[0,1].map(side=>`<g transform="${side?'translate(298 0) scale(-1 1)':''}">
${suit===7||suit===9?`<path fill="#342540" d="M79 403L65 542H112L135 403Z"/><path fill="#201a32" d="M64 485L121 490L113 594H95L91 579Q63 601 22 591Q19 573 58 560Z"/><path stroke="#d597ac" d="M66 502L117 507M66 516L115 521"/><path stroke="#ffffff55" d="M79 535L76 565L50 577"/>`:`<path fill="#f3f0e5" d="M66 545L120 548L118 593Q94 608 16 595Q11 577 32 569L57 563Z"/>
<path fill="#24283b" d="M59 553L106 553L95 572L72 569L53 577L35 571Z"/>
<path fill="none" stroke="#525469" d="M19 585Q44 592 118 585M54 565L66 575M63 562L75 573"/>
<path fill="#363b50" d="M150 360H77L46 454L51 470L37 492L48 497L38 540Q70 563 125 555L120 540L139 512L131 506L151 415"/>
<path stroke="none" fill="#171c2f" d="M149 385L149 420L131 507L98 524L124 521L116 546L64 544L60 556L126 556L120 540L139 512L131 507L149 400Z"/>
<path fill="#444a60" d="M62 434L109 440L101 486L51 479Z"/>
<path fill="none" stroke="#737b90" d="M66 441L90 454L104 449"/>
<path fill="#f8f6f1" stroke="none" d="M61 456H78V462H61Z"/>
`}
</g>`).join('')}
</g><g class="upper"><g fill="url(#hair4)">${h===3?'<path d="M66 232Q40 218 55 130Q49 36 148 39Q236 30 242 123L252 226Q175 265 66 232Z"/>':''}</g>
<path fill="url(#kit4)" d="M44 277L19 333Q9 355 65 378L86 352L60 335L84 299M216 279L224 344Q231 377 263 358Q277 346 257 279Z"/>
<path fill="url(#kit4)" d="M70 388L76 313L25 291Q46 229 76 220L130 204H166L224 222Q251 233 271 289L222 309L230 388Z"/>
<path stroke="none" fill="#14102c" opacity=".25" d="M75 310L86 268L92 336L129 354L92 352L95 380H71ZM222 310L207 264L205 380H229Z"/>
<path fill="none" stroke="#fff" stroke-width="8" d="M37 278L72 294M226 290L259 277M104 216Q147 277 193 216"/>
<path d="M119 179V214Q148 248 179 214V179Z"/><path fill="#381831" opacity=".32" stroke="none" d="M120 189V213Q151 229 178 215V191Z"/>
<path fill="#222633" d="M105 234L193 226L211 395L94 393Z"/>
<path fill="url(#kit4)" d="M74 226Q49 189 99 180L148 222L200 180Q247 185 225 230L248 359L226 388L182 393L194 245L149 228L106 247L115 392L65 388L68 346Z"/>
<path fill="none" stroke="#ffffffa8" stroke-width="4" d="M88 208L116 244L126 382M210 206L180 245L172 384"/>
<path fill="none" stroke="#1b192a" stroke-width="6" d="M98 316L77 359M200 316L220 359"/>
<path fill="none" stroke="#fff" d="M124 235V303M171 235V289"/>
<path fill="#fff" stroke="none" d="M73 264H104V274H73Z"/>
${kit15(suit)}<g class="head8">${headArt(a,skin,hair)}${a[12]?'<path fill="none" stroke="#35192d" d="M92 124l-7 -6M94 120l-4 -8M203 124l7 -6M201 120l4 -8"/><path stroke="#b53a63" fill="none" d="M136 190q12 7 24 -1"/><circle cx="69" cy="162" r="6" fill="#ffdd8e"/><circle cx="227" cy="162" r="6" fill="#ffdd8e"/>':''}${hat15(suit)}
 ${a[14]&&holiday15()?'<path fill="#ffe881" stroke="#fff5c3" d="M35 105L40 120L53 125L40 130L35 145L30 130L17 125L30 120ZM264 72L269 87L282 92L269 97L264 112L259 97L246 92L259 87Z"/>':''}
 <g transform="translate(214 200)" stroke="white" fill="none" stroke-width="3"><circle r="16" fill="${a[12]?'#c73e80':'#336ad5'}" stroke-width="2"/>${a[12]?'<circle cy="-4" r="6"/><path d="M0 2V11M-4 7H4"/>':'<circle cx="-3" cy="3" r="6"/><path d="M2 -2L9 -9M2 -9H9V-2"/>'}</g></g><g class="handMotion"><path fill="url(#kit4)" d="M263 326Q276 351 255 360Q241 367 226 352L185 309L212 283Z"/>
<path fill="white" d="M204 334L235 302L222 289L191 319Z"/><path stroke="${shirt}" stroke-width="5" d="M199 325L227 297"/>
<path d="M193 320Q160 315 159 293L159 267Q159 257 170 257Q169 247 181 248Q190 239 199 249Q210 245 215 259L223 279Q226 294 213 303Z"/>
<path fill="none" stroke-width="3" d="M170 257L173 273M181 248L186 268M199 249L201 265"/>
<path d="M182 291Q178 276 195 269L209 264Q220 263 222 279L222 286" /><path class="rush" fill="none" stroke="#fff5bf" stroke-width="5" d="M149 259Q135 276 146 301M134 252Q121 273 129 292M217 233Q237 244 239 265M229 225Q247 237 252 253"/></g></g></g></svg>`.replace(/(skin4|blush4|kit4|hair4)/g,m=>m+'_'+serial)
}
const localDemo=false
let headDraft='',shareDraft=false,session=0
const portraitKey=()=>lookKey()+'.portrait'
function savedHead(){try{return localStorage.getItem(portraitKey())||''}catch{return ''}}
function cleanHead(v){return typeof v==='string'&&/^data:image\/(png|webp);base64,[A-Za-z0-9+/]+=*$/.test(v)?v:''}
function badgePortrait(u){
 if(!u||!me)return ''
 return cleanHead(u===me||u===social?.people?.[social.id]?savedHead():u.thumb)
}
function studio(){cat=12;draft=look();shareDraft=!!social?.people?.[social.id]?.thumb;wardrobe()}
function wardrobe(){
 const [title,...list]=optionsLook[cat]||['EXTRA']
 const names={0:['Porcelaine','Doré','Ambre','Cacao','Ébène','Pêche','Sable'],2:['Noir','Châtain','Blond','Roux','Argent','Noisette','Violet'],5:['Mandarine','Cerise','Émeraude','Prune','Carbone','Ivoire','Cobalt'],8:['Marron','Bleu','Vert','Noir','Miel']}
 show('Personnaliser',`<div class="mirror">${mirror154()}</div>
 <div class="closet">${[12,16,15,0,1,2,3,4,5,6,7,8].filter(i=>enabled18(({16:'shape',15:'extras',0:'skin',1:'hair',2:'hair',3:'hair',4:'glasses',5:'coat',6:'skin',7:'eyes',8:'eyes'})[i])).map(i=>b("category:"+i,i===12?"Modèle":i===16?"Morphologie":i===15?"✦ EXTRA":optionsLook[i][0],i===cat?"picked":"")).join("")}</div>
 ${cat===16?panel154():cat===15?extras15():`<div class="tray"><strong>${cat===12?'Mon avatar':title}</strong>${b('importAvatar','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 16V3M6 9L12 3L18 9M3 15V21H21V15"/></svg>Importer','secondary')}<input type="file" id="avatarFile" accept="image/*" hidden></div>
 ${cat===12?tabs('model15',['♂ Homme','♀ Femme'],draft[12]):`<div class="choices">${list.map((v,i)=>{
 const candidate=[...draft];candidate[cat]=i
 const label=names[cat]?.[i]||v
 return b("pick:"+i,figure(candidate,cat===5?'15 172 270 265':'28 0 240 235')+'<span>'+label+'</span>',draft[cat]===i?"picked":"",'aria-label="'+label+'" aria-pressed="'+(draft[cat]===i)+'"')
 }).join("")}</div>`}`}
 ${me&&social&&!localDemo&&enabled18('portrait')?`<label class="row"><input id="shareHead" type="checkbox" ${shareDraft?'checked':''}>Partager le portrait et le symbole du modèle avec mes amis et mes ligues</label>`:'<small>Ton avatar reste sur cet appareil.</small>'}
 ${b("dress","Enregistrer","primary")}`)
 if($('.worn15'))$('.items15').scrollLeft=$('.worn15').offsetLeft-16
 for(const tray of dlg.querySelectorAll('.choices,.closet')){
 const pick=tray.querySelector('.picked');if(!pick)continue;tray.scrollLeft=pick.offsetLeft-tray.offsetLeft-(tray.clientWidth-pick.clientWidth)/2
 }
 if($('#avatarFile'))$('#avatarFile').onchange=e=>{const file=e.target.files[0];if(file)cropAvatar(file)}
 if($('#shareHead'))$('#shareHead').onchange=e=>shareDraft=e.target.checked
}
async function miniArt(){
 const head16=window.portrait16?.();if(head16)return head16
 const svg=figure([...draft.slice(0,14),0],'29 0 240 240').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" ').replace('0 0 300 380','29 0 240 240')
 const img=await loadPicture('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg))
 const c=canvas(80);c.getContext('2d').drawImage(img,0,0,80,80)
 return c.toDataURL('image/webp',.86)
}
function canvas(size){let c=document.createElement('canvas');c.width=c.height=size;return c}
async function loadPicture(src){const img=new Image();img.src=src;await img.decode();return img}
function apply15(n){
 if(draft[12]!==n){
 draft[12]=n;draft[1]=n?3:0;draft[3]=n?1:0;draft[6]=n?2:0
 }
}
async function saveLook(el){
 el.disabled=true
 try{
 headDraft=await miniArt();const prev=savedHead(),old=localStorage.getItem(lookKey())
 localStorage.setItem(lookKey(),JSON.stringify(draft))
 if(headDraft)localStorage.setItem(portraitKey(),headDraft);else localStorage.removeItem(portraitKey())
 if(!localDemo&&me&&(shareDraft||social?.people?.[social.id]?.thumb)){
 const thumb=shareDraft&&headDraft?headDraft:''
 if(!await sync('portrait',{thumb})){
 if(prev)localStorage.setItem(portraitKey(),prev);else localStorage.removeItem(portraitKey())
 if(old)localStorage.setItem(lookKey(),old);else localStorage.removeItem(lookKey())
 error("Synchronisation impossible. Vérifie ta connexion puis réessaie.");return
 }}
 const first=!book15().style
 book15({style:true});dlg.close();render();msg(first?'Police et Western débloqués !':'Avatar enregistré')
 if(me&&!localDemo)sync()
 }catch{error("Impossible d’enregistrer le portrait. Vérifie le stockage disponible.")}
 finally{el.disabled=false}
}
async function interpret(view){
 await (localModels ||= initModels())
 const result=await faceapi.detectAllFaces(view,new faceapi.TinyFaceDetectorOptions({inputSize:320,scoreThreshold:.39})).withFaceLandmarks()
 if(!result.length)throw Error('Centre ton visage de face, en pleine lumière, et rapproche-toi un peu.')
 if(result.length>1)throw Error('Plusieurs visages détectés. Recadre la photo sur toi.')
 const pts=result[0].landmarks.positions
 const distance=(i,j)=>Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y)
 const w=distance(0,16),height=distance(27,8)
 if(w<95)throw Error('Zoome un peu sur ton visage.')
 const ctx=view.getContext('2d',{willReadFrequently:true}),pixels=ctx.getImageData(0,0,640,640).data
 function median(v){return v.sort((a,b)=>a-b)[Math.floor(v.length/2)]}
 function sample(i,j,dx=0,dy=0,r=.035){
 const x=Math.round((pts[i].x+pts[j].x)/2+w*dx),y=Math.round((pts[i].y+pts[j].y)/2+w*dy)
 const d=Math.round(w*r),colors=[[],[],[]]
 for(let a=Math.max(0,x-d);a<=Math.min(639,x+d);a+=2)for(let b=Math.max(0,y-d);b<=Math.min(639,y+d);b+=2)
 for(let t=0;t<3;t++)colors[t].push(pixels[4*(640*b+a)+t])
 return colors.map(c=>c.length?median(c):150)
 }
 const lum=c=>c[0]*.3+c[1]*.6+c[2]*.1
 const skin=[sample(2,31),sample(14,35),sample(21,22,0,-.077)].sort((a,b)=>lum(a)-lum(b))[1]
 const hair=[sample(19,24,0,-.34),sample(17,17,-.05,-.16),sample(26,26,.05,-.16)].sort((a,b)=>lum(a)-lum(b))[1]
 const jaw=distance(4,12)/w,ratio=height/w
 const chin=lum(sample(8,57)),dark=lum(skin)-lum(hair)
 const nearest=(col,n,num)=>optionsLook[n].slice(1,num+1).map(hex=>Math.hypot(...col.map((v,i)=>v-parseInt(hex.slice(1+i*2,3+i*2),16)))).reduce((acc,v,i,arr)=>v<arr[acc]?i:acc,0)
 const long=[sample(5,5,-.29),sample(11,11,.29)].every(c=>Math.abs(lum(c)-lum(hair))<33&&dark>35)
 const style=long?3:Math.abs(dark)<16&&Math.abs(hair[0]-skin[0])<25?4:lum(sample(21,22,0,-.21))<lum(skin)-38?0:2
 const a=[nearest(skin,0,7),style,nearest(hair,2,6),chin<lum(skin)*.71?0:1,0,draft[5],ratio>.84?2:jaw>.77?1:0,distance(48,54)/w>.397||distance(62,66)/w>.026?0:1,draft[8]]
 a.push(Math.max(-4,Math.min(4,Math.round((distance(39,42)/w-.23)*45))),Math.max(-3,Math.min(3,Math.round((distance(27,33)/w-.32)*38))),Math.max(-4,Math.min(4,Math.round((distance(48,54)/w-.38)*50))))
 return a
}
function cropAvatar(initial){
 const ticket=++session
 show('Cadrer la photo',`<div class="snap"><canvas id="crop" width="640" height="640"></canvas><div></div></div>
 <div class="sources">${b('gallery',icon('plus')+'Importer','secondary')}</div>
 <input type="file" id="pickGallery" accept="image/*" hidden>
 <small id="tip">Choisis une photo de toi seul, de face, avec les cheveux et le menton visibles. Réservé aux adultes.</small>
 <div id="sliders" hidden>${['Zoom','Horizontal','Vertical'].map((v,i)=>'<label>'+v+'<input type="range" min="'+(i?'-100':'100')+'" max="'+(i?'100':'360')+'" value="'+(i?'0':'100')+'"></label>').join('')}</div>
 ${b('scan','Créer mon avatar','primary','disabled')}${b('returnStudio','Retour','link')}
 <small>Le visage est analysé sur cet appareil. La photo ne quitte pas ton navigateur.</small>`)
 const view=$('#crop'),sliders=[...$('#sliders').querySelectorAll('input')],ctx=view.getContext('2d',{willReadFrequently:true}),tip=$('#tip'),action=$('[data-a="scan"]')
 let img
 function draw(){
 if(!img)return
 const [z,x,y]=sliders.map(i=>+i.value),k=640*z/100/Math.min(img.width,img.height),w=img.width*k,h=img.height*k
 ctx.fillStyle='#fff';ctx.fillRect(0,0,640,640);ctx.drawImage(img,(640-w)*(x+100)/200,(640-h)*(y+100)/200,w,h)
 }
 ctx.fillStyle='#243977';ctx.fillRect(0,0,640,640);ctx.fillStyle='#a1b5ff';ctx.beginPath();ctx.arc(320,250,123,0,7);ctx.fill();ctx.beginPath();ctx.arc(320,638,224,0,7);ctx.fill()
 sliders.forEach(i=>i.oninput=draw)
 const picker=$('#pickGallery'),button=$('[data-a="gallery"]')
 button.onclick=()=>picker.click()
 picker.onchange=()=>{const file=picker.files[0];if(file)readPhoto(file)}
 async function readPhoto(file){
 picker.value='';img=null;action.disabled=button.disabled=true
 $('#sliders').hidden=true;ctx.clearRect(0,0,640,640);$('.error').textContent=''
 tip.textContent='Chargement de la photo…'
 const url=URL.createObjectURL(file)
 try{
 if(file.size>25000000){tip.textContent='Photo de plus de 25 Mo. Importe une version plus légère.';return}
 if(file.type.includes('svg'))throw Error()
 const source=await loadPicture(url)
 if(!view.isConnected||session!==ticket)return
 const ratio=Math.min(1,1920/Math.max(source.naturalWidth,source.naturalHeight))
 img=document.createElement('canvas')
 img.width=Math.max(1,Math.round(source.naturalWidth*ratio))
 img.height=Math.max(1,Math.round(source.naturalHeight*ratio))
 img.getContext('2d').drawImage(source,0,0,img.width,img.height)
 source.removeAttribute('src')
 sliders.forEach((s,i)=>s.value=i?0:100);draw();$('#sliders').hidden=false
 tip.textContent='Centre ton visage, du haut des cheveux au menton. Réservé aux adultes.'
 action.disabled=false
 }catch{tip.textContent='Photo illisible. Importe une autre image au format JPEG ou PNG.'}
 finally{URL.revokeObjectURL(url);button.disabled=false}
 }
 readPhoto(initial)
 action.onclick=async()=>{
  action.disabled=true;action.textContent="Dessin en cours…"
  dlg.querySelectorAll('.sources button,#sliders input').forEach(e=>e.disabled=true)
  await new Promise(r=>setTimeout(r,60))
  try{
   const next=await interpret(view)
   if(!view.isConnected||session!==ticket)return
   draft=[...next.slice(0,12),...draft.slice(12)];cat=1;shareDraft=false;wardrobe()
   $('.tray strong').textContent='Coupe · portrait créé'
  }catch(e){
   if(view.isConnected)error(e.message.startsWith('Centre ')||e.message.startsWith('Plusieurs ')||e.message.startsWith('Zoome ')?e.message:'Analyse indisponible. Essaie une autre photo ou crée ton visage à la main.')
   console.warn(e.message)
  }finally{if(view.isConnected){action.disabled=false;action.textContent="Créer mon avatar";dlg.querySelectorAll('.sources button,#sliders input').forEach(e=>e.disabled=false)}}
 }
}
dlg.addEventListener('close',()=>{session++;if($('#crop'))dlg.innerHTML='';headDraft=''})
function home(){
const s=today(),d=counts(),pairs=counts(1),heart='<svg class="heart" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21L3 12C-2 5 7 -1 12 6C17 -1 26 5 21 12Z"/></svg>',score=(n,items=d)=>Object.entries(items).reduce((t,[k,v])=>t+(k.startsWith(s.slice(0,n))?v:0),0)
return `<section class="arena">
<div class="mast"><strong>Paf<span>Stat</span></strong>${b("backup",me?cloud:"Local","cloud11",'aria-label="Sauvegarde et récupération"')}${b("alerts",icon("bell")+(social?.alerts.length?'<i class="badge"></i>':''),"round",'aria-label="Notifications"')}${circle("settings","more","Réglages")}</div>
<div class="scores" aria-live="polite">${["Aujourd’hui","Ce mois","Cette année"].map((t,i)=>'<button type="button" data-a="detail14:'+i+'">'+t+'<strong>'+score([10,7,4][i])+'</strong><span class="duoTotal" title="Secouage de couette privé" aria-label="Secouage de couette privé · '+score([10,7,4][i],pairs)+'">'+heart+score([10,7,4][i],pairs)+'</span></button>' ).join("")}</div>
<div class="homeShortcuts" role="group" aria-label="Raccourcis">
${b("inviteNow",icon("userPlus")+"<span>Ajout d’ami</span>")}
${b("go:2",icon("cup")+"<span>Ligue des Paf</span>")}
${b("events18",icon("star")+"<span>Événements</span>",live18.length?"live18":"")}
</div>
<div class="stage"><svg class="room152" aria-hidden="true" viewBox="0 0 948 800" preserveAspectRatio="none">
<defs>
<image id="scene18" href="/room.webp" width="948" height="1659" y="-252"/>
<linearGradient id="glass18"><stop stop-color="#0b2f52"/><stop offset=".5" stop-color="#0b0e47"/><stop offset="1" stop-color="#3d0c42"/></linearGradient>
<linearGradient id="strip18"><stop stop-color="#0ef"/><stop offset=".5" stop-color="#554aff"/><stop offset="1" stop-color="#ff23d6"/></linearGradient>
<pattern id="grid18" width="34" height="45" patternUnits="userSpaceOnUse"><path d="M8 3v8m17 14v8" stroke="#7993ff" stroke-width="7" stroke-linecap="round"/></pattern>
<clipPath id="sides18"><path d="M0 0H725V330H948V800H640V594L600 545V200H320V800H0Z"/></clipPath>
<clipPath id="desk18"><path d="M0 475H91V462H260V577H314V800H0Z"/></clipPath>
<clipPath id="bed18"><path d="M600 800V706Q597 674 638 660L700 632V480H948V800Z"/></clipPath>
</defs>
<rect width="948" height="800" fill="url(#glass18)"/>
<path fill="#0d0920" d="M0 0H948V104L794 161H156L0 105Z"/>
<path stroke="url(#strip18)" stroke-width="12" fill="none" d="M0 105L156 161H794L948 105"/>
<path stroke="white" stroke-width="2" fill="none" d="M0 105L156 161H794L948 105"/>
<rect x="280" y="406" width="390" height="210" fill="url(#grid18)"/>
<path stroke="#0a0923" stroke-width="16" d="M260 354H626M394 190V600M558 190V600M265 189H615"/>
<use href="#scene18" clip-path="url(#sides18)"/>
<g class="desk152"><use href="#scene18" clip-path="url(#desk18)"/></g>
<g class="duvet152"><use href="#scene18" clip-path="url(#bed18)"/></g>
</svg>${b("outfit",figure(look(),'0 -15 300 615'),"model "+(look()[12]?"girl15":"boy15") ,'aria-label="Personnaliser mon avatar"')}</div>
<div class="deck"><div class="identity"><div><strong>${me?.name||"Mon avatar"}</strong><div>${full(s)}</div></div></div>
${b("add:0",icon("plus")+"<span>Secouage<br>de bambou</span>","strike")}${b("add:1",icon("plus")+"<span>Secouage<br>de couette</span>","second")}</div></section>
<div class="panel"><div class="row between"><h3>7 derniers jours</h3>${b("go:1", "Calendrier" + icon("right"), "link")}</div><div class="week">${Array.from(
    { length: 7 },
    (_, i) => {
      let k = shift(s, i - 6);
      return b(
        "day:" + k,
        "<small>" +
          fmt(k, { weekday: "short" }).slice(0, 3) +
          "</small>" +
          Number(k.slice(-2)) +
          dot(d[k]),
        k === s ? "now" : "",
        'aria-label="' + full(k) + ", " + (d[k] || 0) + '"',
      );
    },
  ).join("")}</div></div>`;
}
let detail14=-1
function range14(){return today().slice(0,[10,7,4][detail14])}
function report14(){
 const key=range14(),d=today(),title=[full(d),mon(d.slice(0,7)),d.slice(0,4)][detail14]
 const entries=data.filter(e=>e.d.startsWith(key)).sort((a,b)=>b.d.localeCompare(a.d)||(b.t||'').localeCompare(a.t||''))
 const paf=entries.filter(e=>e.k===0).length
 const row=e=>line('edit:'+e.id,(e.t||'Heure inconnue')+' · '+(e.k?'Secouage de couette':'Secouage de bambou'),e.rating?'★ '+e.rating+'/5':'')
 const groups=new Map()
 for(const e of entries){
  const k=e.d.slice(0,detail14===2?7:10)
  if(!groups.has(k))groups.set(k,[])
  groups.get(k).push(e)
 }
 const blocks=[...groups].map(([k,list])=>{
  const n=list.filter(e=>e.k===0).length
  return `<details><summary>${detail14===2?mon(k):fmt(k,{weekday:'short',day:'numeric',month:'short'})}<span>${n} paf${n>1?'s':''} <em>♡ ${list.length-n}</em></span></summary>${list.map(e=>detail14===2?'<small>'+fmt(e.d,{day:'numeric',month:'short'})+'</small>'+row(e):row(e)).join('')}</details>`
 }).join('')
 return `<header class="top9">${circle('back','left','Retour à l’accueil')}<h2 class="grow">Profil du Paf</h2></header>
 ${tabs('detail14',['Aujourd’hui','Ce mois','Cette année'],detail14)}
 <section class="summary14"><div class="bio9">${avatar(me)}<div><strong>${me?.name||'Mon Paf'}</strong><div>${title}</div></div></div>
 <div class="totals14"><div><b>${paf}</b>Pafs secoués</div><div><b>${entries.length-paf}</b>♡ Secouage de couette</div></div></section>
 ${hours12()}
 <section class="log14 panel"><h3>${['Détail de la journée','Détail par jour','Détail par mois'][detail14]}</h3>
 ${entries.length?(detail14===0?entries.map(row).join(''):blocks):'<p>Aucune activité sur cette période.</p>'}</section>`
}
function calendar() {
  if(!other&&detail14>=0)return report14()
  let u = social?.people[other],
    d = u ? u.days : counts(kind),
    y = month.slice(0, 4),
    total = sum(d),
    values = Object.values(d),
    mTotal = Object.keys(d).reduce(
      (n, k) => n + (k.startsWith(year ? y : month) ? d[k] : 0),
      0,
    );
  function grid(m, mini) {
    let start = m + "-01",
      l = new Date(Date.UTC(+y, +m.slice(5), 0)).getUTCDate();
    return (
      '<span style="display:contents"></span>' +
      "<i></i>".repeat((parse(start).getUTCDay() + 6) % 7) +
      Array.from({ length: l }, (_, i) => {
        let k = m + "-" + pad(i + 1);
        return mini
          ? dot(d[k])
          : b(
              "day:" + k,
              i + 1 + dot(d[k]),
              k === today() ? "now" : "",
              (k > today() ? "disabled " : "") +
                'aria-label="' +
                full(k) +
                ", " +
                (d[k] || 0) +
                '"',
            );
      }).join("")
    );
  }
  let years = Array.from({ length: 12 }, (_, i) => {
    let m = y + "-" + pad(i + 1);
    return b(
      "month:" + m,
      fmt(m + "-01", { month: "short" }) +
        "<section>" +
        grid(m, true) +
        "</section>",
    );
  }).join("");
  let best = values.length ? Math.max(...values) : 0;
  let first = Object.keys(d).sort()[0] || today(),
    avg = total / (1 + (parse(today()) - parse(first)) / 86400000);
  return `<header class="top9">${u||league ? circle("back", "left", "Retour") : ""}<h2 class="grow">Profil du Paf</h2>${u ? "" : circle("settings", "more", "Réglages")}</header>
${profile9(u)}
${u ? "" : tabs("kind", ["Pafs secoués", "Secouage de couette 🔒"], kind)}
<div class="panel"><div class="row between">${circle("step:-1", "left", "Précédent")}${b("year", (year ? y : mon(month)) + " ▾")}${circle("step:1", "right", "Suivant")}</div>
${year ? '<div class="year">' + years + "</div>" : '<div class="grid">' + ["L", "M", "M", "J", "V", "S", "D"].map((t) => "<small>" + t + "</small>").join("") + grid(month, false) + "</div>"}
<div class="row between small">${["0", "1", "2", "3", "4+"].map((t, i) => "<span>" + dot(i) + " " + t + "</span>").join("")}${b("year", year ? "Vue mois" : "Vue année", "link")}</div></div>
<div class="stats">${[year ? "Année affichée" : "Mois affiché", "Total", "Record par jour", "Moyenne / jour"].map((s, i) => '<div class="panel"><small>' + s + "</small><strong>" + [mTotal, total, best, avg.toFixed(2).replace(".", ",")][i] + "</strong></div>").join("")}</div>
${u ? '<p class="small">Calendrier partagé · Pafs secoués uniquement</p>' : b("today", "Revenir à aujourd’hui", "secondary")}`;
}
function day(d) {
  selected = d;
  let events = data
    .filter((e) => e.d === d && e.k === kind)
    .sort((a, b) => a.t.localeCompare(b.t));
  if (other)
    return show(
      full(d),
      "<p>Pafs secoués · " + (social.people[other].days[d] || 0) + "</p>",
    );
  show(
    full(d),
    "<div>" +
      (events
        .map((e) =>
          line(
            "edit:" + e.id,
            (e.t||"Heure inconnue") + (e.img ? " · Photo" : ""),
            e.rating ? "★ " + e.rating + "/5" : "",
          ),
        )
        .join("") || "<p>Aucun enregistrement</p>") +
      "</div>" +
      b(
        "edit:new",
        icon("plus") + (kind ? "Secouage de couette" : "Secouage de bambou"),
        "primary",
      ),
  );
}
function editor(id) {
  editing = {
    ...(data.find((e) => e.id === id) || {
      id: crypto.randomUUID(),
      d: selected,
      t: time(),
      k: kind,
    }),
  };
  show(
    kind ? "Secouage de couette" : "Secouage de bambou",
    `<label>Date<input type="date" id="date" min="1900-01-01" max="${today()}" value="${editing.d}"></label><label>Heure de Paris<input id="time" type="time" value="${editing.t}"></label><div>Évaluation facultative<div id="stars" class="row"></div></div><div id="preview"></div><label class="secondary row">Photo privée facultative<input hidden style="display:none" type="file" id="photo" accept="image/*"></label><small>La photo et l’évaluation restent sur cet appareil.</small>${b("save", "Enregistrer", "primary")}${id === "new" ? "" : b("delete", "Supprimer", "danger")}`,
  );
  stars();
  preview();
  $("#photo").onchange = async (e) => {
    let file = e.target.files[0];
    if (!file) return;
    let btn = $('[data-a="save"]');
    btn.disabled = true;
    try {
      let pic = await createImageBitmap(file),
        c = document.createElement("canvas"),
        s = Math.min(1, 800 / Math.max(pic.width, pic.height));
      c.width = pic.width * s;
      c.height = pic.height * s;
      c.getContext("2d").drawImage(pic, 0, 0, c.width, c.height);
      pic.close();
      if (btn.isConnected) {
        editing.img = c.toDataURL("image/jpeg", 0.72);
        preview();
      }
    } catch {
      error("Image illisible");
    } finally {
      btn.disabled = false;
    }
  };
}
function stars() {
  $("#stars").innerHTML = [1, 2, 3, 4, 5]
    .map((i) =>
      b(
        "rate:" + i,
        "★",
        "star " + (i <= editing.rating ? "gold" : ""),
        'aria-label="' + i + ' sur 5"',
      ),
    )
    .join("");
}
function preview() {
  $("#preview").innerHTML = editing.img
    ? '<img style="max-width:100%;max-height:200px" src="' +
      editing.img +
      '" alt="Photo privée">' +
      b("unphoto", "Retirer la photo", "link")
    : "";
}
const stateKey='pafstat.journal.v11'
let localCopy=null,storageOK=true,backupDb=null
function readState(){
 try{
  const file=localStorage.getItem(stateKey)
  if(file)return JSON.parse(file)
  const log=localStorage.getItem('paf'),player=localStorage.getItem('player')
  if(log!==null||player)return {log:JSON.parse(log||'[]'),player:JSON.parse(player||'null'),base:null}
 }catch{storageOK=false}
 return null
}
function snapshot(s){
 if(!backupDb)return
 try{backupDb.transaction('copies','readwrite').objectStore('copies').put(s,'latest')}catch{}
}
function commitState(s){
 if(!storageOK)throw Error('stockage')
 const blob=JSON.stringify(s)
 localStorage.setItem(stateKey,blob)
 localCopy=s
 data=s.log;me=s.player
 snapshot(s)
}
async function bootJournal(){
 let s=readState()
 try{
  const open=indexedDB.open('pafstat-local',1)
  open.onupgradeneeded=()=>open.result.createObjectStore('copies')
  backupDb=await new Promise((ok,no)=>{open.onsuccess=()=>ok(open.result);open.onerror=open.onblocked=no})
  if(!s){
   const req=backupDb.transaction('copies').objectStore('copies').get('latest')
   s=await new Promise((ok,no)=>{req.onsuccess=()=>ok(req.result);req.onerror=no})
  }
 }catch{}
 s=s||{log:[],player:null,base:null}
 data=s.log;me=s.player;localCopy=s
 try{
  commitState(s)
  localStorage.removeItem('paf');localStorage.removeItem('player')
 }catch{storageOK=false}
 render()
 if(storageOK&&me)status11("En cours")
 if(!storageOK)error('Stockage indisponible. Garde cet onglet ouvert et vérifie l’espace libre.')
 else refresh()
 receive12()
}
window.addEventListener("hashchange",receive12)
let cloud='Local'
function status11(label){
 cloud=label
 const btn=$('[data-a="backup"]')
 if(btn)btn.textContent=label
}
function backupPanel(){
 show('Compte et récupération',`<small>PafStat V17.1 · ${me?me.name:'Sans profil'} · ${cloud}</small>
 <p>Les pafs sont sauvegardés par jour avec ton profil en ligne. Le sport, les heures, les notes et les photos restent sur cet appareil.</p>
 ${me?b('checkCloud','Synchroniser maintenant','primary')+b('showKey','Afficher mon code de récupération','secondary')+'<small>Conserve ce code dans ton gestionnaire de mots de passe. Il donne accès au profil et aux ligues. Ne le partage jamais.</small>':
 b('profile','Créer un profil et sauvegarder','primary')+
 '<label>Code de récupération joueur<input type="password" id="recovery" autocomplete="off" placeholder="Colle ton code ici"></label>'+
 b('recover','Retrouver mon profil','secondary')+'<small>Le code ami et le pseudo ne donnent pas accès au profil. Si tu as déjà des pafs locaux, tu pourras choisir de les ajouter.</small>'}
 ${line('owner17','Administration',icon('lock'))}${b('settings','Réglages','link')}`)
}
function rebuild(log,days){
 const remaining={...days},result=[]
 for(const e of log){
  if(e.k!==0){result.push(e);continue}
  if(remaining[e.d]>0){remaining[e.d]--;result.push(e)}
 }
 for(const [d,n] of Object.entries(remaining)){
  for(let i=0;i<n;i++)result.push({id:crypto.randomUUID(),k:0,d,t:''})
 }
 return result
}
function agrees(a,b){return !!a&&Object.keys(a).length===Object.keys(b).length&&Object.entries(a).every(([d,n])=>b[d]===n)}
async function recover11(button){
 const token=$('#recovery').value.trim().toLowerCase().replace(/^ps11-/,'').replace(/[\s-]/g,'')
 if(!/^[a-f0-9]{64}$/.test(token))return error('Code incomplet ou invalide.')
 button.disabled=true
 try{
 const res=await fetch('/.netlify/functions/social',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,protocol:2,op:'sync'}),signal:AbortSignal.timeout(15000)})
 const out=await res.json()
 if(!res.ok||out.protocol!==2)return error(out.error||'Mise à jour nécessaire sur le serveur.')
 if(me||!button.isConnected||!dlg.open)return
 const {days,name,face}=out.people[out.id]
 const allowed=Object.entries(counts()).filter(([d])=>!out.cutoff&&!out.resets?.[d])
 const extra=sum(Object.fromEntries(allowed))
 if(!confirm('Retrouver '+name+' et ses '+sum(days)+' pafs ? '+(extra?'Tes '+extra+' pafs locaux seront ajoutés aux totaux et visibles par les amis et ligues de ce profil. Annule si ce sont des doublons.':'Le sport reste local.')))return
 const target={...days}
 for(const [d,n] of allowed)target[d]=(target[d]||0)+n
 commitState({log:rebuild(data,target),player:{token,name,face,ward15:out.id,epoch:out.epoch||0,info18:me?.info18},base:days})
 social=out;apply18(out.rules,out.events18);book15();dlg.close();reset();page=0;render();status11('En cours');sync();if(invite12)showInvite12()
 }catch{error('Restauration impossible. Vérifie la connexion et le stockage.')}
 finally{button.disabled=false}
}

let interaction17=Date.now(),paused17=false
function pause17(){
 if(!me||!social?.tracked||paused17)return
 paused17=true
 fetch('/.netlify/functions/social',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:me.token,op:'pause17'}),keepalive:true}).catch(()=>{})
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause17()})
setInterval(()=>{
 if(!me||!social?.tracked||document.hidden)return
 if(Date.now()-interaction17>=60000)pause17()
 else sync()
},30000)
for(const event of ['pointerdown','keydown','touchstart','scroll'])addEventListener(event,()=>interaction17=Date.now(),{capture:true,passive:true})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)interaction17=Date.now()})
function privacy17(){
 show('Confidentialité',`<p>Pour gérer la bêta, le propriétaire voit ton pseudo, ta date d’inscription, ton statut et le nombre d’amis et de ligues. Son tableau de bord ne montre ni tes messages ni ton journal.</p>
 <strong>Mesure d’audience facultative</strong>
 <p>Si tu acceptes, le propriétaire pourra voir ta dernière activité, tes jours de visite, le nombre de sessions et leur durée estimée pour améliorer PafStat. Les horaires de fréquentation et les nombres de messages, défis, amitiés et actions de ligue sont comptés par groupe, sans contenu. Les totaux sociaux s’affichent à partir de dix participants actifs. Ces mesures expirent après 90 jours et sont effacées si tu retires ton accord.</p>
 <small>Le suivi s’arrête en arrière-plan et après une minute sans interaction. Le refus ne change rien au jeu. Ce choix vaut pour ton profil sur tous tes appareils.</small>
 ${!me?'':social?.tracked?b('usage17:off','Arrêter et effacer mes mesures','danger'):b('usage17:on','J’accepte la mesure d’audience','primary')+b('usage17:off','Refuser et effacer les mesures','secondary')}
 ${b('settings','Retour aux réglages','link')}`)
}
function settings() {
  show(
    "Réglages",
    `<p>Les heures du journal, les notes et le sport restent sur cet appareil. Sauvegarde ton code avant de changer de navigateur.</p>${b('backupPanel','Sauvegarde et récupération','primary')}
${line('owner17','Administration',icon('lock'))}
${line("privacy17" ,"Confidentialité et audience",social?.tracked?"Activée":"")}${me ? line("profile", "Modifier mon profil") + line("alerts", "Notifications") + b("forget", "Supprimer mon profil social", "danger") : b("profile", "Créer mon profil social", "secondary")}
${line('clean18','Effacer une journée')}${b("erase", "Effacer mon journal", "danger")}<small>PafStat · V18 · Bêta privée 18+ · Heure de Paris</small>`,
  );
}
function profile() {
  face = me?.face || 0;
  show(
    me ? "Mon profil" : "Profil social",
    `<div id="faces" class="row"></div><label>Pseudo<input id="name" maxlength="20" placeholder="Ton pseudo" value="${me?.name || ""}"></label>${private18()}
${!me ? `<label>Modèle d’avatar<select id="initial15"><option value="0">♂ Homme</option><option value="1" ${look()[12]?'selected':''}>♀ Femme</option></select></label><p>Ton pseudo et tes totaux quotidiens de pafs secoués seront synchronisés. Tes amis et tous les membres de tes ligues verront ton calendrier complet, même avant ton arrivée.</p><small>Le propriétaire voit ton pseudo, ton inscription, ton statut et les nombres d’amis et de ligues. Le suivi du temps est désactivé par défaut. Conserve ton code de récupération après inscription. Utilise un pseudo anonyme. Réservé aux adultes.</small><label class="row"><input type="checkbox" id="consent">J’ai 18 ans ou plus et j’accepte ce partage.</label>` : ""}
${b("register", "Enregistrer", "primary")}`,
  );
  faces();
}
function faces() {
  $("#faces").innerHTML = [0, 1, 2, 3]
    .map((i) =>
      b(
        "face:" + i,
        avatar({ name: "P", face: i }) + (face === i ? "✓" : ""),
        "",
        'aria-label="Couleur ' + (i + 1) + '"',
      ),
    )
    .join("");
}
let invite12='',period12=0,hour12=-1
function shareBtn12(compact=false){
 return b('shareFriend','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 15V2M7 7L12 2L17 7M7 10H4V22H20V10H17"/></svg>'+(compact?'Inviter':'Partager mon code ami'),compact?'invite12':'primary','aria-label="Partager mon code ami"')
}
async function shareFriend12(){
 if(!me)return profile()
 if(!social){
  if(!(await sync()))return retry()
  return addFriend13()
 }
 const code=social.friendCode||social.id
 if(!/^(?:[A-Z]{2}[0-9]{3}|[A-F0-9]{10})$/.test(code))return error('Code ami indisponible.')
 const url=location.origin+'/#ami='+code
 const text='Ajoute-moi sur PafStat ! Mon code ami est '+code+'.'
 if(navigator.share){
  try{await navigator.share({text,url});return}
  catch(e){if(e.name==='AbortError')return}
 }
 show('Partager mon code ami','<p>Le partage direct est indisponible ici. Tu peux envoyer cette invitation.</p><textarea id="shareText12" readonly rows="4"></textarea>'+b('copyInvite','Copier l’invitation','primary'))
 $('#shareText12').value=text+' '+url
}
function receive12(){
 const match=location.hash.match(/^#ami=([A-Z]{2}[0-9]{3}|[A-F0-9]{10})$/i)
 if(!match)return
 invite12=match[1].toUpperCase()
 history.replaceState(null,'',location.pathname+location.search)
 showInvite12()
}
function showInvite12(){
 if(!invite12)return
 if(social?.id===invite12||social?.friendCode===invite12){invite12='';return show('Mon code ami','<p>Ce lien est le tien. Envoie-le à un ami.</p>')}
 if(social?.friends.includes(invite12)){invite12='';return show('Déjà amis','<p>Cette personne est déjà dans tes amis.</p>')}
 show('Invitation PafStat','<p>Code ami <strong>'+invite12+'</strong></p><small>Après acceptation, vous verrez chacun les totaux quotidiens de pafs de l’autre, y compris les jours passés. Les heures et le sport restent privés.</small>'+(me?b('sendInvite12','Envoyer une demande','primary'):b('profile','Créer mon profil','primary')+b('backupPanel','Récupérer mon profil','secondary'))+b('dismissInvite12','Plus tard','link'))
}
function timing12(log,k,prefix){
 let x=0,y=0,n=0,missing=0
 const bins=Array(24).fill(0)
 for(const e of log){
  if(e.k!==k||!e.d.startsWith(prefix))continue
  if(!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(e.t)){missing++;continue}
  const [h,m]=e.t.split(':').map(Number),angle=(60*h+m)*Math.PI/720
  bins[h]++;x+=Math.cos(angle);y+=Math.sin(angle);n++
 }
 const minutes=(Math.round(Math.atan2(y,x)*720/Math.PI)+1440)%1440
 return {bins,n,missing,avg:!n?'—':Math.hypot(x,y)/n<.1?'Variable':pad(Math.floor(minutes/60))+' h '+pad(minutes%60)}
}
function hours12(){
 const prefix=detail14>=0?range14():['',today().slice(0,7),today().slice(0,4)][period12]
 const pair=[0,1].map(k=>timing12(data,k,prefix))
 const tallest=Math.max(1,...pair.flatMap(s=>s.bins))
 const title=['Secouage de bambou','Secouage de couette']
 const label=h=>pad(h)+' h – '+pad((h+1)%24)+' h'
 const read=h=>label(h)+' · '+pair[0].bins[h]+' paf'+(pair[0].bins[h]>1?'s':'')+' · '+pair[1].bins[h]+' sport'
 return `<section class="clock12"><div class="row between"><h3>Mes horaires</h3><small>${icon('lock')} Privé</small></div>
 ${detail14>=0?'':tabs('period12',['Tout','Ce mois','Cette année'],period12)}
 <div class="avgs12">${pair.map((s,k)=>`<div><b>${title[k]}</b><strong>${s.avg}</strong><small>Heure moyenne · ×${s.n}</small></div>`).join('')}</div>
 <div class="bars12">${pair[0].bins.map((_,h)=>b('hour12:'+h,pair.map(s=>'<i style="height:'+100*s.bins[h]/tallest+'%"></i>').join(''),hour12===h?'focus12':'','aria-label="'+read(h)+'"')).join('')}</div>
 <div class="axis12"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>24 h</span></div>
 <div class="read12" aria-live="polite">${hour12<0?'Touche une barre pour voir le détail.':read(hour12)}</div>
 <small>Heure de Paris · Seulement les horaires connus sur cet appareil.${pair.some(s=>s.missing)?' Entrées sans heure exclues : '+(pair[0].missing+pair[1].missing)+'.':''}${pair.some(s=>s.avg==='Variable')?' Variable signifie que les heures sont trop dispersées pour donner une moyenne fiable.':''}</small></section>`
}
function animateRoom152(actor,type){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const target=actor.closest('.stage').querySelector(type?'.duvet152':'.desk152')
 target.animate((type?['none','translateY(-13px) scaleY(1.09)','translateY(3px) scaleY(.97)','none']:['none','translate(-7px,-4px) rotate(-1deg)','translate(7px,2px) rotate(1deg)','none']).map(transform=>({transform,filter:transform==='none'?'none':'brightness(1.26)'})),{duration:type?470:173,iterations:type?3:8})
}
function glowDesk15(actor,type){
 animateRoom152(actor,type)
 const light=document.createElement('div')
 light.className='glint15'+(type?' rose15':'')
 light.setAttribute('aria-hidden','true')
 const stars=[[79,65,17,100],[88,57,25,0],[97,62,14,235],[81,72,21,330],[92,69,28,155],[97,79,20,390],[76,52,14,480],[7,49,14,165],[18,26,19,355],[67,34,14,10],[4,72,20,410],[71,82,17,215],[30,15,12,100],[91,48,13,310]]
 light.innerHTML=(type?'':'<span></span><b></b>')+stars.map(([x,y,size,delay])=>'<i style="left:'+(type?x:100-x)+'%;top:'+y+'%;width:'+size+'px;animation-delay:'+delay+'ms"></i>').join('')
 actor.before(light)
 setTimeout(()=>light.remove(),1650)
}
function punch12(actor){
 const stage=actor.closest('.stage'),arm=actor.querySelector('.handMotion')
 const burst=document.createElement('span')
 burst.className='burst12'
 burst.setAttribute('aria-hidden','true')
 burst.innerHTML='<b>PAF !</b><em>+1</em>'
 stage.append(burst)
 setTimeout(()=>burst.remove(),1550)
 if(!arm||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const start=performance.now()
 function swing(now){
  if(!arm.isConnected)return
  const t=Math.max(0,(now-start)/1440)
  if(t>=1){arm.removeAttribute('transform');return}
  const angle=(actor.querySelector('.mode151')?22:34)*Math.sin(12*Math.PI*t)*Math.min(1,(1-t)*6)
  arm.setAttribute('transform','rotate('+angle+(actor.querySelector('.mode151')?' 249 240)':' 248 342)'))
  requestAnimationFrame(swing)
 }
 requestAnimationFrame(swing)
}

function addFriend13(){
 show("Ajout d’ami",`<label for="field">Code de ton ami</label><input id="field" placeholder="Ex. AB123" autocapitalize="characters" autocomplete="off" maxlength="30">
 ${b("submit:ask","Envoyer une demande","primary")}
 <div class="own13"><small>Mon code ami</small><strong>${social.friendCode||social.id}</strong></div>
 ${shareBtn12()}
 <small>Après acceptation, vous verrez vos totaux quotidiens de pafs, y compris les jours passés. Les heures et le sport restent privés.</small>`)
}
function friends(){
 const ids=social?.friends||[],requests=social?.requests||[]
 const head='<header class="top9"><h1>Mes amis</h1><span class="count13">'+ids.length+'</span></header>'
 if(!me)return head+'<p>Crée ton profil pour retrouver tes amis ici.</p>'+b('profile','Créer mon profil','primary')
 if(!social)return head+b('retry','Charger mes amis','primary')
 const incoming=requests.map(([id,n])=>`<div class="row"><strong class="grow">${n}</strong>${b("accept:"+id,"Accepter","link")}${b("reject:"+id,"Refuser","link")}</div>`).join('')
 const dates=Array.from({length:7},(_,i)=>shift(today(),i-6))
 const rows=ids.map(id=>{
  const u=social.people[id],week=dates.map(d=>u.days[d]||0)
  return {id,u,week,total:week.reduce((a,v)=>a+v,0),stats:totals10(u.days)}
 })
 const max=Math.max(1,...rows.flatMap(r=>r.week))
 return head+(incoming?'<section class="panel"><h3>Demandes reçues</h3>'+incoming+'</section>':'')+
 (rows.length?'<div class="friends13"><h3>7 derniers jours</h3>'+rows.map(({u,id,week,total,stats})=>b('person:'+id,`
 <div class="row"><span class="portrait13">${avatar(u)}</span><strong class="grow">${u.name}</strong><span class="open13">Voir profil ›</span></div>
 <div class="week13">${week.map((v,i)=>`<div><b>${v}</b><i style="height:${Math.round(v/max*40)+3}px"></i><small>${fmt(dates[i],{weekday:'short'}).replace('.','')}</small></div>`).join('')}</div>
 <div class="numbers13"><span>7 jours<b>${total}</b></span><span>Ce mois<b>${stats.monthly}</b></span><span>Cette année<b>${stats.annual}</b></span></div>`,'friend13')+b('chat15:'+id,'Messages'+(social.inbox15?.[id]?' · '+social.inbox15[id]+' non lu(s)':'')+' <span>Invitations de ligue ›</span>','openChat15')).join('')+'<small>Seuls les pafs secoués sont partagés.</small></div>':'<section class="panel"><h3>Pas encore d’amis</h3><p>Sur l’accueil, touche « Ajout d’ami » pour saisir ou partager un code.</p></section>')
}
function safe17(text){const node=document.createElement('span');node.textContent=text;return node.innerHTML}
function alerts() {
  show(
    "Notifications",
    !me
      ? "<p>Crée un profil pour recevoir les demandes d’amis et les résultats des ligues dans l’application.</p>" +
          b("profile", "Créer mon profil", "primary")
      : !social
        ? b("retry", "Réessayer", "primary")
        : (social.notice?'<div class="line">'+safe17(social.notice)+'</div>':'')+social.alerts
            .map((s) => '<div class="line">' + s + "</div>")
            .join("") +
          (social.alerts.length
            ? b("clear", "Tout effacer", "link")
            : social.notice?"":"<p>Aucune notification</p>") +
          b(
            "friends",
            "Mes amis (" + social.requests.length + " demande(s))",
            "secondary",
          ) +
          b(
            "toggle",
            social.enabled
              ? "Désactiver les notifications"
              : "Activer les notifications",
            "link",
          ),
  );
}
function trophy9(){
 return `<svg class="trophy9" viewBox="0 0 120 124" aria-hidden="true">
 <g fill="none" stroke="#ffb132" stroke-width="8"><path d="M37 24H11Q10 63 48 61M83 24H109Q110 63 72 61"/></g>
 <path fill="#f7952b" d="M53 69H67L70 91L84 96V105H36V96L50 91Z"/>
 <path fill="#ffd658" d="M26 16H94Q93 78 60 78Q27 78 26 16Z"/>
 <path fill="#f89a1b" d="M80 17H94Q92 78 60 78Q83 65 80 17"/>
 <path fill="#fff49d" d="M32 20H44Q42 50 53 67Q34 57 32 20"/>
 <rect x="22" y="12" width="76" height="10" rx="5" fill="#ffef94"/>
 <path fill="#a94a19" d="M60 28L66 39L79 41L69 50L72 63L60 56L48 63L51 50L41 41L54 39Z"/>
 <rect x="31" y="99" width="58" height="15" rx="4" fill="#1d173c"/><rect x="45" y="103" width="30" height="6" rx="2" fill="#ffce46"/>
 <path fill="#fff8d0" d="M14 0L17 7L24 10L17 13L14 20L11 13L4 10L11 7ZM98 66L102 76L112 80L102 84L98 94L94 84L84 80L94 76Z"/></svg>`
}
const rank9=(rows,n)=>rows.filter(r=>r[1]>n).length+1
const place9=r=>r===1?'1ᵉʳ':r+'ᵉ'
const unit9=n=>n+' paf'+(n>1?'s':'')
function awards9(id){
 const results=[]
 for(const g of social?.groups||[]){
  if(!g.members[id])continue
  for(const [month,rows] of Object.entries(g.history)){
   const row=rows.find(([uid])=>uid===id)
   if(row&&row[1]>0)results.push({month,name:g.name,n:row[1],rank:rank9(rows,row[1])})
  }
 }
 return results.sort((a,b)=>b.month.localeCompare(a.month)||a.rank-b.rank)
}
function medal9(rank){return rank<=3?['🥇','🥈','🥉'][rank-1]:place9(rank)}
function profile9(u){
 const id=other||social?.id,results=awards9(id),wins=results.filter(a=>a.rank===1).length,podium=results.filter(a=>a.rank<=3).length
 const name=u?.name||me?.name||'Mon Paf'
 const joke=wins>1?'Poignet de légende':wins?'Champion de la poignée de main':podium?'À deux doigts du titre':'Le poignet qui monte'
 return `<section class="fame9"><div class="bio9">${avatar(u||me)}<div><h1>${name}</h1><span>${joke}</span></div></div>
 <div class="honors9"><div><b>${wins}</b>Titre${wins>1?'s':''}</div><div><b>${podium}</b>Podium${podium>1?'s':''}</div></div></section>
 ${summary10(u?u.days:counts(0))}
 ${u?"":hours12()}
 <details class="history9"><summary>Résultats en ligue <span>${results.length} résultat${results.length>1?'s':''}</span></summary>
 ${results.length?`<small>${u?'Ligues en commun':'Mes ligues'} · Mois terminés avec au moins un paf</small>`+results.map(r=>`<div class="award9"><span>${medal9(r.rank)}</span><div class="grow"><b>${r.name}</b><small>${mon(r.month)} · ${place9(r.rank)}</small></div><b>${unit9(r.n)}</b></div>`).join(''):'<p>La vitrine attend sa première coupe. Les résultats apparaissent à la fin du mois dans les ligues où tu peux les voir.</p>'}
 </details>`
}
function totals10(days,start='',end=today()){
 const months={},year=end.slice(0,4),month=end.slice(0,7)
 let sum=0,annual=0,first=end
 for(const [date,n] of Object.entries(days)){
  if(date<start||date>end||!n)continue
  if(date<first)first=date
  const key=date.slice(0,7)
  months[key]=(months[key]||0)+n
  sum+=n
  if(date.startsWith(year))annual+=n
 }
 const [when,record]=Object.entries(months).sort(([a,x],[b,y])=>y-x||a.localeCompare(b))[0]||['',0]
 return {monthly:months[month]||0,annual,when,record,first,sum,average:(sum/(1+(parse(end)-parse(first))/86400000)).toFixed(2).replace('.',',')}
}
function summary10(days){
 const a=totals10(days)
 return `<div class="summary10">
 <div><small>Ce mois</small><strong>${a.monthly}</strong><span>${mon(today().slice(0,7))}</span></div>
 <div><small>Cette année</small><strong>${a.annual}</strong><span>${today().slice(0,4)}</span></div>
 <div><small>Meilleur mois</small><strong>${a.record}</strong><span>${a.when?mon(a.when):'Aucun record'}</span></div>
 <div><small>Moyenne par jour</small><strong>${a.average}</strong><span>${a.sum?'Depuis le '+fmt(a.first,{dateStyle:'short'}):'Aucun paf'}</span></div>
 </div><p class="note10">Pafs du calendrier personnel · Jours à zéro inclus dans la moyenne.</p>`
}
function board(g,rows,dates={}){
 return rows.map(([id,n])=>{
 const rank=rank9(rows,n),user=social.people[id]
 if(!user)return ''
 const quip=n&&rank===1?(id===social.id?'Tu as secoué ton paf ':'A secoué son paf ')+n+' fois.':''
 const extra=[dates[id]?mon(dates[id]):'',quip].filter(Boolean).join(' · ')
 return b('person:'+id,`<span class="rank9">${n?medal9(rank):'–'}</span>${avatar(user)}<span class="name9">${user.name}${social.id===id?' <em>toi</em>':''}</span><strong>${n}</strong><span class="see9">Voir profil</span>${extra?'<small class="quip10">'+extra+'</small>':''}`,'player9 pos'+(n?rank:0)+(id===social.id?' me9':''))
 }).join('')
}
function headline9(g,rows=g.current){
 const [id,score]=rows[0]||[]
 const leaders=rows.filter(row=>row[1]===score)
 if(!score)return 'Qui va dégainer en premier ?'
 return (leaders.length>1?leaders.length+' ex æquo en tête':social.people[id].name+' en tête')+' · '+unit9(score)
}
function leagues(){
 const groups=social?.groups||[],idx=groups.findIndex(g=>g.code===league),g=groups[idx]
 const banner=(g,i,detail,rows=g.current)=>`<div class="banner9 theme${i%4}"><div><span class="flag9">${detail?[mon(g.month),'Année '+g.month.slice(0,4),'Records mensuels'][mode]:'Ligue privée'} · ${Object.keys(g.members).length} membre${Object.keys(g.members).length>1?'s':''}</span><h2>${g.name}</h2><span class="leader9">${headline9(g,rows)}</span></div>${trophy9()}</div>`
 if(g){
 const seasons=Object.keys(g.history).sort().reverse(),dates={}
 const rows=mode===0?g.current:Object.entries(g.members).map(([id,start])=>{
  const stats=totals10(social.people[id].days,start)
  if(mode===2)dates[id]=stats.when
  return [id,mode===1?stats.annual:stats.record]
 }).sort((a,b)=>b[1]-a[1])
 const table=(title,rows,dates={},help='')=>`<section class="table9"><h3>${title}</h3>${help?'<p class="note10">'+help+'</p>':''}${board(g,rows,dates)||'<p>Aucun participant ce mois-ci.</p>'}</section>`
 return `<header class="top9">${circle('back','left','Retour')}<strong>Mes ligues</strong>${circle('options','more','Options')}</header>
 ${banner(g,idx,true,rows)}
 ${tabs('mode',['Ce mois','Cette année','Meilleur mois'],mode)}
 ${table(['La course au poignet d’or','Classement '+g.month.slice(0,4),'Records sur un mois'][mode],rows,dates,['Pafs de '+mon(g.month).toLowerCase()+'.','Pafs depuis le 1ᵉʳ janvier, à partir de ton entrée dans la ligue.','Le meilleur mois de chaque membre depuis son arrivée, mois en cours inclus.'][mode])}
 <details class="history9"><summary>Depuis l’entrée dans la ligue</summary>${board(g,g.all)}</details>
 <details class="history9"><summary>Classements des mois passés</summary>${seasons.map(m=>table(mon(m),g.history[m])).join('')||'<p>La première coupe se joue à la fin du mois.</p>'}</details>
 ${b('copy:'+g.code,'Copier le code · '+g.code,'secondary')}
 <p class="small rules9">Seuls les pafs depuis l’entrée de chaque joueur comptent. Le sport reste privé. Les égalités partagent la même place.</p>`
 }
 const list=groups.map((g,i)=>b('league:'+g.code,banner(g,i,false),'card9')).join('')
 return `<header class="top9">${circle('back','left','Retour')}<h1>Ligue des Paf</h1></header>
 ${list||'<div class="banner9 theme0"><div><span class="flag9">Saison · '+mon(today().slice(0,7))+'</span><h2>Poignet d’or</h2><span class="leader9">Crée ta ligue ou rejoins tes amis.</span></div>'+trophy9()+'</div>'}
 <div class="stack">${!me?b('profile','Créer mon profil','primary'):!social?b('retry','Actualiser','primary'):b('create',icon('plus')+'Créer une ligue','primary')+b('join','Rejoindre par code','secondary')+b('retry','Actualiser','link')}<small>Ligues privées · 18+ · Tous les membres voient le calendrier des pafs. Le sport reste privé.</small></div>`
}
function render() {
  if (other && !social?.people[other]) other = "";
  main.innerHTML =
    other || page === 1 ? calendar() : page === 2 ? leagues() : page===3 ? friends() : home();
  if (other && social.friends.includes(other))
    main.innerHTML += b("remove:" + other, "Retirer de mes amis", "link");
  nav.innerHTML = ["Accueil", "Profil", "Amis", "Avatar"]
    .map((s, i) =>
      b(
        ["go:0","go:1","friends","outfit"][i],
        "<span>" + icon(["home", "calendar", "friends","user"][i]) + "</span>" + s+(i===2&&Object.values(social?.inbox15||{}).some(Boolean)?'<i class="dot15"></i>':''),
        page === [0,1,3,-1][i] ? "active" : "",
      ),
    )
    .join("");
}
function retry() {
  show(
    "Connexion",
    "<p>Ton journal reste disponible hors ligne.</p>" +
      b("retry", "Réessayer", "primary"),
  );
}
let queue=Promise.resolve()
function sync(op='sync',args={}){
 const run=async()=>{
  if(!localCopy||!storageOK)return false
  const token=me?.token||localStorage.keyPaf
  if(!token||(!me&&op!=='start'))return false
  try{
   const current=counts()
   if(!localCopy.pending&&(!agrees(localCopy.base,current))&&op!=='delete'){
    commitState({...localCopy,pending:{days:current,base:localCopy.base??null,id:crypto.randomUUID()}})
   }
   const batch=op==='delete'?null:localCopy.pending
   if(batch)status11('En cours')
   if(!document.hidden&&Date.now()-interaction17<60000)paused17=false
   const body=JSON.stringify({token,op,...args,epoch:me?.epoch||0,active:!document.hidden&&Date.now()-interaction17<60000,protocol:2,batch,styled15:!!book15().style})
   const r=await fetch('/.netlify/functions/social',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:body.length<59000,signal:AbortSignal.timeout(15000)})
   const out=await r.json()
   if(!r.ok||(!out.deleted&&out.protocol!==2)){
    status11(out.error==='Profil suspendu'?'Suspendu':'À vérifier')
    if(op!=='sync'||dlg.open)error(out.error||'Mets à jour le site avant de synchroniser.')
    return false
   }
   if(out.withdrawn){social=null;return true}
   if(out.deleted){
    commitState({log:data,player:null,base:null})
    localStorage.removeItem(portraitKey());localStorage.removeItem('keyPaf')
    social=null;other='';league='';status11('Local');render();return true
   }
   if((me&&me.token!==token)||(batch&&localCopy.pending?.id!==batch.id))return false
   const {name,face,days}=out.people[out.id]
   const sent=batch?.days||current,latest=counts(),target={...days}
   for(const d of new Set([...Object.keys(sent),...Object.keys(latest)])){
    const n=(days[d]||0)+(latest[d]||0)-(sent[d]||0)
    if(n>0)target[d]=n;else delete target[d]
   }
   const changed=!agrees(latest,target)
   const log=changed?rebuild(data,target):data
   if(!me?.ward15||me.epoch!==out.epoch||batch||changed||name!==me?.name||face!==me?.face||!agrees(localCopy.base,days))
    commitState({log,player:{token,name,face,ward15:out.id,epoch:out.epoch||0,info18:me?.info18},base:days})
   if(out.messages15&&(!peer15||args.peer===peer15))messages15=out.messages15
   delete out.messages15
   if(out.notice&&out.notice!==social?.notice)msg(safe17(out.notice))
   social=out;apply18(out.rules,out.events18);book15()
   if(peer15&&!social.friends.includes(peer15))dlg.close()
   localStorage.removeItem('keyPaf')
   status11(agrees(target,days)?'Sauvé':'En cours')
   if(!agrees(target,days))sync()
   if(page!==0||op!=='sync'||other||changed||Object.values(out.inbox15||{}).some(Boolean))render()
   else if(out.alerts.length&&!$('.badge'))$('[data-a="alerts"]')?.insertAdjacentHTML('beforeend','<i class="badge"></i>')
   return true
  }catch{
   status11('En attente')
   if(op!=='sync'||dlg.open)error('Sauvegarde en attente. Vérifie le réseau et le stockage.')
   return false
  }
 }
 const result=queue.then(run)
 queue=result.catch(()=>false)
 return result
}
function reset() {
  detail14=-1;hour12=-1;
  other = "";
  kind = 0;
  year = false;
  month = today().slice(0, 7);
  window.scrollTo(0, 0);
}
document.addEventListener("click", async (e) => {
  let el = e.target.closest("button[data-a]");
  if (!el) return;
  let [a, x] = el.dataset.a.split(":");
  if (dlg.open && !["scan"].includes(a)) $(".error").textContent = "";
  switch (a) {
    case 'clean18':return show('Effacer une journée',`<label>Date<input type="date" id="day18" max="${today()}" value="${today()}"></label><label>Entrées<select id="kind18"><option value="*">Les deux</option><option value="0">Bambou</option><option value="1">Couette</option></select></label><p>Les bambous seront synchronisés. Les anciennes saisons restent figées.</p>${b('clear18','Vérifier et effacer','danger')}`)
    case 'clear18':{
     const d=$('#day18').value,k=$('#kind18').value,next=data.filter(v=>v.d!==d||(k!=='*'&&k!==String(v.k)))
     if(next.length===data.length)return error('Aucune entrée à cette date.')
     if(confirm('Supprimer '+(data.length-next.length)+' entrée(s) du '+full(d)+' ?'))save(next)
     return
    }
    case 'events18':return eventsPanel18()
    case 'try18':{
     const chosen=live18.find(e=>e.id===x)?.outfit
     if(!chosen||!unlocked15()[chosen])return eventsPanel18()
     draft=look();draft[13]=chosen;cat=15;shareDraft=!!social?.people?.[social.id]?.thumb;return wardrobe()
    }
    case "outfit":return studio();
    case "importAvatar":return $("#avatarFile").click();
    case "returnStudio":return wardrobe();
    
    case "gallery":case "scan":return;
    case "default154":draft.fill(0,draft[12]?18:15,draft[12]?21:18);return wardrobe()
    case "model15":apply15(+x);return wardrobe()
    case "suit15":
      if(!unlocked15()[+x])return error(extra15[+x][2])
      draft[13]=+x;return wardrobe()
    case "event15":draft[14]=+!draft[14];return wardrobe()
    case "challenge15":case "guess15":case "pass15":case "chat15":case "send15":case "sendLeague15":case "accept15":return chatAction15(a,x,el)
    case "category":cat=+x;return wardrobe();
    case "pick":if(cat===5)draft[13]=0;draft[cat]=+x;return wardrobe();
    case "dress":return saveLook(el);
    case "close":
      dlg.close();
      return;
    case "detail14":
      toast.style.display="none"
      reset();league="";page=1;detail14=Number(x)
      if(me)sync()
      break
    case "go":
      toast.style.display = "none";
      reset();
      league = "";
      page = +x;
      if (me && page) sync();
      break;
    case "back":
      if(detail14>=0){reset();page=0}
      else if (other) reset();
      else if(page===1 && league){reset();page=2}
      else {if(page===2&&!league)page=0;league = "";window.scrollTo(0,0)}
      break;
    case "add": {
      let id = crypto.randomUUID();
      save([...data, { id, k: +x, d: today(), t: time() }], id);
      return;
    }
    case "undo":
      if (save(data.filter((v) => v.id !== x))) msg("Ajout annulé");
      return;
    case "kind":
      kind = +x;
      break;
    case "month":
      year = false;
      month = x;
      break;
    case "today":
      month = today().slice(0, 7);
      year = false;
      break;
    case "year":
      year = !year;
      break;
    case "step": {
      let d = parse(month + "-01");
      d.setUTCMonth(d.getUTCMonth() + (year ? 12 : 1) * Number(x));
      if (
        d.getUTCFullYear() >= 1900 &&
        d.getUTCFullYear() <= +today().slice(0, 4)
      )
        month = iso(d).slice(0, 7);
      break;
    }
    case "day":
      return day(x);
    case "edit":
      return editor(x);
    case "rate":
      editing.rating = editing.rating === +x ? 0 : +x;
      return stars();
    case "unphoto":
      delete editing.img;
      return preview();
    case "save": {
      let d = $("#date").value,
        t = $("#time").value;
      if (
        !d ||
        !t ||
        d < "1900-01-01" ||
        d > today() ||
        (d === today() && t > time())
      )
        return error("Vérifie la date et l’heure.");
      month = d.slice(0, 7);
      if (
        save([...data.filter((v) => v.id !== editing.id), { ...editing, d, t }])
      )
        msg("Enregistré");
      return;
    }
    case "delete":
      if (save(data.filter((v) => v.id !== editing.id))) msg("Supprimé");
      return;
    case "backup":
    case "backupPanel":return backupPanel()
    case "showKey":
      if(!me)return
      show("Code privé",'<p>Ce code permet de prendre le contrôle du profil. Enregistre-le dans ton gestionnaire de mots de passe. Ne le partage jamais, même avec le support.</p><input readonly id="key11" aria-label="Code privé">'+b("copyKey","Copier le code","primary"))
      $("#key11").value='PS11-'+me.token
      return
    case "copyKey":
      try{await navigator.clipboard.writeText($("#key11").value);el.textContent="Copié"}catch{$("#key11").select();el.textContent="Sélectionné · Copier"}
      return
    case "checkCloud":
      el.disabled=true
      if(await sync()){backupPanel();$(".error").textContent="";$(".stack small").textContent="PafStat V17.1 · Totaux vérifiés en ligne"}
      el.disabled=false;return
    case "recover":return recover11(el)
    case 'owner17':return location.assign('/admin/')
    case 'privacy17':return privacy17()
    case 'usage17':
      el.disabled=true
      if(await sync('privacy',{optIn:x==='on'})){settings();msg(x==='on'?'Mesure activée':'Mesures effacées')}
      el.disabled=false;return
    case "settings":
      return settings();
    case "profile":
      return profile();
    case "face":
      face = +x;
      return faces();
    case "register": {
      if(!$('#p18email').reportValidity())return
      const info18=Object.fromEntries(field18.map(([k])=>[k,$('#p18'+k).value.trim()]))
      if (!me && !$("#consent").checked)
        return error("Confirme ton âge et le partage.");
      if(!storageOK)return error("Stockage indisponible sur ce navigateur.")
      if (!me && !localStorage.keyPaf)
        localStorage.keyPaf = Array.from(
          crypto.getRandomValues(new Uint8Array(32)),
          (i) => i.toString(16).padStart(2, "0"),
        ).join("");
      el.disabled = true;
      const initial=$('#initial15')?.value
      let ok = await sync(me ? "rename" : "start", {
        name: $("#name").value,
        face,
      });
      el.disabled = false;
      if (ok) {
        try{commitState({...localCopy,player:{...me,info18}})}catch{return error('Détails non enregistrés. Vérifie ton stockage.')}
        dlg.close();
        if(initial!==undefined){draft=look();apply15(+initial);localStorage.setItem(lookKey(),JSON.stringify(draft));render()}
        if(invite12)showInvite12();else if(a==="register"&&$("#consent"))backupPanel();else msg("Profil enregistré");
      }
      return;
    }
    case "shareFriend":return shareFriend12()
    case "copyInvite":
      try{await navigator.clipboard.writeText($('#shareText12').value);el.textContent='Invitation copiée'}catch{$('#shareText12').select()}
      return
    case "dismissInvite12":invite12='';dlg.close();return
    case "sendInvite12":{
      if(!invite12||!me)return
      el.disabled=true
      if(await sync('ask',{code:invite12})){invite12='';dlg.close();msg('Demande envoyée')}
      el.disabled=false;return
    }
    case "hour12":
    case "period12":
      if(a==='period12'){period12=+x;hour12=-1}else hour12=+x
      if(!other&&$('.clock12'))$('.clock12').outerHTML=hours12()
      return
    case "friends":
      dlg.close();reset();league="";page=3;toast.style.display="none"
      if(me)sync()
      break
    case "alerts":
      if (me) {
        await sync();
      }
      return alerts();
    case "retry":
      dlg.close();
      if (!(await sync())) retry();
      return;
    case "league":
      league = x;
      window.scrollTo(0,0);mode = 0;
      break;
    case "mode":
      mode = +x;
      break;
    case "person":
      dlg.close();
      reset();
      page = x === social.id ? 1 : page;
      other = x === social.id ? "" : x;
      break;
    case "copy":
      try {
        await navigator.clipboard.writeText(x);
        el.textContent = "Copié · " + x;
      } catch {
        prompt("Code à copier", x);
      }
      return;
    case "inviteNow":
      if(!me)return profile();
      if(!social){await sync();if(!social)return retry()}
      return addFriend13();
    case "ask":
    case "join":
    case "create":
      return show(
        {
          ask: "Ajouter un ami",
          join: "Rejoindre une ligue",
          create: "Créer une ligue",
        }[a],
        '<input id="field" placeholder="' +
          (a === "create"
            ? "Nom de la ligue"
            : a === "ask"
              ? "Code ami"
              : "Code de la ligue") +
          '" maxlength="30"><p>Les amis et les membres d’une même ligue voient tout ton calendrier de pafs secoués.</p>' +
          b(
            "submit:" + a,
            a === "ask" ? "Envoyer une demande" : "Valider",
            "primary",
          ),
      );
    case "submit": {
      let previous = social.groups.map((g) => g.code),
        val = $("#field").value.trim();
      el.disabled = true;
      let ok = await sync(x, { name: val, code: val });
      el.disabled = false;
      if (ok) {
        dlg.close();
        if (x === "ask") msg("Demande envoyée");
        else {
          league =
            x === "create"
              ? social.groups.find((g) => !previous.includes(g.code))?.code ||
                ""
              : val.toUpperCase();
          mode = 0;
          render();
        }
      }
      return;
    }
    case "options":
      return show(
        "Ma ligue",
        b("leave:" + league, "Quitter la ligue", "danger"),
      );
    case "accept":
    case "reject":
    case "clear":
    case "toggle":
      if (await sync(a, { code: x }))
        return ["accept", "reject"].includes(a) ? render() : alerts();
      return;
    case "remove":
    case "leave":
    case "forget":
    case "erase": {
      let t = {
        remove: "Retirer cet ami et effacer votre conversation pour vous deux ? Une ligue commune maintient son accès aux scores.",
        leave: "Quitter la ligue et retirer tes résultats du palmarès ?",
        forget:
          "Supprimer ton profil, tes amitiés et tes résultats en ligne ? Ton journal reste ici.",
        erase:
          "Effacer définitivement toutes tes entrées et photos ? Les saisons terminées restent figées.",
      }[a];
      if (!confirm(t)) return;
      if (a === "erase") {
        save([]);
        return;
      }
      if (await sync(a === "forget" ? "delete" : a, { code: x })) {
        dlg.close();
        reset();
        league = "";
      }
      break;
    }
  }
  render();
});
dlg.addEventListener("click", (e) => {
  if (e.target === dlg && e.clientY < dlg.getBoundingClientRect().top)
    dlg.close();
});
function refresh() {
  if (document.hidden) return;
  if (daySeen !== today()) {
    daySeen = today();
    render();
  }
  if (me) sync();
  else fetch('/.netlify/functions/social',{method:'POST',headers:{'Content-Type':'application/json'},body:'{"op":"config18"}'}).then(r=>r.ok?r.json():null).then(v=>{if(v&&!me)apply18(v.rules,v.events18)}).catch(()=>{})
}
document.addEventListener("visibilitychange", refresh);
window.addEventListener("online", refresh);
setInterval(refresh, 60000);
bootJournal();
window.addEventListener("pageshow",e=>{if(e.persisted&&localCopy)refresh()})
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("/sw.js").catch(() => {});
let touch;
main.addEventListener(
  "touchstart",
  (e) => {
    touch = e.target.closest(".grid,.year") ? e.touches[0] : null;
  },
  { passive: true },
);
main.addEventListener(
  "touchend",
  (e) => {
    if (!touch) return;
    let finish = e.changedTouches[0],
      dx = finish.clientX - touch.clientX,
      dy = finish.clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6)
      main.querySelector('[data-a="step:' + (dx < 0 ? 1 : -1) + '"]')?.click();
  },
  { passive: true },
);
window.addEventListener("storage",e=>{
 if(e.key!==stateKey)return
 const next=readState()
 if(!next)return
 if(next.player?.token!==me?.token)social=null
 localCopy=next;data=next.log;me=next.player
 dlg.close();render()
 if(me)sync()
})

;function makeRig16(T,a){
 const f=a[12]===1,n=a[13]||0,[hip,chest,seat]=body154(a)
 const skin=optionsLook[0][1+a[0]],hair=optionsLook[2][1+a[2]],iris=optionsLook[8][a[8]+1],cloth=n?extra15[n][3]:optionsLook[5][1+a[5]]
 const dark='#1c2036',white='#fffcf2',gold='#ffd46c',black='#170f1d',pink='#ee4175',sea='#13b9c9'
 const root=new T.Group(),mats=new Map(),sphere=new T.SphereGeometry(1,18,12)
 function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
 function mesh(g,geo,c,x=0,y=0,z=0){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:c===gold?.28:c===hair?.42:.69,metalness:c===gold?.52:0,side:T.DoubleSide}))
  const o=new T.Mesh(geo,mats.get(c));g.add(o);o.position.set(x,y,z);return o
 }
 function ball(g,c,x,y,z,w,h,d,r=0){const o=mesh(g,sphere,c,x,y,z);o.scale.set(w,h,d);o.rotation.z=r;return o}
 function rod(g,c,points,r){
  const pts=points.map(p=>new T.Vector3(...p)),path=pts.length===2?new T.LineCurve3(...pts):new T.CatmullRomCurve3(pts)
  return mesh(g,new T.TubeGeometry(path,pts.length===2?2:14,r,9,false),c)
 }
 function form(g,c,rows){
  const verts=[],indices=[],N=32
  rows.forEach(([y,w,d,z=0,x=0],j)=>{
   for(let i=0;i<N;i++){
    const angle=i*2*Math.PI/N,k=i+j*N,l=(i+1)%N+j*N
    verts.push(x+w*Math.sin(angle),y,z+d*Math.cos(angle))
    if(j)indices.push(k-N,l-N,k,l-N,l,k)
   }
  })
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();return mesh(g,geo,c)
 }
 const shade=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString()
 const sides=[-1,1],blinks=[],brows=[]
 const skull=group(root,0,5.24,.088),head=group(skull)
 head.scale.y=1.05;head.scale.x=[1,1.076,.92][a[6]]*(f?.99:1.04)
 const chin=f?.19:.25,beard=a[3]===0||a[3]===3
 form(head,skin,[[-.70,.03,.05,.18],[-.66,chin,.27,.15],[-.54,.36,.404,.064],[-.34,.48,.49,.034],[-.13,.554,.528,.01],[.05,.57,.512],[.26,.58,.555,-.02],[.46,.538,.525,-.038],[.6,.41,.42,-.045],[.69,.2,.24],[.71,.01,.01]])
 if(beard)form(head,a[3]===0?hair:shade(skin,.53),[[-.74,.07,.07,.18],[-.68,chin+.023,.29,.15],[-.54,.39,.416,.067],[-.42,.453,.467,.053],[-.395,.475,.438,.05]])
 for(const s of sides){
  ball(head,skin,s*.56,-.105,0,.112,.166,.095,s*-.17)
  ball(head,shade(skin,.55),s*.596,-.1,.07,.047,.096,.025)
  if(f)ball(head,gold,s*.59,-.249,.055,.046,.054,.047)
  const eye=group(head,s*(.226+(a[9]||0)*.006),.008,.462)
  eye.rotation.y=s*.36;eye.rotation.z=s*.07;blinks.push(eye)
  ball(eye,white,0,0,0,.163,.112,.071)
  const ix=-s*.015
  ball(eye,black,ix,0,.058,.084,.1,.025)
  ball(eye,iris,ix,0,.064,.074,.094,.026)
  ball(eye,black,ix,.008,.075,.055,.071,.021)
  ball(eye,'#ffffff',ix-.023,.042,.099,.025,.024,.009)
  ball(eye,white,ix+.029,-.027,.092,.008,.009,.005)
  rod(eye,black,[[-.154,0,.012],[-.095,.084,.027],[.012,.104,.038],[.11,.073,.023],[.157,0,.009]],f?.014:.009)
  if(f)rod(eye,black,[[s*.108,.07,.02],[s*.155,.046,.015],[s*.20,.067,0]],.012)
  const brow=group(head,s*.235,.182,.49);brow.rotation.y=s*.4;brows.push(brow)
  rod(brow,shade(hair,.63),[[-s*.144,.005,.009],[s*.027,.033,.01],[s*.15,-.019,-.018]],f?.019:.028)
  if(beard)ball(head,hair,s*.458,-.309,.246,.04,.192,.088,s*-.26)
  if(a[4]){
   const c=a[4]===2?'#202038':'#604639'
   const rim=group(head,s*.24,0,.564);rim.rotation.y=s*.25
   const frame=mesh(rim,new T.TorusGeometry(.164,.019,8,36),c);frame.scale.set(1.19,.88,1)
   if(a[4]===2)ball(rim,c,0,0,0,.193,.145,.019)
   rod(head,c,[[s*.423,.025,.51],[s*.58,.052,.25],[s*.59,.043,.01]],.018)
  }
 }
 if(a[4])rod(head,dark,[[-.055,.01,.61],[0,.032,.62],[.055,.01,.61]],.018)
 const nose=group(head,0,-.149-(a[10]||0)*.009,.522)
 ball(nose,skin,0,.057,0,.061,.134,.056)
 ball(nose,skin,0,-.019,.043,.085,.062,.073)
 for(const s of sides)ball(nose,shade(skin,.77),s*.071,-.042,.018,.048,.036,.044)
 const mouth=group(head,0,-.358,.527);mouth.scale.x=1+(a[11]||0)*.04
 const lips=f?'#b93c55':shade(skin,.5),smile=a[7]===1?.018:.059
 ball(mouth,'#581f32',0,0,0,.165,smile,.025)
 if(a[7]!==1)ball(mouth,white,0,.014,.016,.14,.037,.019)
 rod(mouth,lips,[[-.176,.038,-.014],[0,-smile,.016],[.179,a[7]===2?.077:.038,-.014]],f?.022:.014)
 if(a[3]===2||a[3]===0)for(const s of sides)ball(head,hair,s*.083,-.286,.514,.098,.029,.031,-s*.18)
 if(a[1]!==4){
  const cut=a[1],short=cut===2
  ball(head,hair,0,.264,-.214,.604,.517,.482)
  for(const s of sides)ball(head,hair,s*.515,.25,-.052,.101,.30,.342,-s*.09)
  ball(head,hair,0,.525,-.012,.577,short?.222:.295,.565)
  if(cut===0||cut===5){
   for(let j=0;j<5;j++){
    const lock=ball(head,shade(hair,1.22+j*.1),-.23+j*.096,.576+j*.035,.454-j*.025,.381,.139,.169,.49-j*.07)
    lock.rotation.y=-.29
   }
  }
  if(cut===3){
   ball(head,hair,0,-.335,-.375,.694,1.15,.42)
   for(const s of sides)for(let k=0;k<4;k++){
    const offset=k*.086
    rod(head,k===1?shade(hair,1.27):hair,[[s*.11,.70,.09],[s*.49,.48,.22-offset],[s*(.55+offset*.44),-.06,.24-offset],[s*(.63+offset*.42),-.57,.16-offset],[s*.54,-1.10,.42-offset]],.112)
   }
  }
  if(cut===1)for(let i=0;i<32;i++){
   const t=i*2.4,r=Math.sqrt(i/32)
   ball(head,i%3?hair:shade(hair,1.28),.56*r*Math.cos(t),.77-.33*r*r,.515*r*Math.sin(t),.18,.19,.175)
  }
  if(cut===3)for(let j=0;j<7;j++){
   const s=cut===3&&j>3?-1:1, k=cut===3?j%4:j
   const strand=ball(head,shade(hair,1+.075*k),s*(.29-k*.055),.625-k*.037,.24+k*.046,.353,.145,.141,cut===5?.06:s*-.50)
   strand.rotation.y=s*.38
  }
 }
 if([2,3,5,6,8].includes(n)){
  const col=n===3?'#e83330':n===8?'#854026':n===5?gold:dark
  form(head,col,[[.384,.67,.67],[.52,.68,.67],[.87,n===6?.59:.65,.63],[.929,.51,.5],[.93,0,0]])
  ball(head,col,0,.412,.12,n===2?.68:.829,.054,.78)
  form(head,gold,[[.47,.694,.69],[.55,.69,.683]])
  ball(head,gold,0,.645,.65,.1,.11,.024)
 }
 if(a[14])for(const s of sides){ball(head,gold,s*.79,.39,0,.035,.15,.035);ball(head,gold,s*.79,.39,0,.12,.038,.03)}
 const W=(f?.508:.56)+hip*.024,D=.324+seat*.016,B=(f?.556:.67)+chest*.021,R=.326+chest*.017
 const swim=n===12,lace=n===10,harness=n===11,skirt=n===7||n===9,open=swim||lace||harness,coat=n===10?'#513ca4':n===12?sea:n===11?'#403363':cloth
 const torso=group(root)
 form(torso,skin,[[4.06,.37,.264],[4.29,f?.215:.274,.213],[4.42,f?.172:.212,.184],[4.85,.185,.179]])
 const top=open&&!f?skin:coat
 form(torso,top,[[2.94,W,D],[3.16,W*.93,.296],[3.34,f?.396:.505,.285],[3.52,f?.395:.52,.278],[3.79,B*.92,R,.024],[3.96,B,R+.013,.031],[4.14,B,.301],[4.255,B*.88,.245],[4.315,B*.59,.218],[4.34,.239,.21],[4.35,.17,.176]])
 const base=open?coat:dark
 form(root,base,[[2.62,W*.38,D*.83],[2.74,W*.795,D+.03],[2.91,W+.035,D+.027],[3.075,W,.32]])
 if(skirt)form(root,coat,[[2.37,.779,.52],[2.43,.775,.52],[3.08,W+.02,.351]])
 form(root,swim?white:dark,[[3.002,W+.025,.356],[3.144,W+.009,.345]])
 if(n&&!swim)ball(root,gold,0,3.073,.353,.113,.079,.031)
 if(!n||n===1){
  ball(torso,coat,0,4.25,-.139,.59,.22,.337)
  form(torso,coat,[[2.865,W+.037,.369],[2.98,W+.069,.386],[3.195,W+.01,.348],[3.42,f?.45:.543,.31],[3.69,B*.93,R,.025]])
  form(torso,shade(coat,.6),[[2.85,W+.054,.38],[2.963,W+.057,.39]])
  for(const s of sides){
   rod(torso,shade(coat,.65),[[s*.42,4.34,-.12],[s*.37,4.27,.20],[s*.09,4.07,.35]],.084)
   rod(torso,white,[[s*.217,4.153,.318],[s*.19,3.897,R+.063],[s*.18,3.708,R+.039]],.016)
   rod(torso,n===1?'#52fff6':white,[[s*.356,3.38,.26],[s*.239,3.147,.337]],.018)
  }
  rod(torso,dark,[[0,2.883,.405],[0,3.23,.354],[0,3.47,.319],[0,3.92,R+.062],[0,4.04,.36]],.013)
 }else if(n===3){
  for(const y of [3.32,3.68])form(root,'#f2fe70',[[y,B,.37],[y+.088,B,.37]])
 }else if(n===2||n===8||harness){
  for(const s of sides)rod(torso,harness?dark:gold,[[s*.4,4.27,.194],[s*.32,4.03,R+.038],[0,3.63,.365]],.044)
 }else if(!swim){
  for(const s of sides)ball(torso,pink,s*.09,4.238,.289,.115,.084,.059,s*.3)
  ball(torso,gold,0,4.238,.351,.052,.055,.04)
  for(let i=0;i<4;i++)ball(torso,gold,0,3.31+i*.182,i>=2?R+.064:.298,.035,.035,.028)
 }
 if(n===2||n===8||n===3){
  ball(torso,gold,-.274,3.968,R+.015,.114,.135,.037)
  ball(torso,coat,-.274,3.972,R+.044,.071,.086,.02)
 }
 if(lace||harness){
  for(const s of sides){
   rod(torso,gold,[[s*.31,4.28,.19],[s*.285,4.07,R+.042],[s*.12,3.86,R+.077]],.023)
   if(lace)rod(torso,'#eee0ff',[[s*.14,3.718,.346],[-s*.12,3.545,.31],[s*.103,3.35,.315],[-s*.105,3.18,.342]],.018)
  }
  if(lace){ball(skull,dark,0,.517,.028,.772,.049,.74);form(skull,dark,[[.482,.55,.609],[.943,.577,.624],[.95,.002,.003]]);form(skull,gold,[[.554,.57,.621],[.641,.576,.626]])}
 }
 if(swim&&f){
  form(torso,'#183b79',[[3.485,.417,.311],[3.57,.46,.319],[3.68,B*.936,R+.02,.02]])
  form(torso,'#ff746d',[[3.142,W,.329],[3.223,W*.94,.324]])
  rod(torso,white,[[-.301,4.285,.186],[0,3.98,R+.076],[.301,4.285,.186]],.025)
 }
 if(swim||lace){
  if(f)form(torso,lace?gold:white,[[3.39,.404,.295],[3.47,.402,.297]])
  else rod(torso,gold,[[-.21,4.43,.107],[0,4.04,R+.069],[.21,4.43,.107]],.017)
 }
 const joints=[]
 for(const s of sides){
  const x=s*W*.53
  const leg=group(root,x,0,0);leg.rotation.z=s*.063;leg.position.x+=s*.166
  const pants=open||skirt?skin:n===3?'#41333b':'#30354b'
  if(!open&&!skirt){
   form(leg,pants,[[.28,.197,.193],[.418,.236,.234],[.48,.214,.215],[.83,.236,.219],[1.29,.226,.237],[1.39,.242,.254,.015],[1.46,.234,.235,.034],[1.574,.242,.264,.04],[2.06,.264,.28],[2.59,W*.53,D],[2.84,W*.519,D*.976]])
   form(leg,'#252742',[[.242,.195,.184],[.39,.219,.211]])
   ball(leg,'#3b405a',s*.115,1.977,.202,.149,.213,.062)
   rod(leg,'#636783',[[s*.21,2.074,.243],[s*.117,2.045,.279],[0,2.064,.253]],.012)
  }else form(leg,pants,[[.253,.129,.143],[.72,.174,.18,-.035],[1.066,.199,.191,-.033],[1.46,.169,.162,.042],[1.698,.197,.202,.04],[2.21,.222+seat*.006,.235],[2.76,W*.53,D*.97],[2.945,W*.46,D*.79]])
  if(lace||skirt){
   form(leg,'#291d37',[[.22,.16,.167],[1.05,.21,.211,-.03],[1.47,.181,.18,.04],[2.16,.265,.255]])
   form(leg,gold,[[2.11,.272,.26],[2.166,.27,.26]])
   if(lace)for(const k of sides)rod(leg,dark,[[k*.115,2.139,.23],[k*.127,2.67,D+.004],[k*.1,3.013,D*.97]],.027)
  }
  const foot=group(leg,0,.196,.075);foot.rotation.y=s*.32
  ball(foot,swim?skin:lace?dark:white,0,0,.07,.218,.172,.371)
  ball(foot,swim?sea:dark,0,-.104,.075,.228,.068,.381)
  for(let j=0;j<2;j++)ball(foot,swim?sea:coat,0,.097,.14+j*.077,.147,.031,.034)
  const sleeve=open?skin:coat,arm=group(root,s*(B-.025),4.055,0)
  ball(arm,sleeve,0,0,0,.194,.217,.227)
  const end=[s*.229,-.712,.057]
  rod(arm,sleeve,[[0,0,0],[s*.164,-.34,.002],end],.166)
  ball(arm,sleeve,...end,.169,.172,.165)
  if(!open)rod(arm,white,[[s*.131,-.28,0],[s*.163,-.346,0]],.174)
  const elbow=group(arm,...end);joints.push(elbow)
  const wrist=s===1?[-.34,.475,.412]:[.044,-.559,.175]
  rod(elbow,sleeve,[[0,0,0],wrist],.134)
  const hand=group(elbow,...wrist);hand.rotation.z=s===1?.47:-.14
  ball(hand,open?gold:dark,0,0,0,.152,.091,.149)
  const sign=s===1?1:-1
  ball(hand,skin,0,sign*.166,.024,.164,.186,.126)
  for(let i=0;i<4;i++)ball(hand,skin,(i-1.5)*.069,sign*(s===1?.24:.292)+Math.abs(i-1.5)*.014,.077,.049,s===1?.106:.145,.089)
  ball(hand,skin,-s*.128,sign*.155,.113,.076,.129,.08,-s*.62)
 }
 root.rotation.y=-.095
 return {root,skull,blinks,brows,joints,dispose(){const geos=new Set();root.traverse(o=>{if(o.geometry)geos.add(o.geometry)});geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose())}}
}

function install16(){
 const T=window.THREE
 if(!T)return
 const surface=document.createElement('canvas')
 const gl=surface.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true})
 if(!gl)return
 const renderer=new T.WebGLRenderer({canvas:surface,context:gl,alpha:true,antialias:true})
 renderer.setClearColor(0,0)
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,80)
 scene.add(new T.HemisphereLight(0xfff5ff,0xd4c0ef,1.27))
 function lamp(color,strength,x,y,z){const l=new T.DirectionalLight(color,strength);l.position.set(x,y,z);scene.add(l)}
 lamp(0xffe6d3,1.95,-3,6,6);lamp(0xff6ba5,2.7,-4,2,-4);lamp(0x78cdff,3.8,4,3,-4);lamp(0xb7d8ff,.55,4,0,3)
 let rig,key='',target,dead=false,yaw=0,mode='',started=0,raf=0,nextBlink=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function render(a,view,now,action='',t=0,turn=0){
  const next=JSON.stringify(a)
  if(next!==key){
   if(rig){scene.remove(rig.root);rig.dispose()}
   rig=makeRig16(T,a);key=next;scene.add(rig.root)
  }
  const portrait=view==='face',close=view==='crop',editor=view==='edit'||close
  const w=portrait?192:editor?440:684,h=portrait?192:editor?660:800
  if(surface.width!==w||surface.height!==h)renderer.setSize(w,h,false)
  const {root,skull,blinks,brows,joints}=rig
  const active=t<1&&!reduced.matches&&action,beat=active?Math.sin(t*4*Math.PI)*Math.sin(t*Math.PI):0
  const hop=action==='leap'?beat:0,shake=action==='pump'&&active?Math.sin(12*Math.PI*t)*Math.sin(t*Math.PI)**.45:0
  root.rotation.y=turn-.12;root.rotation.z=hop*.039
  skull.rotation.set(.018+hop*.22,-.011+Math.sin(now*.0018)*.047,.042+hop*.11)
  const blink=Math.max(.055,1-Math.max(0,1-Math.abs(now-nextBlink)/100))
  blinks.forEach(o=>o.scale.y=blink)
  brows.forEach((o,i)=>o.position.y=.185+(i?.02:0)+Math.abs(beat)*.035)
  joints[1].rotation.set(shake*.37,0,shake*.69)
  const top=!editor&&!portrait?6.21:a[13]===6?6.38:6.26,bottom=portrait?4.21:close?2.56:editor?-.12:2.79
  const cy=(top+bottom)/2,r=(top-bottom)/2
  camera.top=r;camera.bottom=-r;camera.left=-r*w/h;camera.right=r*w/h
  camera.position.set(0,cy,14);camera.lookAt(0,cy,0);camera.updateProjectionMatrix()
  renderer.render(scene,camera)
 }
 function update(){
  if(dead)return
  const holder=dlg.open?dlg.querySelector('.mirror'):document.querySelector('.stage .model')
  if(!holder||!holder.querySelector('svg.playerArt')){target=null;return}
  if(target?.holder===holder&&holder.contains(target.canvas))return
  const editor=holder.classList.contains('mirror'),a=editor?[...draft]:look()
  if(!editor)yaw=0
  mode=holder.classList.contains('pump')?'pump':holder.classList.contains('leap')?'leap':''
  started=performance.now();nextBlink=started+2300
  const canvas=surface
  canvas.className='avatar16';canvas.setAttribute('aria-hidden','true')
  target={holder,canvas,a,view:editor?cat===15&&a[12]?'crop':'edit':'home'}
  canvas.onpointerdown=canvas.onpointermove=canvas.ondblclick=null
  if(editor){
   let origin=null
   canvas.onpointerdown=e=>{origin=[e.clientX,yaw];canvas.setPointerCapture(e.pointerId)}
   canvas.onpointermove=e=>{if(origin){yaw=origin[1]+(e.clientX-origin[0])*.016;draw()}}
   canvas.onlostpointercapture=()=>{origin=null}
   canvas.ondblclick=()=>{yaw=0;draw()}
  }
  draw()
  if(!dead)holder.appendChild(canvas)
 }
 function fail(e){
  console.warn('Avatar 2D',e);dead=true
  document.querySelectorAll('.avatar16').forEach(el=>el.remove())
  cancelAnimationFrame(raf);observer.disconnect()
 }
 function draw(){
  if(!target||dead||document.hidden)return
  try{
   const now=performance.now(),{canvas,ctx,a,view}=target
   const elapsed=(now-started)/1450
   if(now>nextBlink+155)nextBlink=now+3600
   render(a,view,reduced.matches?0:now,mode,elapsed,yaw)
   if(!reduced.matches&&((mode&&elapsed<1)||Math.abs(nextBlink-now)<145)){
    cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)
   }
  }catch(e){fail(e)}
 }
 const observer=new MutationObserver(()=>{try{update()}catch(e){fail(e)}})
 observer.observe(main,{childList:true,subtree:true});observer.observe(dlg,{childList:true,subtree:true,attributes:true,attributeFilter:['open']})
 surface.addEventListener('webglcontextlost',fail)
 document.addEventListener('visibilitychange',()=>{update();draw()})
 setInterval(()=>{if(!dead&&target&&!document.hidden&&!reduced.matches&&performance.now()>nextBlink-140)draw()},110)
 window.portrait16=()=>{
  if(dead)return
  render(draft,'face',0)
  const c=document.createElement('canvas');c.width=c.height=80;c.getContext('2d').drawImage(surface,0,0,80,80)
  draw();return c.toDataURL('image/webp',.86)
 }
 update()
}
try{install16()}catch(e){console.warn('Avatar 2D',e)}
