import { gift } from './gift.js';
import { checklist, canAdvance } from './flow.js';
const screen = document.querySelector('#screen');
const back = document.querySelector('#back');
const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e = escape;
let stage = 0, checks = checklist.map(()=>false);
const plane = `<svg class="aircraft" viewBox="0 0 360 180" role="img" aria-label="Схематичный чертёж легкомоторного самолёта"><defs><pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="#b6b0a2" stroke-width=".45"/></pattern></defs><rect x="12" y="7" width="336" height="151" fill="url(#grid)"/><g fill="#f3efe5" stroke="#343831" stroke-width="1.3" stroke-linejoin="round" transform="translate(180 81)"><path d="M-129 -11L-18 -14 -12 -3 -12 7 -125 9Q-134 8 -129 -11Z M129 -11L18 -14 12 -3 12 7 125 9Q134 8 129 -11Z"/><path d="M-9 37L-44 48 -45 57 -8 52 0 63 8 52 45 57 44 48 9 37Z"/><path d="M0 -65Q-13 -65 -15 -40L-13 9 -7 48 0 62 7 48 13 9 15 -40Q13 -65 0 -65Z"/><path d="M-12 -30Q0 -38 12 -30L12 -16H-12Z" fill="#b9baaf"/><path d="M0 -30V-16 M-10 -12V8 M10 -12V8 M0 38V59 M-119 -8V5 M119 -8V5 M-115 5H-24 M115 5H24" fill="none"/><ellipse cy="-66" rx="33" ry="2.3"/><path d="M-11 0L-35 8 M11 0L35 8" fill="none"/></g><g stroke="#898578" stroke-width=".7" fill="none"><path d="M48 143V153 M312 143V153 M48 149H312 M180 7V158" stroke-dasharray="3 3"/><path d="M48 149l6 -3v6z M312 149l-6 -3v6z" fill="#898578"/></g><text x="12" y="174" font-size="8" fill="#777467" font-family="monospace">FIG. 01 / LIGHT AIRCRAFT — TOP VIEW</text></svg>`;
const stamp = `<svg class="stamp" viewBox="0 0 240 180" role="img" aria-label="Шуточная печать Допущена"><g transform="translate(120 90) rotate(-12)" fill="none" stroke="currentColor"><circle r="76" stroke-width="2.5"/><circle r="69" stroke-dasharray="2 3"/><circle r="49"/><path d="M0 -38L4 -21 32 -9 32 -4 4 -10 3 4 12 11 0 7 -12 11 -3 4 -4 -10 -32 -4 -32 -9 -4 -21Z" fill="currentColor"/><rect x="-89" y="17" width="178" height="32" fill="#f3efe5" stroke-width="2"/><g fill="currentColor" stroke="none" font-family="monospace" text-anchor="middle"><text y="-54" font-size="9" letter-spacing="1">БЮРО ПРИКЛЮЧЕНИЙ</text><text y="39" font-size="22" font-weight="bold">ДОПУЩЕНА</text><text y="62" font-size="8">С ДНЁМ РОЖДЕНИЯ</text></g></g></svg>`;
const rows = items => `<dl class="rows">${items.map(([a,b])=>`<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl>`;
const next = label => `<button class="primary" id="next">${label}<span aria-hidden="true">→</span></button>`;
const senderStampLabels = ['План принят', 'Курс задан', 'Взлёт одобрен'];

function renderSignature() {
 const senders = gift.senders ?? [];
 if (senders.length === 0) {
  return gift.signature ? `<p class="signature">${e(gift.signature)}</p>` : '';
 }

 return `<div class="sender-signature">
  <p id="sender-label">От твоего наземного экипажа</p>
  <ul class="sender-stamps" role="list" aria-labelledby="sender-label">
   ${senders.map(({ surname, initial }, index) => `<li class="sender-stamp">
    <strong>${e(surname)} <span class="sender-stamp-initial">${e(initial)}</span></strong>
    <span class="sender-stamp-caption">${senderStampLabels[index] ?? ''}</span>
   </li>`).join('')}
  </ul>
 </div>`;
}

function render(focus=false){
 document.querySelector('#counter').textContent=`0${stage+1} / 04`;
 document.querySelector('#progress').style.width=`${(stage+1)*25}%`;
 back.hidden=stage===0; back.textContent=stage===3?'↺ Сначала':'← Назад';
 if(stage===0) screen.innerHTML=`<div class="eyebrow split"><span>ЛИЧНОЕ ДЕЛО / № ${e(gift.number)}</span><span class="red">КОНФИДЕНЦИАЛЬНО</span></div>${plane}<h1 tabindex="-1" class="hero">Допуск<br><em>к полёту.</em></h1><p class="intro">Специальное разрешение, выданное в честь твоего дня рождения.</p><div class="record"><small>ПОЛУЧАТЕЛЬ</small><strong>${e(gift.recipient)}</strong><hr><small>СТАТУС ДОКУМЕНТА</small><strong class="red">Ожидает рассмотрения</strong></div>${next('Открыть личное дело')}`;
 if(stage===1) screen.innerHTML=`<div class="eyebrow">ФОРМА F-01 / ЛИЧНЫЕ ДАННЫЕ</div><h1 tabindex="-1">Досье кандидата</h1><p>По результатам наблюдений установлено:</p>${rows([['Кандидат',gift.recipient],['Любознательность','Выше нормы'],['Способность мечтать','Подтверждена'],['Тяга к приключениям','Обнаружена'],['Лётный опыт','Не требуется для подарка'],['Повод для выдачи','День рождения']])}<aside><small>ЗАКЛЮЧЕНИЕ КОМИССИИ</small><p>Кандидат рекомендован к получению незабываемых впечатлений.</p></aside>${next('Продолжить оформление')}`;
 if(stage===2) screen.innerHTML=`<div class="eyebrow">ФОРМА F-02 / ПОДГОТОВКА</div><h1 tabindex="-1">Предполётная проверка</h1><p>Для получения подарка необходимо подтвердить следующие пункты:</p><fieldset><legend class="sr-only">Подтверждения</legend>${checklist.map((c,i)=>`<label class="check"><input type="checkbox" data-index="${i}" ${checks[i]?'checked':''}><span>${e(c)}</span></label>`).join('')}</fieldset><small id="check-count"></small><div class="check-progress"><i id="check-bar"></i></div>${next('Получить допуск')}`;
 if(stage===3) {
  const flightDetails = [
   ['Получатель', gift.recipient],
   ['Экипаж', 'Ты и инструктор'],
   ['Самолёт', gift.aircraft],
   ['Продолжительность', gift.duration],
   ['Место вылета', gift.location],
   ['Дата вылета', gift.date],
   ['Срок действия', gift.validUntil],
  ].filter(([, value]) => value);

  screen.innerHTML = `
   <div class="eyebrow split"><span>ФОРМА F-03 / РЕШЕНИЕ</span><span class="red">ОДОБРЕНО</span></div>
   ${stamp}
   <h1 tabindex="-1" class="center">Небо ждёт тебя.</h1>
   <p class="intro center">Твой подарок — настоящий полёт на самолёте с инструктором.</p>
   <div class="ticket">
    <small>ПОДАРОЧНЫЙ СЕРТИФИКАТ / № ${e(gift.number)}</small>
    <h2>Твоё воздушное приключение</h2>
    ${rows(flightDetails)}
    ${gift.booking ? `<div class="flight-note"><h3>Как записаться</h3><p>${e(gift.booking)}</p></div>` : ''}
    ${gift.directions ? `<div class="flight-note"><h3>Как добраться</h3><p>${e(gift.directions)}</p></div>` : ''}
   </div>
   <p class="wish">${e(gift.wish)}</p>
   ${renderSignature()}
   ${gift.certificateUrl ? '<a class="primary" id="certificate">Открыть сертификат <span>↗</span></a>' : ''}
   <small class="disclaimer">Шуточный подарочный допуск. Не является авиационным документом.</small>`;
 }
 const link=screen.querySelector('#certificate'); if(link){try{const url=new URL(gift.certificateUrl,location.href);if(['http:','https:'].includes(url.protocol)) {link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';}else link.remove();}catch{link.remove();}}
 screen.querySelector('#next')?.addEventListener('click',()=>{if(canAdvance(stage,checks)){stage++;render(true);}});
 if(stage===2){const update=()=>{const count=checks.filter(Boolean).length;screen.querySelector('#check-count').textContent=`ВЫПОЛНЕНО: ${count} ИЗ ${checklist.length}`;screen.querySelector('#check-bar').style.width=`${count/checklist.length*100}%`;screen.querySelector('#next').disabled=!canAdvance(stage,checks);};screen.querySelectorAll('input').forEach(input=>input.addEventListener('change',()=>{checks[Number(input.dataset.index)]=input.checked;update();}));update();}
 if(focus){screen.querySelector('h1').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
}
back.addEventListener('click',()=>{if(stage===3){stage=0;checks=checklist.map(()=>false);}else stage--;render(true);});render();
