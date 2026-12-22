// Critical geometry is available before hydration or the animation module loads.
export const introCriticalCss = `
  .pg-intro-overlay{display:none}
  .pg-intro-pending .pg-intro-overlay{--intro-logo-w:clamp(160px,22vw,320px);--intro-ball-w:clamp(32px,4vw,68px);--intro-track-y:62%;display:block;position:fixed;inset:0;z-index:50;overflow:hidden;background:#171917}
  .pg-intro-pending.pg-intro-running .pg-intro-overlay{background:transparent}
  .pg-intro-dark,.pg-intro-wash{position:absolute;inset:0}
  .pg-intro-dark{background:#171917}
  .pg-intro-wash{background:#f5f2e9;clip-path:circle(0px at 73% 62%)}
  .pg-intro-logo{position:absolute;left:calc(50% - var(--intro-logo-w)/2);top:36%;width:var(--intro-logo-w);pointer-events:none}
  .pg-intro-logo img{display:block;width:100%;height:auto}
  .pg-intro-ball{position:absolute;left:calc(12% - var(--intro-ball-w)/2);top:calc(var(--intro-track-y) - var(--intro-ball-w)/2);width:var(--intro-ball-w);aspect-ratio:1;pointer-events:none}
  .pg-intro-ball svg{display:block;width:100%;height:100%}
  .pg-intro-skip{position:absolute;bottom:max(1rem,env(safe-area-inset-bottom));right:max(1rem,env(safe-area-inset-right));min-height:44px}
  @media(max-width:700px){
    .pg-intro-pending .pg-intro-overlay{--intro-logo-w:clamp(150px,45vw,240px);--intro-track-y:56%}
    .pg-intro-wash{clip-path:circle(0px at 80% 56%)}
  }
`;

// Run before the first paint. The watchdog leaves the page usable if hydration fails.
export const introBoot = `(function(){try{
  if(location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var root=document.documentElement;
  root.classList.add('pg-intro-pending');
  if(sessionStorage.getItem('pogazone-first-move'))root.classList.add('pg-intro-short');
  window.setTimeout(function(){root.classList.remove('pg-intro-pending','pg-intro-running','pg-intro-short','pg-intro-logo-landed')},4500);
}catch(e){document.documentElement.classList.remove('pg-intro-pending','pg-intro-running','pg-intro-short')}})();`;
