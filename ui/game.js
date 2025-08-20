/* KIDS PRO UPGRADE (fallback) */

/* KIDS PRO UPGRADE: popup guard state */
window.GAME_PHASE = 'menu'; // 'menu' | 'playing' | 'ended'
function setPhase(p){ window.GAME_PHASE = p; }

/* KIDS PRO UPGRADE: wrap showResultPopup to prevent accidental early show */
(function(){
  const _origShow = window.showResultPopup || function(success,msg){
    const title = document.getElementById('resultTitle');
    const message = document.getElementById('resultMsg');
    title && (title.innerText = success ? "Mission Passed!" : "Game Over");
    message && (message.innerText = msg || "");
    document.getElementById('resultPopup')?.classList.remove('kp-hidden');
    document.getElementById('resultOverlay')?.classList.remove('kp-hidden');
  };
  window.showResultPopup = function(success, msg){
    if (window.GAME_PHASE !== 'ended') { return; } // BLOCK any early calls
    _origShow(success, msg);
  };
})();

/* KIDS PRO UPGRADE: force hide helpers */
function forceHideResult(){
  try{
    document.getElementById('resultPopup')?.classList.add('kp-hidden');
    document.getElementById('resultOverlay')?.classList.add('kp-hidden');
    document.getElementById('resultPopup')?.classList.remove('kp-show','passed','failed');
    document.getElementById('resultOverlay')?.classList.remove('kp-show');
  }catch(e){}
}

import { $, clamp } from './utils.js';
import { musicStart, musicStop, sfxClick } from './audio.js';
import { setInGame } from './stats.js';
import { getDuration } from './settings.js';
/* KIDS PRO UPGRADE: round seconds removed */ /* KIDS PRO UPGRADE */
const barFill = document.querySelector('.timer-bar__fill');
const popup = document.getElementById('endPopup');
const popupTitle = document.getElementById('endPopupTitle');
const popupSubtitle = document.getElementById('endPopupSubtitle');
let score=0, roundActive=false, startTs=0, rafId=null;
/* KIDS PRO UPGRADE: progress bar removed */
/* KIDS PRO UPGRADE: timer loop removed */
export function addScore(d=1){ if(!roundActive) return; score+=d; }
export function startRound(){
  /* KIDS PRO UPGRADE: start phase */
  setPhase('playing'); forceHideResult(); document.querySelector('.kp-duration')?.classList.add('kp-hidden');

  /* KIDS PRO UPGRADE: hide duration in gameplay */
  try{ document.querySelector('.kp-duration')?.classList.add('kp-hidden'); }catch{}

  /* KIDS PRO UPGRADE: reset result popup state */
  roundActive=true; resultShown=false;
  if(elPopup){ elPopup.classList.add('kp-hidden'); elPopup.classList.remove('kp-show','passed','failed'); }
  if(elOverlay){ elOverlay.classList.add('kp-hidden'); elOverlay.classList.remove('kp-show'); }

  ROUND_SECONDS = (typeof getDuration==='function' ? getDuration() : 60);
 if(roundActive) return; ROUND_SECONDS=getDuration(); score=0; roundActive=true; setInGame(true); startTs=performance.now(); /* KIDS PRO UPGRADE: cancel RAF removed */ musicStart(); /* KIDS PRO UPGRADE: RAF removed */   startTs = performance.now();
  try{ cancelAnimationFrame(rafId);}catch{}
  setCircleProgress(ROUND_SECONDS);
  rafId = requestAnimationFrame(loop);
}
function endRound(){
  /* KIDS PRO UPGRADE: end phase */
  setPhase('ended');

  /* KIDS PRO UPGRADE: stop circle timer */
  try{ cancelAnimationFrame(rafId);}catch{};
 if(!roundActive) return; roundActive=false; setInGame(false); /* KIDS PRO UPGRADE: cancel RAF removed */ musicStop(); const passed=score>=10; if(popup){ popupTitle.textContent=passed?'Mission Passed':'Game Over'; popupSubtitle.textContent=`Score: ${score}`; popup.classList.remove('hidden'); } }
