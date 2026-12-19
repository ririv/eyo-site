<script lang="ts">
  import {onMount} from 'svelte';
  let {zh}: {zh:boolean}=$props();
  const t=(en:string,cn:string)=>zh?cn:en;
  let state=$state<'preview'|'running'|'over'>('preview');
  let score=$state(0);
  let frame=0, last=0;
  let jump=$state(0), speed=0;
  let obstacle=$state(196);
  let game:HTMLButtonElement;
  function tick(now:number){
    const dt=Math.min((now-last)/1000,.04);
    last=now;
    speed-=680*dt;
    jump=Math.max(0,jump+speed*dt);
    obstacle-=Math.min(230,110+score*7)*dt;
    if(obstacle<60 && obstacle>32 && jump<14){
      state='over';
      return;
    }
    if(obstacle< -14){obstacle=260;score++}
    frame=requestAnimationFrame(tick);
  }
  function play(){
    if(state==='running'){
      if(!jump) speed=268;
      return;
    }
    score=0;obstacle=210;jump=0;speed=0;
    state='running';last=performance.now();
    frame=requestAnimationFrame(tick);
  }
  onMount(()=>{
    const trigger=document.getElementById('try');
    function start(event:MouseEvent){
      event.preventDefault();
      game.scrollIntoView({block:'center'});
      game.focus({preventScroll:true});
      if(state!=='running') play();
    }
    trigger?.addEventListener('click',start);
    return ()=>{trigger?.removeEventListener('click',start);cancelAnimationFrame(frame)};
  });
