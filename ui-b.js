/* 介面樣式：尼爾的平面選單。網址加 ?ui=a 可看舊的金屬框 */
{const s=document.createElement('style');s.textContent=String.raw`/* 尼爾的平面排版，加上石板的顆粒 */
.nu{--iv:#dad4bd;--dk:rgba(43,41,33,.9);--ln:rgba(218,212,189,.55);--gr:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.95' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1 0 0 0 0 .09 0 0 0 0 .06 0 0 0 .3 -.08'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")}
/* 一般按鈕：深色板、上下細線、左側小方塊；按下由左往右填滿 */
.nu #ui .pl{border:0;border-image:none;height:52px;padding:0 10px 0 22px;color:#eee8d4;text-shadow:none;filter:none;box-shadow:inset 0 1px var(--ln),inset 0 -1px var(--ln),0 8px 16px -6px rgba(8,8,5,.7);background:var(--gr),linear-gradient(var(--iv),var(--iv)) 0 0/0% 100% no-repeat,var(--dk);transition:background-size .28s cubic-bezier(.3,.8,.3,1),color .16s .06s,translate .12s}
.nu #ui .pl::before{content:"";position:absolute;left:9px;top:50%;width:7px;height:7px;margin-top:-3.5px;background:currentColor}
.nu #ui .pl:active:not([aria-disabled]):not(#tabs){background-size:auto,100% 100%,auto;color:#2b2921;translate:0 1px;filter:none}
@media(hover:hover){.nu #ui .pl:hover:not([aria-disabled]):not(#tabs):not(.iv){background-size:auto,100% 100%,auto;color:#2b2921;filter:none}}
.nu #ui .pl.iv{color:#2b2921;text-shadow:none;background:var(--gr),linear-gradient(#3b382d,#3b382d) 0 0/0% 100% no-repeat,linear-gradient(#e6e0ca,#d0c9b0);box-shadow:inset 0 0 0 1px rgba(255,252,238,.5),inset 0 0 0 4px var(--iv),inset 0 0 0 5px rgba(43,41,33,.28),0 8px 16px -6px rgba(8,8,5,.7)}
.nu #ui .pl.iv:active{color:#f4eedb!important;background-size:auto,100% 100%,auto}
.nu #ui .pl[aria-disabled]{color:#aea78f}.nu #ui .pl[aria-disabled]::before{background:none;box-shadow:inset 0 0 0 1px currentColor}
/* 圓鈕改成方鈕 */
.nu .knob{color:#2b2921;filter:none!important;background:var(--gr),linear-gradient(#e6e0ca,#d0c9b0)!important;box-shadow:inset 0 0 0 1px rgba(255,252,238,.5),inset 0 0 0 4px var(--iv),inset 0 0 0 5px rgba(43,41,33,.28),0 8px 16px -6px rgba(8,8,5,.7);transition:background .15s,color .15s,scale .15s}
.nu .knob::before{display:none}.nu .knob svg{filter:none}
.nu .knob:active{scale:.96;color:#f4eedb;background:var(--gr),#3b382d!important;box-shadow:inset 0 0 0 1px var(--ln)}
.nu .snd.top{color:#eee8d4!important;background:var(--gr),var(--dk)!important;box-shadow:inset 0 1px var(--ln),inset 0 -1px var(--ln),0 8px 16px -6px rgba(8,8,5,.7)}
.nu .snd.top[aria-pressed=true]{color:#2b2921!important;background:var(--gr),var(--iv)!important}
/* 分類 */
.nu #ui #tabs{height:50px;padding:0;gap:3px;background:none;box-shadow:none;filter:none}.nu #ui #tabs::before{display:none}
.nu #tabs button{margin:0;color:#e4dec9;background:var(--gr),var(--dk);box-shadow:inset 0 1px var(--ln),inset 0 -1px var(--ln),0 8px 16px -6px rgba(8,8,5,.7)}
.nu #tabs button::before{inset:0;border:0;border-image:none;background:var(--gr),linear-gradient(#e6e0ca,#d0c9b0);opacity:1;scale:0 1;transform-origin:0 50%;transition:scale .36s cubic-bezier(.3,.8,.3,1)}
.nu #tabs [aria-selected=true]::before{scale:1}.nu #tabs [aria-selected=true]{text-shadow:none}
.nu #tabs button::after{content:"";position:absolute;left:50%;bottom:6px;width:5px;height:5px;margin-left:-2.5px;background:#2b2921;opacity:0;transition:opacity .2s .2s}.nu #tabs [aria-selected=true]::after{opacity:1}
/* 小圖 */
.nu .th{filter:none;box-shadow:0 8px 14px -6px rgba(8,8,5,.7)}.nu .th::after{border:0;border-image:none;box-shadow:inset 0 0 0 1px var(--iv),inset 0 0 0 3px rgba(43,41,33,.75)}.nu .th img{clip-path:none}
.nu .th.no{border:0;border-image:none;opacity:1;box-shadow:inset 0 0 0 1px rgba(218,212,189,.28);background:rgba(43,41,33,.42)}
.nu #shut{color:#eee8d4;background:var(--gr),#3b382d!important;box-shadow:inset 0 0 0 1px var(--ln)}
.nu #toHome{color:#eee8d4;background:var(--gr),var(--dk)!important;box-shadow:inset 0 1px var(--ln),inset 0 -1px var(--ln),0 8px 16px -6px rgba(8,8,5,.7)}
.nu #ui #buy{min-height:54px;padding:0 14px 0 28px}
@media (max-width:900px),(max-height:500px){
 .nu #dock{gap:4px}.nu #ui #dock .pl{height:52px;padding:0 4px 0 16px}.nu #ui #allm{height:50px;padding:0 4px 0 14px}
 .nu #ui #dock #go.iv{padding:0 4px}.nu #ui #dock #go.iv::before{display:none}
}
@media (min-width:901px) and (min-height:501px){.nu .knob:hover{color:#f4eedb;background:var(--gr),#3b382d!important}.nu #ui #tabs{gap:4px}}
`;document.head.append(s)}