function closeEndPopup(){ popup?.classList.add('hidden'); }
document.addEventListener('DOMContentLoaded',()=>{ const btnStart=document.getElementById('btnStart'); const btnEndClose=document.getElementById('endPopupClose'); btnStart?.addEventListener('click',(e)=>{e.preventDefault(); sfxClick(); closeEndPopup(); startRound();}); btnEndClose?.addEventListener('click',(e)=>{e.preventDefault(); closeEndPopup();}); });

/* KIDS PRO UPGRADE: circle timer helpers */
function setCircleProgress(remaining){
  const total = ROUND_SECONDS || 60;
  const pct = Math.max(0, Math.min(1, remaining / total));
  const CIRC = 339.292;
  const offset = CIRC * (1 - pct);
  if (circleFg){ 
    circleFg.style.strokeDashoffset = String(offset);
    circleFg.classList.remove('ok','warn','crit');
    if (pct <= 0.20) circleFg.classList.add('crit');
    else if (pct <= 0.50) circleFg.classList.add('warn');
    else circleFg.classList.add('ok');
  }
  if (timerLabel){ timerLabel.textContent = String(Math.ceil(remaining)); }
}
function loop(now){
  const elapsed = (now - startTs)/1000;
  const rem = Math.max(0, ROUND_SECONDS - elapsed);
  setCircleProgress(rem);
  if (rem <= 0){ try{ cancelAnimationFrame(rafId); }catch{}; endRound(); return; }
  rafId = requestAnimationFrame(loop);
}

/* KIDS PRO UPGRADE: popup actions */
btnRetry?.addEventListener('click',()=>{ elPopup?.classList.add('kp-hidden'); elOverlay?.classList.add('kp-hidden'); startRound(); });
btnMenu?.addEventListener('click',()=>{ elPopup?.classList.add('kp-hidden'); elOverlay?.classList.add('kp-hidden'); });

/* KIDS PRO UPGRADE: duration listeners */
document.addEventListener('DOMContentLoaded', () => {
  const btns = Array.from(document.querySelectorAll('.duration-option'));
  btns.forEach(b => {
    const v = Number(b.getAttribute('data-duration'));
    b.setAttribute('aria-pressed', String(v === currentDuration));
  });
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = Number(btn.getAttribute('data-duration')) || 60;
      currentDuration = val;
      sessionStorage.setItem('kpDuration', String(val));
      btns.forEach(b => b.setAttribute('aria-pressed', String(b===btn)));
    });
  });
});

/* KIDS PRO UPGRADE: duration element ref */
const elDur = document.querySelector('.kp-duration');

document.addEventListener('DOMContentLoaded', ()=>{ try{ document.querySelector('.kp-duration')?.classList.remove('kp-hidden'); }catch{} });

/* KIDS PRO UPGRADE: Result popup handling */
function showResultPopup(success, msg){
  const title = document.getElementById('resultTitle');
  const message = document.getElementById('resultMsg');
  if(success){
    title.innerText = "Mission Passed!";
  }else{
    title.innerText = "Game Over";
  }
  message.innerText = msg;
  document.getElementById('resultPopup').classList.remove('kp-hidden');
  document.getElementById('resultOverlay').classList.remove('kp-hidden');
}
function hideResultPopup(){
  document.getElementById('resultPopup').classList.add('kp-hidden');
  document.getElementById('resultOverlay').classList.add('kp-hidden');
}

/* KIDS PRO UPGRADE: domready phase */
document.addEventListener('DOMContentLoaded', ()=>{
  setPhase('menu');
  forceHideResult();
  try{ document.querySelector('.kp-duration')?.classList.remove('kp-hidden'); }catch(e){}
});

/* KIDS PRO UPGRADE: menu btn phase */
try{
  btnMenu?.addEventListener('click', ()=>{
    setPhase('menu');
    forceHideResult();
    if (typeof show==='function') show('homePage');
    document.querySelector('.kp-duration')?.classList.remove('kp-hidden');
  });
}catch(e){}
