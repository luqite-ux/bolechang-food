/* Original Motion: 品牌标记连续展示 v1.0.1. Zero dependencies. */
(() => {
  const definition = {"id":"original-ticker-motion","kind":"ticker","defaults":{"eyebrow":"Your authorized brand marks","title":"In good company.","description":"Thoughtful engineering. A clear point of view. Explore the details that make a difference.","cta":"Explore the collection","href":"#contact","color":"#cdea9b","duration":20,"image":"","video":"","items":[{"title":"自有品牌标记 1","description":"","href":"#contact","image":"","value":0,"suffix":""},{"title":"自有品牌标记 2","description":"","href":"#contact","image":"","value":0,"suffix":""},{"title":"自有品牌标记 3","description":"","href":"#contact","image":"","value":0,"suffix":""},{"title":"自有品牌标记 4","description":"","href":"#contact","image":"","value":0,"suffix":""},{"title":"自有品牌标记 5","description":"","href":"#contact","image":"","value":0,"suffix":""},{"title":"自有品牌标记 6","description":"","href":"#contact","image":"","value":0,"suffix":""},{"title":"自有品牌标记 7","description":"","href":"#contact","image":"","value":0,"suffix":""},{"title":"自有品牌标记 8","description":"","href":"#contact","image":"","value":0,"suffix":""},{"title":"自有品牌标记 9","description":"","href":"#contact","image":"","value":0,"suffix":""},{"title":"自有品牌标记 10","description":"","href":"#contact","image":"","value":0,"suffix":""},{"title":"自有品牌标记 11","description":"","href":"#contact","image":"","value":0,"suffix":""},{"title":"自有品牌标记 12","description":"","href":"#contact","image":"","value":0,"suffix":""}]},"min":4,"max":30};
  if (customElements.get(definition.id)) return;
  const template = "<style>\n:host{display:block;color:#19352b;--accent:#cdea9b;--ink:#102b22;--duration:.7s;--cycle:8s}*{box-sizing:border-box}button,a,input{font:inherit}button,a{-webkit-tap-highlight-color:transparent}button{cursor:pointer}a{color:inherit}button:focus-visible,a:focus-visible{outline:3px solid #6b835d;outline-offset:5px}button:disabled{cursor:default;opacity:.65}\n.shell{font-family:Arial,Helvetica,sans-serif;background:#f2f1e9;position:relative;isolation:isolate;overflow:clip;min-height:650px}.section{padding:64px 6%;position:relative}.eyebrow{font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#597362;margin:0 0 30px;line-height:1.5}.title{font-size:clamp(36px,5vw,70px);font-weight:400;letter-spacing:-.055em;line-height:1.04;text-wrap:balance;margin:0 0 24px;max-width:900px;overflow-wrap:anywhere}.description{font-size:15px;line-height:1.8;color:#52665a;max-width:520px;margin:0 0 28px;overflow-wrap:anywhere}.cta{display:inline-flex;align-items:center;justify-content:space-between;gap:36px;max-width:100%;min-height:46px;padding:15px 22px;background:var(--accent);color:var(--ink);border-radius:3px;text-decoration:none;font-size:13px;font-weight:600;overflow-wrap:anywhere}.cta .arrow{display:inline-block;transition:transform var(--duration) ease}.cta:hover .arrow,.cta:focus-visible .arrow{transform:translateX(5px)}.small{font-size:11px;letter-spacing:.12em;text-transform:uppercase}.split{display:grid;grid-template-columns:1fr 1fr;gap:7%;align-items:center;min-height:590px}.art{background:#dde2d4;overflow:hidden;position:relative;min-width:0;border-radius:4px;aspect-ratio:1.15}.art svg,.art img{display:block;width:100%;height:100%;object-fit:cover}.art>img{position:absolute;inset:0}.art>img[hidden]{display:none}.art svg{transition:transform var(--duration) ease}.controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:24px 0 0}.controls button,.pause,.menu-button,.nav-button{min-width:44px;min-height:44px;padding:10px 15px;border:1px solid #bcc6b5;background:transparent;color:inherit;border-radius:30px;font-size:12px}.controls button[aria-current=true]{background:#244a38;color:#fff}.pause{margin-left:auto}.controls .position{font-size:12px;color:#63715e}.card h2,.slide h2{font-weight:400;font-size:28px;letter-spacing:-.04em;margin:18px 0 12px;overflow-wrap:anywhere}.card p,.slide p{font-size:13px;line-height:1.7;color:#60705f;overflow-wrap:anywhere}.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:40px}.card{display:block;min-width:0;text-decoration:none;padding:18px;border:1px solid #d1d7c9;border-radius:5px;background:#f7f7ef;transition:transform var(--duration),box-shadow var(--duration)}.card .art{aspect-ratio:1.25}.card .go{display:block;margin-top:20px;font-size:12px}.card:hover,.card:focus-visible{transform:translateY(-6px);box-shadow:0 16px 30px #1c382912}.card:hover svg,.card:focus-visible svg{transform:scale(1.04)}\n.reveal.entered{animation:rise var(--duration) both;animation-delay:var(--delay,0s)}@keyframes rise{from{opacity:.15;transform:translateY(24px)}to{opacity:1;transform:none}}.mask.entered{animation:mask var(--duration) both}@keyframes mask{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}.split-word{display:inline-block;animation:word var(--duration) both;animation-delay:var(--delay,0s)}@keyframes word{from{opacity:0;transform:translateY(.7em) rotate(3deg)}to{opacity:1;transform:none}}\n.slide[hidden],.panel[hidden],.menu-panel[hidden],.video[hidden],.notice[hidden],.pause[hidden]{display:none}.slide{min-width:0}.slide .slide-grid{display:grid;grid-template-columns:1fr 1.15fr;gap:6%;align-items:center}.slide .art{min-height:330px}.slide .slide-copy{padding:28px 0}.dots{display:flex;flex-wrap:wrap;gap:6px}.carousel{touch-action:pan-y}.slide-counter{border-top:1px solid #d0d7c7;padding-top:20px;display:flex;justify-content:space-between;align-items:center;font-size:11px}.wipe-layer{position:absolute;inset:0;background:var(--accent);z-index:4;pointer-events:none;transform:translateX(-105%)}\n.media-shell{color:#f4f5eb;background:#102a29}.media-shell .description{color:#d2dfd6}.media-shell .eyebrow{color:#d2e3b4}.media-shell .art{border-radius:0}.media-backdrop{position:absolute;inset:0;z-index:-1}.media-backdrop>.art{width:100%;height:100%;aspect-ratio:auto;filter:brightness(.65)}.media-backdrop:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#112a29e8,transparent 95%)}.media-backdrop .art>svg{animation:pan var(--cycle) ease-in-out infinite alternate}.video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.media-copy{padding:85px 7% 70px;max-width:860px;min-height:640px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}.media-copy .title{font-size:clamp(48px,7vw,95px)}.media-copy .controls{width:100%;margin-top:42px}.media-copy .controls .pause{margin-left:0;border-color:#ffffff70}.notice{font-size:12px;line-height:1.6}.machine-grid{min-height:680px;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:35px}.machine-grid .art{height:460px;aspect-ratio:auto;background:#173a30}.machine-grid .video{position:absolute}.machine-grid .art svg{animation:machine var(--cycle) ease-in-out infinite alternate}.machine-grid .controls{margin-top:30px}.machine-grid .pause{margin-left:0}\n[data-kind=fashion]{background:#f0e8e0;color:#3a322c}[data-kind=fashion] .slide .art{transform:rotate(-3deg);border-radius:0;box-shadow:20px 20px 0 #d8c5b5}[data-kind=fashion] .slide:nth-child(even) .art{transform:rotate(3deg)}[data-kind=material]{background:#282c28;color:#efeee5}[data-kind=material] .eyebrow,[data-kind=material] .description,[data-kind=material] .slide p,[data-kind=material] .position{color:#c2c8b7}[data-kind=material] .art{aspect-ratio:1.5;min-height:360px}[data-kind=product] .art{background:transparent}[data-kind=product]{background:#f8f8f2}[data-kind=product] .slide-grid{grid-template-columns:1fr 1.4fr}\n.chapter{padding:64px 0;min-height:75vh;border-top:1px solid #ccd4c4;display:grid;grid-template-columns:1fr 1fr;gap:6%;align-items:center}.chapter h2{font-size:40px;font-weight:400;letter-spacing:-.04em}.chapter p{line-height:1.8;color:#536650}.chapter .index{font-size:12px;color:#64805d}.scroll-intro{min-height:85vh;padding-top:70px}.scroll-cue{font-size:12px;margin-top:45px;letter-spacing:.08em}.parallax-stage{height:78vh;min-height:470px;position:relative;overflow:hidden;margin:25px 0}.parallax-stage .art{position:absolute;inset:-35px;aspect-ratio:auto;will-change:transform}.parallax-stage .floating{position:absolute;bottom:45px;left:7%;right:7%;font-size:clamp(30px,6vw,70px);letter-spacing:-.04em;color:white;text-shadow:0 2px 25px #15352d}.parallax-tail{padding:45px 0 120px;max-width:600px;font-size:18px;line-height:1.7}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin:70px 0 40px}.stat{border-top:1px solid #bdc9af;padding-top:30px;min-width:0}.number{font-size:clamp(40px,6vw,90px);letter-spacing:-.05em;overflow-wrap:anywhere;line-height:1.1}.stat h2{font-size:15px;font-weight:500}.stat p{font-size:12px;color:#60705c;line-height:1.7}\n.navigation{position:sticky;top:0;z-index:8;background:#f2f1e9f5;backdrop-filter:blur(10px);display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 6%;border-bottom:1px solid #d2dacb;transition:transform var(--duration)}.navigation.hide{transform:translateY(-110%)}.navigation:focus-within{transform:none}.brand{text-decoration:none;font-size:13px;letter-spacing:.17em;font-weight:600}.nav-links{display:flex;gap:22px;font-size:12px;align-items:center}.nav-links a{text-decoration:none}.nav-content{min-height:180vh}.menu-wrap{position:relative}.menu-panel{position:absolute;top:58px;right:0;width:320px;max-width:calc(100vw - 36px);padding:12px;background:#fff;border:1px solid #d4ddca;box-shadow:0 20px 40px #24352118;border-radius:8px;z-index:10}.menu-panel a{display:block;padding:14px;text-decoration:none;font-size:14px;border-radius:4px}.menu-panel a:hover,.menu-panel a:focus{background:#eef2e7}.menu-panel small{display:block;margin-top:5px;color:#677963;font-size:11px}.menu-button[aria-expanded=true]{background:#264936;color:white}.accordion{margin:42px 0}.faq{border-top:1px solid #c7d1bc}.faq:last-child{border-bottom:1px solid #c7d1bc}.question{width:100%;display:flex;align-items:center;justify-content:space-between;gap:20px;background:none;border:0;text-align:left;padding:25px 0;color:inherit;font-size:20px;line-height:1.4}.question span:first-child{overflow-wrap:anywhere}.question .plus{flex-shrink:0;font-size:24px;transition:transform var(--duration)}.question[aria-expanded=true] .plus{transform:rotate(45deg)}.panel{overflow:hidden}.answer{font-size:15px;line-height:1.85;color:#526449;padding:0 40px 28px 0;white-space:pre-wrap;overflow-wrap:anywhere}\n.ticker-window{overflow:hidden;padding:36px 0;margin:46px -6.8%;background:#e4e9dc;border-block:1px solid #cad5be}.track{display:flex;width:max-content;animation:ticker var(--cycle) linear infinite}.logos{display:flex;align-items:center;gap:55px;padding:0 27.5px;flex-shrink:0}.logo{display:flex;align-items:center;gap:12px;white-space:nowrap;font-size:22px;letter-spacing:-.04em;font-weight:500}.logo img{width:100px;height:65px;object-fit:contain}.logo-mark{width:30px;height:30px;border:2px solid #375b3a;transform:rotate(45deg);border-radius:5px}.ticker-copy{max-width:680px}.footnote{font-size:12px;line-height:1.7;color:#5d7057;margin-top:32px}.text-stage{min-height:650px;display:flex;flex-direction:column;justify-content:center}.text-stage .title{font-size:clamp(48px,7.5vw,110px);max-width:1100px}.cta-stage{min-height:650px;display:grid;grid-template-columns:1.2fr 1fr;align-items:center;gap:50px}.cta-stage .art{border-radius:50%;background:#e2e8d7}\n.video{z-index:1}.media-backdrop:after{z-index:2}.slide:nth-child(2) .art svg{filter:hue-rotate(25deg)}.slide:nth-child(3) .art svg{filter:hue-rotate(-25deg)}.slides{position:relative}.transition-ghost{position:absolute;right:0;top:0;width:52%;height:100%;z-index:3;pointer-events:none}\n.ticker-window.static .track{animation:none;display:block;width:auto}.ticker-window.static .logos{flex-wrap:wrap;justify-content:center}.ticker-window.static .logos[aria-hidden=true]{display:none}\n.rail-shell{background:#f9f8f5;color:#172335;min-height:620px}.rail-heading{display:flex;flex-wrap:wrap;align-items:end;column-gap:32px}.rail-heading .eyebrow,.rail-heading .title,.rail-heading .description{flex-basis:100%}.rail-heading .title{font-size:clamp(30px,4vw,52px);margin-bottom:12px}.rail-heading .description{max-width:680px}.rail-heading .cta{margin-left:auto;margin-top:-70px;background:transparent;border:1px solid #d2d2d0;border-radius:8px;color:#172335}.rail-wrap{position:relative;margin-top:38px}.rail-window{overflow:hidden}.rail-track{display:flex;gap:18px;transition:transform .55s cubic-bezier(.22,.7,.25,1);will-change:transform}.rail-card{display:flex;flex:0 0 calc((100% - 54px)/4);flex-direction:column;min-width:0;min-height:385px;overflow:hidden;text-decoration:none;background:#fff;border:1px solid #dadbd9;border-radius:12px;transition:transform .22s,box-shadow .22s}.rail-card:hover,.rail-card:focus-visible{transform:translateY(-5px);box-shadow:0 14px 28px #1f283414}.rail-card .art{width:100%;aspect-ratio:4/3;border-radius:0;background:#e9e7e1}.rail-card-copy{display:flex;flex:1;flex-direction:column;padding:18px}.rail-card h2{font-size:18px;line-height:1.35;margin:0 0 10px}.rail-card p{font-size:13px;line-height:1.55;color:#5e6670;margin:0}.rail-card .go{margin-top:auto;padding-top:20px;font-size:12px;color:#8e4a28}.rail-prev,.rail-next{position:absolute;top:42%;width:48px;height:48px;border:1px solid #ddd;border-radius:50%;background:#fff;box-shadow:0 3px 10px #0002}.rail-prev{left:-22px}.rail-next{right:-22px}.rail-shell .controls{justify-content:space-between}.rail-shell .pause{margin-left:auto}\n.rail-card:nth-child(2) .art svg{filter:hue-rotate(20deg) saturate(.7)}.rail-card:nth-child(3) .art svg{filter:hue-rotate(-25deg) saturate(.75)}.rail-card:nth-child(4) .art svg{filter:hue-rotate(5deg) saturate(1.3)}\n@media(max-width:900px){.rail-card{flex-basis:calc((100% - 18px)/2)}.rail-heading .cta{margin:10px 0 0}.rail-card{min-height:350px}}@media(max-width:600px){.rail-card{flex-basis:82%;min-height:330px}.rail-wrap{margin-top:28px}.rail-card .art{max-height:none}.rail-shell .title{font-size:34px}.rail-prev,.rail-next{top:36%}}\n@media(max-width:600px){.transition-ghost{width:100%;top:auto;bottom:0;height:330px}}\n@keyframes pan{from{transform:scale(1.03) translateX(-1%)}to{transform:scale(1.11) translateX(1%)}}@keyframes machine{from{transform:translateY(0)}to{transform:translateY(-8px)}}@keyframes ticker{to{transform:translateX(-50%)}}\n:host([data-stopped]) *{animation-play-state:paused!important}\n@media(max-width:600px){.section{padding:42px 7%}.title{font-size:42px}.split,.slide .slide-grid,.machine-grid,.cta-stage,.chapter{grid-template-columns:1fr;gap:24px}.split{min-height:0}.cards{grid-template-columns:1fr}.card{padding:16px}.card .art{max-height:300px}.slide .art{min-height:240px;max-height:330px}.slide .slide-copy{padding:5px 0}.media-copy{padding:65px 7%;min-height:720px}.media-copy .title{font-size:58px}.machine-grid .art{height:300px}.stats{grid-template-columns:1fr;gap:22px;margin-top:40px}.number{font-size:65px}.chapter{min-height:75vh;padding:36px 0}.scroll-intro{min-height:75vh}.parallax-stage .art{transform:none!important}.nav-links{gap:10px;font-size:11px}.navigation{padding:16px 6%;gap:12px}.navigation .brand{font-size:11px}.question{font-size:18px}.text-stage .title{font-size:56px}.cta-stage{min-height:650px}.cta-stage .art{max-height:260px}.logos{gap:35px;padding:0 17.5px}.logo{font-size:18px}.controls{gap:5px}.controls button{padding:9px 12px}.pause{margin-left:0}.ticker-window{margin-inline:-8.2%}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}.reveal,.split-word,.mask{opacity:1!important;transform:none!important;clip-path:none!important}.navigation{transform:none!important}.track{display:block;width:auto}.logos{flex-wrap:wrap;justify-content:center;gap:28px;padding:0 24px}.logos[aria-hidden=true]{display:none}.parallax-stage .art,.floating{transform:none!important}.card:hover,.card:focus-visible,.card:hover svg,.cta .arrow{transform:none!important}.rail-window{overflow-x:auto}.rail-track{transform:none!important}.rail-prev,.rail-next{display:none}}\n</style><section class=\"shell section\"><div class=\"ticker-copy\"><p class=\"eyebrow\" data-text=\"eyebrow\"></p><h1 class=\"title\" data-text=\"title\"></h1><p class=\"description\" data-text=\"description\"></p></div><div class=\"ticker-window\"><div class=\"track\"><div class=\"logos\"></div></div></div><div class=\"controls\"><a class=\"cta\" data-link><span data-text=\"cta\"></span><span class=\"arrow\" aria-hidden=\"true\">↗</span></a><button class=\"pause\" type=\"button\" data-action=\"pause\" aria-pressed=\"false\">暂停动画</button></div><p class=\"footnote\">请替换为获授权的品牌标记；默认文字不是客户或认证背书。</p></section>";
  const artwork = "<svg viewBox=\"0 0 600 480\" role=\"img\" aria-label=\"原创产品构图\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs><linearGradient id=\"face\" x2=\"1\" y2=\"1\"><stop stop-color=\"#f3efe4\"/><stop offset=\"1\" stop-color=\"#a7b3a1\"/></linearGradient><linearGradient id=\"side\"><stop stop-color=\"#4e6255\"/><stop offset=\"1\" stop-color=\"#9bab99\"/></linearGradient><radialGradient id=\"ground\"><stop stop-color=\"#102c25\" stop-opacity=\".25\"/><stop offset=\"1\" stop-color=\"#102c25\" stop-opacity=\"0\"/></radialGradient></defs>\n<ellipse cx=\"315\" cy=\"402\" rx=\"240\" ry=\"45\" fill=\"url(#ground)\"/>\n<g class=\"object\"><path d=\"m180 117 160-52 102 63-162 59Z\" fill=\"#e8eddf\"/><path d=\"m180 117 100 70v200l-100-71Z\" fill=\"url(#side)\"/><path d=\"m280 187 162-59v199l-162 60Z\" fill=\"url(#face)\"/><path d=\"m297 209 126-46v108l-126 46Z\" fill=\"#36594d\"/><path d=\"m305 218 109-39v4l-109 39Zm0 15 109-39v4l-109 39Zm0 15 109-39v4l-109 39Zm0 15 109-39v4l-109 39Z\" fill=\"#d4dec1\" opacity=\".5\"/><circle cx=\"333\" cy=\"328\" r=\"10\" fill=\"#e9efd9\"/><path d=\"m300 352 97-34\" stroke=\"#80977e\" stroke-width=\"3\"/></g>\n<path d=\"M88 330 145 350M465 250l47-17\" stroke=\"#97a78a\" stroke-width=\"1\"/><circle cx=\"82\" cy=\"328\" r=\"3\" fill=\"#97a78a\"/>\n</svg>";

  const safeLink = value => {
    const href = String(value || '').trim();
    return !/[\u0000-\u0020\u007f\\<>\x22']/.test(href) && (/^(https?:\/\/|mailto:|tel:|#)/i.test(href) || /^\/(?!\/)/.test(href)) ? href : '#contact';
  };
  const safeMedia = (value, video = false) => {
    const url = String(value || '').trim();
    if (/[\u0000-\u0020\u007f\\<>\x22']/.test(url)) return '';
    const data = video ? /^data:video\/(mp4|webm);base64,[a-z0-9+/=]+$/i : /^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=]+$/i;
    return /^(https?:\/\/|\/(?!\/))/.test(url) || (url.length <= 16000000 && data.test(url)) ? url : '';
  };
  class OriginalMotion extends HTMLElement {
    static get observedAttributes() { return ['eyebrow','title','description','cta','href','accent','duration','image','video','items']; }
    constructor() {
      super(); this.root = this.attachShadow({mode:'open'});
      this.selected = 0; this.userPaused = false; this.inView = true;
      this.animations = []; this.rafs = new Set(); this.observers = [];
    }
    connectedCallback() { this.mount(); }
    disconnectedCallback() { this.cleanup(); }
    attributeChangedCallback() { if (this.isConnected) this.mount(); }
    cleanup() {
      if (this.abort) this.abort.abort();
      this.observers.forEach(observer => observer.disconnect()); this.observers = [];
      this.rafs.forEach(id => cancelAnimationFrame(id)); this.rafs.clear();
      this.animations.forEach(animation => animation.cancel()); this.animations = [];
      clearTimeout(this.timer); this.timer = undefined;
      if (this.video) { this.video.pause(); this.video.removeAttribute('src'); this.video.load(); }
    }
    listen(target, event, handler, options = {}) { target.addEventListener(event, handler, {...options, signal:this.abort.signal}); }
    frame(callback) {
      const id = requestAnimationFrame(time => { this.rafs.delete(id); callback(time); });
      this.rafs.add(id); return id;
    }
    animate(element, frames, options = {}) {
      if (this.reduced.matches || !element.animate) return;
      const animation = element.animate(frames, { duration:this.options.duration * 1000, easing:'cubic-bezier(.2,.75,.25,1)', ...options });
      this.animations.push(animation);
      animation.finished.catch(() => {}).finally(() => { this.animations = this.animations.filter(item => item !== animation); });
      return animation;
    }
    read() {
      const options = {...definition.defaults};
      ['eyebrow','title','description','cta','href','image','video'].forEach(key => { if (this.hasAttribute(key)) options[key] = this.getAttribute(key); });
      options.href = safeLink(options.href); options.image = safeMedia(options.image); options.video = safeMedia(options.video, true);
      const duration = Number(this.getAttribute('duration') || options.duration);
      options.duration = Number.isFinite(duration) ? Math.min(definition.max, Math.max(definition.min, duration)) : definition.defaults.duration;
      const accent = this.getAttribute('accent') || options.color;
      options.color = /^#[a-f0-9]{6}$/i.test(accent) ? accent : definition.defaults.color;
      if (this.hasAttribute('items')) { try { const items = JSON.parse(this.getAttribute('items')); if (Array.isArray(items) && items.length) options.items = items.slice(0,12); } catch { /* Invalid pasted JSON keeps the defaults. */ } }
      options.items = options.items.map(item => {
        item = item && typeof item === 'object' ? item : {};
        const number = Number(item.value);
        return { title:String(item.title || 'Untitled').slice(0,160), description:String(item.description || '').slice(0,2000), href:safeLink(item.href), image:safeMedia(item.image), value:Number.isFinite(number) ? Math.min(1e9,Math.max(0,number)) : 0, suffix:String(item.suffix || '').slice(0,16) };
      });
      return options;
    }
    mount() {
      this.cleanup(); this.abort = new AbortController(); this.options = this.read();
      this.root.innerHTML = template;
      this.root.querySelector('.shell').dataset.kind = definition.kind;
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)'); this.narrow = matchMedia('(max-width: 600px)');
      this.style.setProperty('--accent',this.options.color);
      const rgb = [1,3,5].map(start => parseInt(this.options.color.slice(start,start+2),16)/255).map(v => v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4);
      this.style.setProperty('--ink',rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722 > .179 ? '#000' : '#fff');
      this.style.setProperty('--duration', Math.min(1.2,this.options.duration)+'s'); this.style.setProperty('--cycle',this.options.duration+'s');
      this.root.querySelectorAll('[data-text]').forEach(element => { element.textContent = this.options[element.dataset.text]; });
      this.root.querySelectorAll('[data-link]').forEach(element => element.setAttribute('href',this.options.href));
      this.root.querySelectorAll('[data-media]').forEach(element => this.image(element,this.options.image,this.options.title));
      this.buildItems(); this.selected = Math.min(this.selected,this.options.items.length-1);
      this.hovered = false; this.focused = false; this.inView = true; this.countElapsed = 0; this.countReady = false; this.counterFrame = undefined;
      this.video = this.root.querySelector('video');
      if (this.video && this.options.video) {
        this.video.muted = true; this.video.hidden = false; this.video.src = this.options.video;
        if (this.options.image) this.video.poster = this.options.image;
        this.listen(this.video,'error',() => { this.video.hidden = true; this.notice('视频暂不可用，已显示静态封面。'); });
      }
      this.listen(this.root,'error',event => { if (event.target instanceof HTMLImageElement) event.target.hidden = true; },{capture:true});
      this.listen(this.root,'click',event => this.click(event)); this.listen(this.root,'keydown',event => this.key(event));
      this.listen(this.root,'focusin',() => { this.focused = true; this.sync(); this.root.querySelector('.navigation')?.classList.remove('hide'); });
      this.listen(this.root,'focusout',() => this.frame(() => { this.focused = Boolean(this.root.activeElement); this.sync(); }));
      this.listen(this,'pointerenter',() => { this.hovered = true; this.sync(); });
      this.listen(this,'pointerleave',() => { this.hovered = false; this.sync(); });
      this.listen(document,'pointerdown',event => { if (!event.composedPath().includes(this)) this.closeMenu(false); });
      this.listen(document,'visibilitychange',() => this.sync());
      this.listen(this.reduced,'change',() => { if (definition.kind === 'ticker') this.layoutTicker(); this.sync(); this.scroll(); if (this.reduced.matches) this.finishCounts(); });
      this.listen(this.narrow,'change',() => this.scroll());
      if (this.root.querySelector('.slides')) {
        this.showSlide(this.selected,false); let startX = null;
        const carousel=this.root.querySelector('.carousel');
        this.listen(carousel,'pointerdown',event => { if (event.pointerType !== 'mouse') startX = event.clientX; });
        this.listen(carousel,'pointercancel',() => { startX = null; });
        this.listen(carousel,'pointerup',event => { if (startX !== null && Math.abs(event.clientX-startX)>50) this.showSlide(this.selected+(event.clientX<startX?1:-1),true); startX = null; });
      }
      if (definition.kind === 'rail') {
        this.moveRail(this.selected,false);
        let startX = null;
        const rail=this.root.querySelector('.rail-wrap');
        this.listen(rail,'pointerdown',event => { if (event.pointerType !== 'mouse') startX=event.clientX; });
        this.listen(rail,'pointercancel',() => { startX=null; });
        this.listen(rail,'pointerup',event => { if (startX!==null && Math.abs(event.clientX-startX)>50) this.moveRail(this.selected+(event.clientX<startX?1:-1),true); startX=null; });
        this.listen(window,'resize',() => this.moveRail(this.selected,false),{passive:true});
      }
      if (definition.kind === 'hero') this.root.querySelectorAll('.eyebrow,.title,.description,.art').forEach((element,index) => { element.classList.add('reveal'); element.style.setProperty('--delay',Math.min(index*.09,.3)+'s'); });
      if (definition.kind === 'text') {
        const title = this.root.querySelector('.title'); const text = title.textContent;
        title.setAttribute('aria-label',text); title.textContent = '';
        const words = text.trim().includes(' ') ? text.split(/\s+/) : Array.from(text);
        words.forEach((word,index) => { const span=document.createElement('span'); span.className='split-word'; span.textContent=word; span.setAttribute('aria-hidden','true'); span.style.setProperty('--delay',Math.min(index*.07,.7)+'s'); title.append(span,document.createTextNode(text.includes(' ')?' ':'')); });
      }
      if ('IntersectionObserver' in window) {
        const visibility = new IntersectionObserver(([entry]) => { this.inView = entry.isIntersecting; if (this.inView) this.countReady = true; this.sync(); }); visibility.observe(this); this.observers.push(visibility);
        const reveal = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('entered'); reveal.unobserve(entry.target); } }),{threshold:.08});
        this.root.querySelectorAll('.reveal').forEach(element => reveal.observe(element)); this.observers.push(reveal);
      } else { this.root.querySelectorAll('.reveal').forEach(element=>element.classList.add('entered')); this.countReady = true; }
      this.lastScroll = window.scrollY; this.scrollPending = false;
      if (['header','parallax'].includes(definition.kind)) {
        this.listen(window,'scroll',() => { if (!this.scrollPending) { this.scrollPending=true; this.frame(() => { this.scrollPending=false; this.scroll(); }); } },{passive:true});
        this.listen(window,'resize',() => this.scroll(),{passive:true});
      }
      this.sync(); this.scroll();
      if(definition.kind==='ticker'){this.frame(()=>this.layoutTicker());this.listen(window,'resize',()=>this.layoutTicker(),{passive:true});}
    }
    image(element,url,alt) {
      if (!url) return;
      const image=document.createElement('img'); image.src=url; image.alt=alt; image.loading='lazy'; element.append(image);
      const vector=element.querySelector('svg'); if (vector) vector.setAttribute('aria-hidden','true');
    }
    notice(text) { const notice=this.root.querySelector('.notice'); if (notice) { notice.hidden=false; notice.textContent=text; } }
    layoutTicker() {
      const windowElement=this.root.querySelector('.ticker-window');windowElement.classList.remove('static');
      this.tickerStatic=this.root.querySelector('.logos').getBoundingClientRect().width<=windowElement.clientWidth;
      windowElement.classList.toggle('static',this.tickerStatic);this.sync();
    }

    buildItems() {
      const kind=definition.kind;
      this.options.items.forEach((item,index) => {
        let element;
        if (kind==='rail') {
          element=document.createElement('a'); element.className='rail-card'; element.href=item.href;
          element.innerHTML='<div class="art">'+artwork+'</div><div class="rail-card-copy"><h2></h2><p></p><span class="go">View details ↗</span></div>';
          element.querySelector('h2').textContent=item.title; element.querySelector('p').textContent=item.description;
          this.image(element.querySelector('.art'),item.image,item.title); this.root.querySelector('.rail-track').append(element);
        } else if (['fashion','material','product','wipe'].includes(kind)) {
          element=document.createElement('article'); element.className='slide'; element.setAttribute('aria-label',(index+1)+' / '+this.options.items.length);
          element.innerHTML='<div class="slide-grid"><div class="slide-copy"><span class="small">'+String(index+1).padStart(2,'0')+'</span><h2></h2><p></p><a class="cta"><span></span><span class="arrow" aria-hidden="true">↗</span></a></div><div class="art">'+artwork+'</div></div>';
          element.querySelector('h2').textContent=item.title; element.querySelector('p').textContent=item.description;
          element.querySelector('a').href=item.href; element.querySelector('a span').textContent=this.options.cta;
          this.image(element.querySelector('.art'),item.image,item.title); this.root.querySelector('.slides').append(element);
          const dot=document.createElement('button'); dot.type='button'; dot.dataset.slide=String(index); dot.textContent=String(index+1).padStart(2,'0'); dot.setAttribute('aria-label','显示 '+item.title); this.root.querySelector('.dots').append(dot);
        } else if (kind==='cards'||kind==='hover') {
          element=document.createElement('a'); element.href=item.href; element.className='card'+(kind==='cards'?' reveal':''); element.style.setProperty('--delay',Math.min(index*.09,.36)+'s');
          element.innerHTML='<div class="art">'+artwork+'</div><h2></h2><p></p><span class="go">Explore ↗</span>';
          element.querySelector('h2').textContent=item.title; element.querySelector('p').textContent=item.description; this.image(element.querySelector('.art'),item.image,item.title); this.root.querySelector('.cards').append(element);
        } else if (kind==='scroll') {
          element=document.createElement('article'); element.className='chapter reveal'; element.innerHTML='<div><span class="index">'+String(index+1).padStart(2,'0')+'</span><h2></h2><p></p></div><div class="art">'+artwork+'</div>';
          element.querySelector('h2').textContent=item.title; element.querySelector('p').textContent=item.description; this.image(element.querySelector('.art'),item.image,item.title); this.root.querySelector('.chapters').append(element);
        } else if (kind==='counter') {
          element=document.createElement('article'); element.className='stat'; element.setAttribute('aria-label',item.value+item.suffix+' '+item.title);
          element.innerHTML='<div class="number" aria-hidden="true"><span data-number>0</span><span class="suffix"></span></div><h2></h2><p></p>';
          element.querySelector('.suffix').textContent=item.suffix; element.querySelector('h2').textContent=item.title; element.querySelector('p').textContent=item.description; this.root.querySelector('.stats').append(element);
        } else if (kind==='accordion') {
          element=document.createElement('div'); element.className='faq'; element.innerHTML='<h2 style="margin:0"><button type="button" class="question" data-faq="'+index+'" aria-expanded="false" aria-controls="answer-'+index+'" id="question-'+index+'"><span></span><span class="plus" aria-hidden="true">+</span></button></h2><div class="panel" role="region" id="answer-'+index+'" aria-labelledby="question-'+index+'" hidden><div class="answer"></div></div>';
          element.querySelector('.question span').textContent=item.title; element.querySelector('.answer').textContent=item.description; this.root.querySelector('.accordion').append(element);
        } else if (kind==='menu') {
          element=document.createElement('a'); element.href=item.href; element.append(document.createTextNode(item.title)); const small=document.createElement('small'); small.textContent=item.description; element.append(small); this.root.querySelector('.menu-panel').append(element);
        } else if (kind==='ticker') {
          element=document.createElement('div'); element.className='logo';
          if (item.image) { const img=document.createElement('img'); img.src=item.image; img.alt=item.title; element.append(img); } else { const mark=document.createElement('span'); mark.className='logo-mark'; mark.setAttribute('aria-hidden','true'); element.append(mark,document.createTextNode(item.title)); }
          this.root.querySelector('.logos').append(element);
        }
      });
      if (kind==='ticker') { const duplicate=this.root.querySelector('.logos').cloneNode(true); duplicate.setAttribute('aria-hidden','true'); duplicate.inert=true; this.root.querySelector('.track').append(duplicate); }
    }

    isStopped() { return this.reduced.matches || this.userPaused || !this.inView || document.hidden; }
    sync() {
      const stopped=this.isStopped(); this.toggleAttribute('data-stopped',stopped || (definition.kind==='ticker' && (this.hovered||this.focused)));
      const pause=this.root.querySelector('[data-action=pause]');
      if (pause) { pause.hidden=definition.kind==='wipe'||(definition.kind==='ticker'&&this.tickerStatic); pause.disabled=this.reduced.matches; pause.textContent=this.reduced.matches?'已减弱动画':this.userPaused?'播放动画':'暂停动画'; pause.setAttribute('aria-pressed',String(this.userPaused)); }
      this.animations.forEach(animation => { if (this.reduced.matches) animation.finish(); else if (!this.inView || document.hidden) animation.pause(); else animation.play(); });
      if (this.video && this.options.video && !this.video.hidden) {
        if (stopped) this.video.pause();
        else this.video.play().catch(error => { if (!this.isConnected || this.isStopped() || error.name==='AbortError') return; this.notice('视频未自动播放，可使用播放按钮重试。'); this.userPaused=true; this.sync(); });
      }
      clearTimeout(this.timer); this.timer=undefined;
      if (['fashion','material','product'].includes(definition.kind) && !stopped && !this.hovered && !this.focused && this.options.items.length>1) this.timer=setTimeout(()=>{this.showSlide(this.selected+1,false);this.sync();},this.options.duration*1000);
      if (definition.kind==='rail' && !stopped && !this.hovered && !this.focused && this.options.items.length>1) this.timer=setTimeout(()=>{this.moveRail(this.selected+1,false);this.sync();},this.options.duration*1000);
      if (definition.kind==='counter') {
        if (this.reduced.matches) this.finishCounts();
        else if (stopped) { if(this.counterFrame) cancelAnimationFrame(this.counterFrame); this.rafs.delete(this.counterFrame); this.counterFrame=undefined; }
        else if (this.countReady && this.countElapsed < this.options.duration*1000 && !this.counterFrame) { this.countLast=performance.now(); this.counterFrame=this.frame(time=>this.count(time)); }
      }
    }
    count(time) {
      this.counterFrame=undefined; if(this.isStopped())return;
      this.countElapsed+=Math.max(0,time-this.countLast);this.countLast=time;
      const progress=Math.min(1,this.countElapsed/(this.options.duration*1000));
      this.root.querySelectorAll('[data-number]').forEach((element,index)=>{const target=this.options.items[index].value; element.textContent=String(progress===1?target:Math.round(target*(1-Math.pow(1-progress,3))*100)/100);});
      if(progress<1)this.counterFrame=this.frame(next=>this.count(next));
    }
    finishCounts() {
      if(this.counterFrame)cancelAnimationFrame(this.counterFrame); this.rafs.delete(this.counterFrame);this.counterFrame=undefined;this.countElapsed=this.options.duration*1000;
      this.root.querySelectorAll('[data-number]').forEach((element,index)=>{element.textContent=String(this.options.items[index].value);});
    }
    showSlide(index,manual) {
      const slides=[...this.root.querySelectorAll('.slide')]; if(!slides.length)return;
      const previous=slides[this.selected];
      this.selected=(index+slides.length)%slides.length;
      slides.forEach((element,i)=>{element.hidden=i!==this.selected;});
      this.root.querySelectorAll('[data-slide]').forEach((button,i)=>button.setAttribute('aria-current',String(i===this.selected)));
      const position=this.root.querySelector('.position');position.setAttribute('aria-live',manual?'polite':'off');position.textContent=(this.selected+1)+' / '+slides.length;
      if(manual || ['fashion','material','product'].includes(definition.kind)) {
        if(manual)this.userPaused=true;
        if(definition.kind==='wipe') this.animate(this.root.querySelector('.wipe-layer'),[{transform:'translateX(-105%)'},{transform:'translateX(0)',offset:.35},{transform:'translateX(105%)'}],{duration:this.options.duration*1000});
        else if(definition.kind==='material')this.animate(slides[this.selected].querySelector('.art'),[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:650});
        else this.animate(slides[this.selected],[{opacity:.3,transform:definition.kind==='fashion'?'translateX(35px) rotate(2deg)':'translateX(28px)'},{opacity:1,transform:'none'}],{duration:Math.min(.7,this.options.duration)*1000});
        if(definition.kind==='fashion'&&previous&&previous!==slides[this.selected]&&!this.reduced.matches){
          this.root.querySelectorAll('.transition-ghost').forEach(element=>element.remove());
          const ghost=previous.querySelector('.art').cloneNode(true);ghost.classList.add('transition-ghost');ghost.setAttribute('aria-hidden','true');ghost.inert=true;this.root.querySelector('.slides').append(ghost);
          const animation=this.animate(ghost,[{opacity:1,transform:'translateX(0) rotate(-3deg)'},{opacity:0,transform:'translateX(-45px) rotate(-9deg)'}],{duration:650});
          if(animation)animation.finished.catch(()=>{}).then(()=>ghost.remove());else ghost.remove();
        }
        if(manual)this.dispatchEvent(new CustomEvent('motion:navigate',{bubbles:true,composed:true,detail:{index:this.selected}}));
      }
      this.sync();
      if(manual && !this.reduced.matches)this.animations.forEach(animation=>animation.play());
    }
    moveRail(index,manual) {
      const track=this.root.querySelector('.rail-track'); const cards=[...track.querySelectorAll('.rail-card')];
      if (!cards.length) return;
      const windowElement=this.root.querySelector('.rail-window');
      const step=cards[0].getBoundingClientRect().width+parseFloat(getComputedStyle(track).gap||'0');
      const visible=Math.max(1,Math.floor((windowElement.clientWidth+1)/step));
      const last=Math.max(0,cards.length-visible);
      this.selected=index>last?0:index<0?last:index;
      track.style.transform=this.reduced.matches?'none':'translateX('+(-this.selected*step)+'px)';
      const position=this.root.querySelector('.position');position.textContent=(this.selected+1)+' / '+(last+1);position.setAttribute('aria-live',manual?'polite':'off');
      if(manual) { this.userPaused=true; this.dispatchEvent(new CustomEvent('motion:navigate',{bubbles:true,composed:true,detail:{index:this.selected}})); this.sync(); }
    }
    closeMenu(restore) {
      const panel=this.root.querySelector('.menu-panel');if(!panel||panel.hidden)return;
      panel.hidden=true;const button=this.root.querySelector('.menu-button');button.setAttribute('aria-expanded','false');if(restore)button.focus();
    }
    click(event) {
      const target=event.target.closest('button,a');if(!target)return;
      const action=target.dataset.action;
      if(action==='pause'){this.userPaused=!this.userPaused;this.sync();}
      if(action==='next'||action==='prev')this.showSlide(this.selected+(action==='next'?1:-1),true);
      if(action==='rail-next'||action==='rail-prev')this.moveRail(this.selected+(action==='rail-next'?1:-1),true);
      if(target.hasAttribute('data-slide'))this.showSlide(Number(target.dataset.slide),true);
      if(action==='menu') {
        const panel=this.root.querySelector('.menu-panel');if(!panel.hidden){this.closeMenu(false);return;}
        panel.hidden=false;target.setAttribute('aria-expanded','true');this.animate(panel,[{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}]);
      }
      if(target.hasAttribute('data-faq')) {
        const panel=this.root.getElementById(target.getAttribute('aria-controls'));
        const open=target.getAttribute('aria-expanded')!=='true';target.setAttribute('aria-expanded',String(open));
        if(open) {panel.hidden=false;this.animate(panel,[{height:'0px',opacity:0},{height:panel.scrollHeight+'px',opacity:1}]);}
        else {const height=panel.offsetHeight;panel.hidden=true;this.animate(target.closest('.faq'),[{paddingBottom:Math.min(height,40)+'px'},{paddingBottom:'0px'}]);}
      }
      if(target.dataset.anchor){event.preventDefault();const section=this.root.getElementById(target.dataset.anchor);section?.scrollIntoView({behavior:this.reduced.matches?'instant':'smooth',block:'start'});}
      if(target.closest('.menu-panel'))this.closeMenu(false);
    }
    key(event) {
      const panel=this.root.querySelector('.menu-panel');
      if(panel) {
        if(event.key==='Escape'&&!panel.hidden){event.preventDefault();this.closeMenu(true);return;}
        if(event.key==='ArrowDown'&&event.target.closest('.menu-button')){event.preventDefault();if(panel.hidden)this.root.querySelector('.menu-button').click();panel.querySelector('a')?.focus();return;}
        if(!panel.hidden && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
          event.preventDefault();const links=[...panel.querySelectorAll('a')];let index=links.indexOf(this.root.activeElement);index=event.key==='Home'?0:event.key==='End'?links.length-1:(index+(event.key==='ArrowDown'?1:-1)+links.length)%links.length;links[index]?.focus();
        }
      }
      if(this.root.querySelector('.slides') && ['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();this.showSlide(this.selected+(event.key==='ArrowRight'?1:-1),true);}
      if(this.root.querySelector('.rail-track') && ['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();this.moveRail(this.selected+(event.key==='ArrowRight'?1:-1),true);}
    }
    scroll() {
      const y=window.scrollY; const navigation=this.root.querySelector('.navigation');
      if(definition.kind==='header'&&navigation) { const delta=y-this.lastScroll; if(Math.abs(delta)>4||y<30)navigation.classList.toggle('hide',!this.reduced.matches&&!this.focused&&y>80&&delta>0);this.lastScroll=y; }
      const stage=this.root.querySelector('.parallax-stage');
      if(stage){const distance=this.reduced.matches||this.narrow.matches?0:Math.max(-28,Math.min(28,(innerHeight/2-stage.getBoundingClientRect().top-stage.offsetHeight/2)*.06));stage.querySelector('.art').style.transform='translateY('+distance+'px)';stage.querySelector('.floating').style.transform='translateY('+(-distance*.4)+'px)';}
    }

  }

  customElements.define(definition.id, OriginalMotion);
})();