</script>
<div id="demo" class="device">
  <div class="screen">
    <div class="status flex justify-between items-center">
      <span>9:41</span><div class="lens"></div>
      <svg width="51" height="15" viewBox="0 0 51 15" fill="currentColor" aria-hidden="true">
        <path d="M1 12V9h2v3zm4 0V7h2v5zm4 0V5h2v7zm4 0V3h2v9zM18 5Q25 0 32 5l-1.6 1.8q-5.3-4-10.8 0zM21 8q4-3 8 0l-1.5 1.5q-2.5-2-5 0zM23.3 10.7q1.7-1.4 3.4 0L25 13z"/>
        <rect x="34" y="4" width="15" height="8" rx="2" fill="none" stroke="currentColor"/><rect x="35.5" y="5.5" width="12" height="5" rx="1"/><path d="M50 6.5h1v3h-1z"/>
      </svg>
    </div>
    <div class="appbar flex items-center">
      <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 6h14M2 12h10"/></svg>
      <strong>{t('Sunset Run','落日跑酷')}</strong>
    </div>
    <div class="chat">
      <div class="bubble">{t('Make me a game where a cat jumps over cacti at sunset.','做个小游戏，让小猫在落日下跳过仙人掌。')}</div>
      <div class="reply">{t('Here’s Sunset Run. Tap to jump!','做好了，点一下让小猫跳起来！')}</div>
      <button bind:this={game} class="game" onclick={play} aria-label={state==='running'?t('Jump','跳跃'):t('Play Sunset Run','玩落日跑酷')}>
        <svg viewBox="0 0 260 195" aria-hidden="true" shape-rendering="crispEdges">
          <defs>
            <linearGradient id="sky" x2="0" y2="1">
              <stop stop-color="#80529d"/><stop offset=".45" stop-color="#f48378"/><stop offset=".75" stop-color="#ffc169"/>
            </linearGradient>
          </defs>
          <path fill="url(#sky)" d="M0 0h260v195H0z"/>
          <circle fill="#ffefac" cx="169" cy="106" r="37"/>
          <path fill="#ffc089" d="M119 97h88v2h-88zm0 10h88v3h-88zm0 10h88v5h-88z"/>
          <path fill="#ffc59f" d="M0 70h10v-4h16v-4h15v5h17v4h16v3H0M199 58h14v-5h9v-3h14v4h10v2h14v5h-61"/>
          <path fill="#cb6177" d="M0 91h28v8h10v8h9v5h23v-5h7v-7h25v8h5v9h22v9h62v-7h14v-9h19v-8h8V87h28v96H0"/>
          <path fill="#6a3967" d="M0 121h24v10h15v-6h9v-6h12v10h11v6h31v-6h11v-6h10v-6h23v10h9v10h32v-8h21v-9h37v-7h15v65H0"/>
          <path fill="#301f42" d="M0 150h260v45H0z"/>
          <path fill="#ff9c6a" d="M0 150h260v4H0z"/>
          <path fill="#8d4862" d="M0 154h260v4H0zm20 12h10v3H20zm80-4h8v3h-8zm-44 15h11v3H56zm100-5h16v3h-16zm79-5h7v3h-7z"/>
          {#each [15,40,67,190,224,242] as x,i}<path transform="translate({x} {12+i*13%38})" d="M0-2v4M-2 0h4" stroke="#fff9d8"/>{/each}
          <path transform="translate({obstacle} 150)" fill="#20172b" d="M-2 0v-8h-5v-9h3v6h2v-12h5v9h3v-6h3v10H3V0Z"/>
          <g transform="translate(48 {150-jump})" fill="#14111b">
            <path d="M-10 0v-9h-5v-3h-4v-9h4v6h3v2h9v-12l5 4h6l5-4v15h-5V0H4v-5h-9v5z"/>
            <path fill="#fff3a7" d="M2-17h2v3H2zm7 0h2v3H9z"/>
          </g>
        </svg>
        <span class="game-title">{state==='preview'?'SUNSET RUN':state==='over'?t('Score: ','得分：')+score:score}</span>
        {#if state!=='running'}<span class="play">{state==='over'?t('↻  Again','↻  重玩'):t('▶  Play','▶  开始')}</span>{/if}
      </button>
      <div class="caption">{t('Interactive demo','互动演示')}</div>
    </div>
    <div class="composer" aria-hidden="true">
      {t('Message Eyo…','输入消息…')}
      <div class="toolbar flex items-center">
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg>
        <svg viewBox="0 0 24 24"><path d="M2 17a10 10 0 0 1 17-7M12 17v-5"/><path opacity=".45" d="M21 13l.6 1M22 17h0"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM10 9a2 2 0 1 1 3 2l-1 1M12 16h0"/></svg>
        <span class="send">
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
            <path d="M12 3.74Q12.52 3.74 12.89 4.11l7 7a1.25 1.25 0 1 1-1.77 1.77l-4.87-4.86V19a1.25 1.25 0 0 1-2.5 0V8.02L5.88 12.88a1.25 1.25 0 1 1-1.77-1.77l7-7Q11.48 3.74 12 3.74Z"/>
          </svg>
        </span>
      </div>
    </div>
  </div>
</div>

<style>
  .device{width:312px;border-radius:49px;position:relative;padding:8px;background:#101014;box-shadow:0 0 0 1px #211e1a,0 0 0 3px #8a8684,0 0 0 5px #292827,0 22px 40px -3px #45200f4d,0 60px 75px -30px #41190145;color:#1c1b20;flex:none}
  .device:before,.device:after{content:'';position:absolute;left:-7px;width:3px;top:137px;height:47px;background:#534f4c;box-shadow:0 60px #534f4c;border-radius:4px}
  .device:after{left:auto;right:-7px;top:164px;height:72px;box-shadow:none}
  .screen{border-radius:41px;overflow:hidden;background:white;padding:11px 15px 19px;font-size:14px;letter-spacing:-.02em}
  .status{padding:0 9px 0 14px;font-size:13px;font-weight:800;line-height:24px}
  .lens{height:24px;background:#090909;border-radius:18px;width:84px;position:absolute;left:50%;transform:translateX(-50%)}
  .appbar{gap:6px;padding:14px 0 22px;font-size:14px;color:#444d60}
  .appbar svg,.appbar strong{height:32px;background:#f7f8fa;border-radius:20px}
  .appbar svg{width:32px;padding:7px}
  .appbar strong{font-weight:660;line-height:32px;padding:0 12px}
  .bubble{margin:0 0 28px auto;width:85%;padding:10px 13px;background:#f3f5f7;border-radius:15px 15px 4px 15px;font-weight:550;line-height:1.55}
  .reply{font-size:14px;font-weight:580;margin-bottom:12px}
  .game{display:block;width:100%;isolation:isolate;position:relative;cursor:pointer;border-radius:15px;overflow:hidden;touch-action:manipulation;user-select:none;color:white}
  .game-title,.play{position:absolute;left:50%;translate:-50% 0;white-space:nowrap;top:12%;font:900 20px/1 monospace;letter-spacing:.04em;text-shadow:0 3px #813f62}
  .play{top:33%;border-radius:50px;background:#241628;font:700 12px/1 Manrope Variable,sans-serif;letter-spacing:.02em;padding:9px 17px;text-shadow:none}
  @media (hover:hover){.game:hover .play{background:#462347}}
  @media (prefers-reduced-motion:no-preference){
    .play{transition:background .2s,scale .2s}
    .game:active .play{scale:.94}
    .bubble,.reply{animation:message .44s ease-out backwards}
    .bubble{animation-delay:.38s}
    .reply{animation-delay:.55s}
  }
  @keyframes message{from{opacity:0;transform:translateY(7px)}}
  .caption{padding:10px 0 0;color:#657083;font-size:12px;text-align:center}
  .composer{margin-top:42px;border-radius:20px;background:#fff;border:1px solid #e3e5e9;padding:10px;color:#8a94a6;font-size:14px;box-shadow:0 3px 12px #1118270a}
  .toolbar{margin-top:8px;gap:14px;color:#4b5563;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  .toolbar svg{width:17px}
  .send{display:grid;place-items:center;margin-left:auto;background:#8e51ff80;border-radius:50%;width:32px;height:32px;color:#fff}
  .screen:after{content:'';margin:15px auto -10px;display:block;width:100px;height:4px;border-radius:9px;background:#1a1918}
  @media(max-width:390px){.device{width:285px}.composer{margin-top:30px}}
</style>
