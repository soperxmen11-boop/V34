/* KIDS PRO UPGRADE (fallback) */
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
export function startRound(){ /* KIDS PRO UPGRADE: fixed 60s */ /* KIDS PRO UPGRADE: fixed 60s */
  /* KIDS PRO UPGRADE: hide duration in gameplay */
  try{ .add('kp-hidden'); }catch{}

  /* KIDS PRO UPGRADE: reset result popup state */
  roundActive=true; resultShown=false;
  if(elPopup){ elPopup.classList.add('kp-hidden'); elPopup.classList.remove('kp-show','passed','failed'); }
  if(elOverlay){ elOverlay.classList.add('kp-hidden'); elOverlay.classList.remove('kp-show'); }

  ROUND_SECONDS = (typeof getDuration==='function' ? 60 : 60);
 if(roundActive) return; ROUND_SECONDS=60; score=0; roundActive=true; setInGame(true); startTs=performance.now(); /* KIDS PRO UPGRADE: cancel RAF removed */ musicStart(); /* KIDS PRO UPGRADE: RAF removed */   startTs = performance.now();
  try{ cancelAnimationFrame(rafId);}catch{}
  setCircleProgress(ROUND_SECONDS);
  rafId = requestAnimationFrame(loop);
}
function endRound(){ try{ clearInterval(window.roundTimer); }catch(e){} try{ if(typeof show==='function') show('homePage'); }catch(e){} }catch{};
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

document.addEventListener('DOMContentLoaded', ()=>{ try{ .remove('kp-hidden'); }catch{} });
