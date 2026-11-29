import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ico, SearchBar} from './flat';
import {C, CX, FONT, Headline, Reveal, SAFE, Scene, Sfx, clamp, ease, sceneLen, soft, wf} from './lib';
import meta from '../public/3d/meta.json';

type P = {sc: Scene};
const win = (f: number, a: number, b = 1e9, d = 8) => Math.min(ease(f, a, a + d), 1 - ease(f, b - d, b));

/**
 * Elemento 3D renderizado no Blender (PNG transparente), com movimento sutil e contínuo:
 * flutua, oscila levemente e "respira", para parecer um objeto físico na cena.
 */
const Sprite: React.FC<{name: string; x: number; y: number; w: number; at?: number; ph?: number; amp?: number; tilt?: number; glow?: number; style?: React.CSSProperties; from?: 'up' | 'down' | 'left' | 'right' | 'pop'}> = ({
  name, x, y, w, at = 0, ph = 0, amp = 10, tilt = 2, glow = 0, style, from = 'pop',
}) => {
  const f = useCurrentFrame();
  const t = soft(f, at, 16, 110);
  if (f < at) return null;
  const fy = Math.sin((f + ph * 30) / 28) * amp;
  const rot = Math.sin((f + ph * 30) / 40) * tilt;
  const d = 1 - t;
  const enter = {up: `translateY(${d * 160}px)`, down: `translateY(${-d * 160}px)`, left: `translateX(${-d * 220}px)`, right: `translateX(${d * 220}px)`, pop: `scale(${0.6 + 0.4 * t})`}[from];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, t * 1.6), transform: `${enter} translateY(${fy}px) rotate(${rot}deg)`, ...style}}>
      <Img src={staticFile(`3d/${name}.png`)} style={{width: '100%', display: 'block',
        filter: `drop-shadow(0 30px 30px rgba(0,0,0,.45))${glow ? ` drop-shadow(0 0 ${30 * glow}px rgba(245,185,66,${0.6 * glow}))` : ''}`}} />
    </div>
  );
};

const Chip: React.FC<{children: React.ReactNode; tone?: 'amber' | 'sky' | 'white'; size?: number}> = ({children, tone = 'amber', size = 30}) => {
  const t = {amber: {background: C.amber, color: C.navy}, sky: {background: C.sky, color: C.navy}, white: {background: C.white, color: C.navy}}[tone];
  return <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: FONT, fontWeight: 900, fontSize: size, padding: `${size * 0.35}px ${size * 0.7}px`, borderRadius: 999, boxShadow: '0 12px 30px rgba(0,0,0,.35)', whiteSpace: 'nowrap', ...t}}>{children}</div>;
};
const Abs: React.FC<{x: number; y: number; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, children, style}) => <div style={{position: 'absolute', left: x, top: y, ...style}}>{children}</div>;

/** Cartão de alerta genérico (sempre com etiqueta ILUSTRAÇÃO) com o sino 3D */
const AlertCard: React.FC<{w?: number}> = ({w = 420}) => (
  <div style={{width: w, borderRadius: 26, background: C.white, padding: '20px 22px', boxShadow: '0 24px 50px rgba(0,0,0,.45)', fontFamily: FONT, position: 'relative'}}>
    <div style={{position: 'absolute', top: -18, right: 16}}><Chip tone="sky" size={18}>ILUSTRAÇÃO</Chip></div>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <Img src={staticFile('3d/bell.png')} style={{width: 64}} />
      <div style={{fontSize: 26, fontWeight: 900, color: C.navy, letterSpacing: '.06em'}}>ALERTA</div>
    </div>
    {[0.95, 0.7].map((x, i) => <div key={i} style={{height: 12, width: `${x * 100}%`, borderRadius: 6, background: '#C4D3E4', marginTop: i ? 10 : 14, filter: 'blur(1.5px)'}} />)}
  </div>
);

/** Peça 3D lisa com um ícone/número "impresso" por cima */
const PrintedTile: React.FC<{tile: string; size: number; children: React.ReactNode}> = ({tile, size, children}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <Img src={staticFile(`3d/${tile}.png`)} style={{width: size, height: size, filter: 'drop-shadow(0 18px 20px rgba(0,0,0,.45))'}} />
    <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center'}}>{children}</div>
  </div>
);

// ------------------------------------------------------------------ celular 3D com tela

const PH = meta.phone;
/** Celular 3D (renderizado) com o conteúdo da tela desenhado por cima, mais um reflexo de vidro */
const Phone3D: React.FC<{x: number; y: number; w: number; children?: React.ReactNode; glow?: number; float?: boolean}> = ({x, y, w, children, glow = 0, float = true}) => {
  const f = useCurrentFrame();
  const k = w / PH.w;
  const s = PH.screen;
  const fy = float ? Math.sin(f / 32) * 6 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y + fy, width: w, height: PH.h * k}}>
      <Img src={staticFile('3d/phone.png')} style={{position: 'absolute', inset: 0, width: '100%', filter: `drop-shadow(0 40px 40px rgba(0,0,0,.5))${glow ? ` drop-shadow(0 0 ${50 * glow}px rgba(124,196,242,${0.5 * glow}))` : ''}`}} />
      <div style={{position: 'absolute', left: s.x * k, top: s.y * k, width: s.w * k, height: s.h * k, borderRadius: s.r * k, overflow: 'hidden', background: '#123257'}}>
        {children}
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(155deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,0) 35%)', pointerEvents: 'none'}} />
      </div>
    </div>
  );
};

const TapPulse: React.FC<{x: number; y: number; at: number}> = ({x, y, at}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = ((f - at) % 30) / 30;
  return (
    <>
      <div style={{position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 34, background: 'rgba(245,185,66,.35)', border: `4px solid ${C.amber}`}} />
      <div style={{position: 'absolute', left: x - 34 - 40 * t, top: y - 34 - 40 * t, width: 68 + 80 * t, height: 68 + 80 * t, borderRadius: '50%', border: `4px solid ${C.amber}`, opacity: 1 - t}} />
    </>
  );
};

// ================================================================== CENA 1 · gancho

export const S1: React.FC<P> = ({sc}) => {
  const f = useCurrentFrame();
  const alerta = wf(sc, 'alerta');
  const ajuda = wf(sc, 'ajuda');
  const mas = wf(sc, 'mas');
  const ativar = wf(sc, 'ativar');
  return (
    <AbsoluteFill>
      <Headline at={0} size={56}>ESSE ALERTA SÓ FUNCIONA<br /><span style={{color: C.amber}}>SE VOCÊ ATIVAR</span></Headline>
      <Sprite name="shield" x={CX - 290} y={560} w={580} at={ajuda - 6} amp={6} glow={0.3 + 0.7 * ease(f, ativar, ativar + 12)} />
      <Phone3D x={CX - 165} y={600} w={330} glow={ease(f, alerta, alerta + 10)}>
        <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center'}}>
          <Img src={staticFile('3d/bell.png')} style={{width: 230, opacity: f >= alerta ? 1 : 0.25, transform: `rotate(${f >= alerta ? Math.sin(f / 4) * 10 * Math.max(0, Math.sin(f / 26)) : 0}deg)`, transformOrigin: '50% 15%',
            filter: f >= alerta ? `drop-shadow(0 0 30px ${C.amber})` : 'grayscale(1) brightness(.6)'}} />
        </div>
      </Phone3D>
      <Sprite name="delegado_point" x={-10} y={820} w={330} at={mas - 6} from="left" amp={5} />
      <Sfx at={alerta} name="ding" volume={0.1} />
    </AbsoluteFill>
  );
};

// ================================================================== CENA 2 · apresentação

export const S2: React.FC<P> = () => (
  <AbsoluteFill>
    <Headline at={2} size={54}>DELEGADO JORGE FIGUEIREDO<div style={{fontSize: 36, fontWeight: 800, color: C.amber, marginTop: 12}}>POLÍCIA CIVIL DA BAHIA</div></Headline>
    <Sprite name="delegado_wave" x={20} y={560} w={560} at={0} from="left" amp={6} tilt={1.5} />
    <Sprite name="shield" x={540} y={700} w={380} at={8} ph={1} glow={0.7} />
  </AbsoluteFill>
);

// ================================================================== CENA 3 · como funciona

export const S3: React.FC<P> = ({sc}) => {
  const f = useCurrentFrame();
  const pesq = wf(sc, 'pesquisar');
  const auto = wf(sc, 'automutilacao');
  const conv = wf(sc, 'conversa');
  const risco = wf(sc, 'risco');
  const brasil = wf(sc, 'brasil');
  const aEnd = auto + 14;
  const bars = [pesq, wf(sc, 'varias'), wf(sc, 'pouco'), wf(sc, 'termos')];
  const magX = interpolate(f, [pesq, auto], [0, 260], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: win(f, 0, aEnd + 20)}}>
        <Headline at={pesq} size={64}>BUSCAS <span style={{color: C.amber}}>REPETIDAS</span></Headline>
        <Sprite name="teen_back" x={-20} y={720} w={420} at={0} from="left" amp={4} tilt={1} />
        {bars.map((at, i) => (
          <Abs key={i} x={400} y={580 + i * 110} style={{opacity: ease(f, at, at + 8), transform: `translateX(${ease(f, at, at + 10, 40, 0)}px)`, filter: 'drop-shadow(0 16px 20px rgba(0,0,0,.45))'}}>
            <SearchBar w={500} blurW={0.55 + 0.1 * (i % 3)} />
          </Abs>
        ))}
        <Sprite name="magnifier" x={560 + magX} y={470} w={220} at={pesq} amp={12} tilt={6} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: win(f, aEnd, conv - 4)}}>
        <Headline at={aEnd} size={58}>O RESPONSÁVEL<br /><span style={{color: C.amber}}>RECEBE UM ALERTA</span></Headline>
        <Phone3D x={CX - 170} y={590} w={340} glow={1}>
          <div style={{position: 'absolute', top: 110, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - soft(f, aEnd + 6)) * -90}px)`, opacity: soft(f, aEnd + 6)}}><AlertCard w={250} /></div>
        </Phone3D>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: win(f, conv - 4)}}>
        <Headline at={conv - 4} size={64}>CONVERSAS <span style={{color: C.amber}}>COM A IA</span></Headline>
        <Sprite name="bubble_sky" x={330} y={560} w={540} at={conv} from="right" ph={0.5} />
        <Sprite name="bubble_white" x={40} y={740} w={520} at={conv + 12} from="left" ph={1.2} />
        <Sprite name="ai" x={580} y={760} w={300} at={conv + 8} ph={2} tilt={4} />
        <Abs x={CX - 210} y={1000} style={{opacity: soft(f, risco), transform: `scale(${0.85 + 0.15 * soft(f, risco)})`}}><AlertCard w={420} /></Abs>
        <Abs x={CX - 230} y={1180} style={{opacity: ease(f, brasil - 4, brasil + 6)}}><Chip>✓ JÁ FUNCIONA NO BRASIL</Chip></Abs>
      </AbsoluteFill>
      <Sfx at={aEnd + 6} name="ding" volume={0.08} /><Sfx at={risco} name="ding" volume={0.08} />
    </AbsoluteFill>
  );
};

// ================================================================== CENA 4 · privacidade e canais

const CHANNELS = [{k: 'aplicativo', icon: 'app', label: 'App'}, {k: 'email', icon: 'mail', label: 'E-mail'}, {k: 'sms', icon: 'sms', label: 'SMS'}, {k: 'whatsapp', icon: 'chat', label: 'WhatsApp'}];

export const S4: React.FC<P> = ({sc}) => {
  const f = useCurrentFrame();
  const nao = wf(sc, 'nao');
  const msg = wf(sc, 'mensagens');
  const rec = wf(sc, 'recebe');
  const alerta = wf(sc, 'alerta');
  const cont = wf(sc, 'contatos');
  const close = ease(f, nao, msg + 6);
  const lockT = soft(f, msg + 2, 12, 140);
  const shrink = ease(f, rec - 4, rec + 14);
  return (
    <AbsoluteFill>
      <Headline at={wf(sc, 'voce')} size={60}>VOCÊ <span style={{color: C.amber}}>NÃO LÊ</span><br />AS MENSAGENS</Headline>
      {/* balões 3D se fecham e o cadeado 3D encaixa por cima */}
      <div style={{position: 'absolute', inset: 0, transform: `translate(${-260 * shrink}px, ${-120 * shrink}px) scale(${1 - 0.5 * shrink})`, transformOrigin: `${CX}px 800px`}}>
        <Sprite name="bubble_white" x={CX - 300 - 60 * (1 - close)} y={600 + 40 * (1 - close)} w={440} at={0} ph={0.3} />
        <Sprite name="bubble_sky" x={CX - 140 + 60 * (1 - close)} y={760 - 40 * (1 - close)} w={440} at={4} ph={1} />
        {f >= msg + 2 && <Abs x={CX - 130} y={interpolate(lockT, [0, 1], [420, 660])} style={{opacity: Math.min(1, lockT * 2)}}>
          <Img src={staticFile('3d/lock.png')} style={{width: 260, filter: 'drop-shadow(0 30px 30px rgba(0,0,0,.5)) drop-shadow(0 0 24px rgba(245,185,66,.45))'}} />
        </Abs>}
      </div>
      <Abs x={CX - 40} y={580} style={{opacity: ease(f, alerta, alerta + 8), transform: `scale(${0.9 + 0.1 * soft(f, alerta)})`}}><AlertCard w={410} /></Abs>
      <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: 870, display: 'flex', justifyContent: 'center', gap: 14}}>
        {CHANNELS.map((c, i) => {
          const at = wf(sc, c.k);
          const t = soft(f, at);
          return (
            <div key={c.k} style={{width: 200, textAlign: 'center', opacity: Math.min(1, t * 1.5), transform: `translateY(${(1 - t) * 40 + Math.sin((f + i * 20) / 24) * 5}px)`, fontFamily: FONT}}>
              <div style={{margin: '0 auto', width: 180}}><PrintedTile tile="tile_navy" size={180}><Ico name={c.icon} size={84} color={C.white} stroke={1.9} /></PrintedTile></div>
              <div style={{fontSize: 30, fontWeight: 800, color: C.white, marginTop: 6, textShadow: '0 3px 10px rgba(0,0,0,.6)'}}>{c.label}</div>
            </div>
          );
        })}
      </div>
      <Abs x={CX - 260} y={1170} style={{opacity: ease(f, cont, cont + 8)}}><Chip>✓ CONTATOS ATUALIZADOS</Chip></Abs>
    </AbsoluteFill>
  );
};

// ================================================================== CENA 5 · autoridade legal

export const S5: React.FC<P> = ({sc}) => {
  const f = useCurrentFrame();
  const eca = wf(sc, 'eca');
  const vamos = wf(sc, 'vamos');
  return (
    <AbsoluteFill>
      <Headline at={eca} size={64}>ECA DIGITAL<div style={{fontSize: 44, color: C.amber, marginTop: 10}}>LEI 15.211/2025</div></Headline>
      <Sprite name="scale" x={20} y={600} w={520} at={0} from="left" amp={6} tilt={1} />
      <Sprite name="lawdoc" x={530} y={640} w={380} at={6} from="right" ph={1} />
      <Abs x={CX - 150} y={1170} style={{opacity: ease(f, vamos, vamos + 8)}}><Chip tone="sky">VAMOS LÁ →</Chip></Abs>
    </AbsoluteFill>
  );
};

// ================================================================== CENA 6 · passo a passo

const PW = 400, PX = CX - PW / 2, PY = 470;
const k = PW / PH.w;
const SX = PX + PH.screen.x * k, SY = PY + PH.screen.y * k, SW = PH.screen.w * k, SH = PH.screen.h * k; // tela em coordenadas do quadro

const StepHead: React.FC<{n: number; label: React.ReactNode; at: number}> = ({n, label, at}) => {
  const f = useCurrentFrame();
  const b = soft(f, 0, 14, 160);
  return (
    <div style={{position: 'absolute', left: SAFE.left - 10, width: SAFE.right - SAFE.left + 10, top: 285, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT}}>
      <div style={{transform: `scale(${b}) rotate(${(1 - b) * -40}deg)`, flex: 'none'}}>
        <PrintedTile tile="tile_amber" size={160}><div style={{fontSize: 86, fontWeight: 900, color: C.navy, marginTop: -6}}>{n}</div></PrintedTile>
      </div>
      <Reveal at={at} dx={30} dy={0}><div style={{fontSize: 50, fontWeight: 900, color: C.white, lineHeight: 1.1, textShadow: '0 4px 16px rgba(0,0,0,.6)'}}>{label}</div></Reveal>
    </div>
  );
};

const Row: React.FC<{hl?: number; text?: string; icon?: string}> = ({hl = 0, text, icon = 'user'}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 14, background: hl ? `rgba(245,185,66,${0.25 * hl})` : 'transparent', border: `3px solid rgba(245,185,66,${hl})`, marginTop: 8}}>
    <div style={{width: 38, height: 38, borderRadius: 12, background: '#24507F', display: 'grid', placeItems: 'center'}}><Ico name={icon} size={24} color={C.skySoft} /></div>
    {text ? <div style={{fontFamily: FONT, fontSize: 23, fontWeight: 800, color: C.white}}>{text}</div> : <div style={{height: 14, width: '60%', borderRadius: 7, background: '#2E5C8F'}} />}
  </div>
);
const TopBar: React.FC<{menu?: boolean}> = ({menu}) => (
  <div style={{display: 'flex', alignItems: 'center', padding: '40px 16px 8px'}}>
    <div style={{height: 16, width: 110, borderRadius: 8, background: '#2E5C8F'}} />
    {menu && <div style={{marginLeft: 'auto'}}><Ico name="menu" size={38} color={C.white} stroke={2.4} /></div>}
  </div>
);

export const P1: React.FC<P> = ({sc}) => {
  const f = useCurrentFrame();
  const per = wf(sc, 'perfil');
  return (
    <AbsoluteFill>
      <StepHead n={1} label="PERFIL" at={per} />
      <Phone3D x={PX} y={PY} w={PW} float={false}>
        <TopBar />
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: 12}}>{Array.from({length: 4}).map((_, i) => <div key={i} style={{height: 160, borderRadius: 14, background: '#24507F'}} />)}</div>
        <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 86, background: '#0F2A4C', display: 'flex', justifyContent: 'space-around', alignItems: 'center'}}>
          {['home', 'search', 'plus', 'play'].map((n) => <Ico key={n} name={n} size={32} color={C.skySoft} />)}
          <div style={{width: 42, height: 42, borderRadius: 21, background: C.skySoft, border: `3px solid ${f >= per ? C.amber : C.skySoft}`}} />
        </div>
      </Phone3D>
      <TapPulse x={SX + SW - 46} y={SY + SH - 43} at={per} />
      <Sfx at={per} name="tick" volume={0.1} />
    </AbsoluteFill>
  );
};

export const P2: React.FC<P> = ({sc}) => {
  const tres = wf(sc, 'tres');
  return (
    <AbsoluteFill>
      <StepHead n={2} label={<>MENU ☰<div style={{fontSize: 30, fontWeight: 700, color: C.amber, marginTop: 6}}>(canto superior direito)</div></>} at={tres} />
      <Phone3D x={PX} y={PY} w={PW} float={false}>
        <TopBar menu />
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 18px'}}>
          <div style={{width: 100, height: 100, borderRadius: 50, background: C.skySoft}} />
          <div style={{flex: 1}}>{[0.9, 0.6].map((x, i) => <div key={i} style={{height: 14, width: `${x * 100}%`, borderRadius: 7, background: '#2E5C8F', marginTop: i ? 12 : 0}} />)}</div>
        </div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, padding: 10}}>{Array.from({length: 9}).map((_, i) => <div key={i} style={{height: 96, background: '#24507F', borderRadius: 6}} />)}</div>
      </Phone3D>
      <TapPulse x={SX + SW - 34} y={SY + 60} at={tres} />
      <Sfx at={tres} name="tick" volume={0.1} />
    </AbsoluteFill>
  );
};

export const P3: React.FC<P> = ({sc}) => {
  const f = useCurrentFrame();
  const fam = wf(sc, 'familias');
  const sup = wf(sc, 'supervisao');
  const slide = ease(f, sup - 8, sup + 4);
  return (
    <AbsoluteFill>
      <StepHead n={3} label={<>PARA FAMÍLIAS ›<br />SUPERVISÃO</>} at={fam} />
      <Phone3D x={PX} y={PY} w={PW} float={false}>
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${-SW * slide}px)`}}>
          <TopBar /><div style={{padding: 10}}><Row /><Row /><Row hl={ease(f, fam - 4, fam + 6)} text="Para famílias" /><Row /><Row /><Row /></div>
        </div>
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${SW * (1 - slide)}px)`}}>
          <TopBar /><div style={{padding: 10}}><Row hl={ease(f, sup, sup + 8)} text="Supervisão" icon="check" /><Row /><Row /></div>
        </div>
      </Phone3D>
      <TapPulse x={SX + 110} y={SY + (slide > 0.5 ? 92 : 250)} at={fam} />
    </AbsoluteFill>
  );
};

export const P4: React.FC<P> = ({sc}) => {
  const f = useCurrentFrame();
  const criar = wf(sc, 'criar');
  const esc = wf(sc, 'escolha');
  const seg = wf(sc, 'seguir');
  const list = ease(f, esc - 4, esc + 8);
  return (
    <AbsoluteFill>
      <StepHead n={4} label="CRIAR CONVITE" at={criar} />
      <Phone3D x={PX} y={PY} w={PW} float={false}>
        <TopBar />
        <div style={{padding: '20px 20px', opacity: 1 - list}}>
          <div style={{display: 'grid', placeItems: 'center', marginTop: 30}}><Img src={staticFile('3d/shield.png')} style={{width: 180}} /></div>
          <div style={{marginTop: 30, height: 70, borderRadius: 35, background: C.amber, display: 'grid', placeItems: 'center', fontFamily: FONT, fontSize: 27, fontWeight: 900, color: C.navy, transform: `scale(${f >= criar && f < criar + 8 ? 0.95 : 1})`}}>Criar convite</div>
        </div>
        <div style={{position: 'absolute', top: 84, left: 10, right: 10, opacity: list}}>
          <Row /><Row hl={ease(f, esc + 6, esc + 16)} text="Conta do seu filho" /><Row />
          {f >= seg && <div style={{marginTop: 16, display: 'flex', justifyContent: 'center', opacity: ease(f, seg, seg + 8)}}><Chip tone="sky" size={20}>✓ VOCÊ SEGUE ESSA CONTA</Chip></div>}
        </div>
      </Phone3D>
      {f < esc - 2 && <TapPulse x={CX} y={SY + 395} at={criar} />}
      {f >= esc + 6 && <TapPulse x={SX + 110} y={SY + 168} at={esc + 6} />}
    </AbsoluteFill>
  );
};

export const P5: React.FC<P> = ({sc}) => {
  const f = useCurrentFrame();
  const sup = wf(sc, 'supervisionada');
  const pend = wf(sc, 'pendente');
  const ok = soft(f, sup);
  return (
    <AbsoluteFill>
      <StepHead n={5} label={<>CONTA<br />SUPERVISIONADA ✓</>} at={sup} />
      <Phone3D x={PX} y={PY} w={PW} float={false} glow={ok}>
        <TopBar />
        <div style={{padding: 12}}>
          <Row hl={ok} text="Conta do seu filho" />
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 14, opacity: ok, transform: `scale(${0.8 + 0.2 * ok})`}}><Chip size={21}>✓ SUPERVISIONADA</Chip></div>
        </div>
      </Phone3D>
      {/* o escudo 3D se acende */}
      <Sprite name="shield" x={CX - 150} y={SY + 260} w={300} at={0} amp={6} glow={0.2 + 1.1 * ok} style={{filter: `brightness(${0.55 + 0.45 * ok})`}} />
      <Abs x={CX - 300} y={1165} style={{opacity: ease(f, pend, pend + 8)}}><Chip tone="white" size={26}>PENDENTE? PEÇA PARA ELE ACEITAR</Chip></Abs>
      <Sfx at={sup} name="success" volume={0.14} />
    </AbsoluteFill>
  );
};

// ================================================================== CENA 7 · aviso

export const S7: React.FC<P> = () => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: SAFE.left + 30, width: SAFE.right - SAFE.left - 60, top: 640, textAlign: 'center', fontFamily: FONT}}>
      <Reveal at={0}><div style={{display: 'flex', justifyContent: 'center'}}><PrintedTile tile="tile_white" size={170}><Ico name="info" size={92} color={C.navy} stroke={2} /></PrintedTile></div></Reveal>
      <Reveal at={4}><div style={{fontSize: 42, fontWeight: 800, color: C.white, lineHeight: 1.3, marginTop: 30, textShadow: '0 4px 16px rgba(0,0,0,.7)'}}>Os nomes dos menus podem variar conforme a versão do app.</div></Reveal>
    </div>
  </AbsoluteFill>
);

// ================================================================== CENA 8 · se chegar um alerta (sala 3D)

export const S8: React.FC<P> = ({sc}) => {
  const f = useCurrentFrame();
  const len = sceneLen(sc);
  const diag = wf(sc, 'diagnostico');
  const ligue = wf(sc, 'ligue');
  const conv = wf(sc, 'conversar');
  const cvv = soft(f, ligue - 4);
  const z = interpolate(f, [0, len], [1.0, 1.1], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img src={staticFile('3d/bg_living.png')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`, transformOrigin: '50% 55%'}} />
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,15,30,.65) 0%, rgba(5,15,30,0) 35%, rgba(5,15,30,0) 62%, rgba(5,15,30,.65) 100%)'}} />
      </AbsoluteFill>
      {/* coração brilhando entre os dois */}
      <Sprite name="heart" x={CX - 70} y={720} w={140} at={6} amp={10} tilt={4} glow={0.6 + 0.6 * ease(f, conv, conv + 14)} />
      <div style={{opacity: win(f, diag - 4, ligue - 2)}}><Headline at={diag - 4} size={64}>NÃO É <span style={{color: C.amber}}>DIAGNÓSTICO</span></Headline></div>
      <div style={{position: 'absolute', left: SAFE.left + 20, width: SAFE.right - SAFE.left - 40, top: 290, opacity: Math.min(1, cvv * 1.5), transform: `translateY(${(1 - cvv) * 30}px)`}}>
        <div style={{background: C.white, borderRadius: 28, padding: '24px 30px', textAlign: 'center', fontFamily: FONT, boxShadow: '0 24px 60px rgba(0,0,0,.5)', borderBottom: `10px solid ${C.amber}`}}>
          <div style={{fontSize: 80, fontWeight: 900, color: C.navy, lineHeight: 1}}>CVV – 188</div>
          <div style={{fontSize: 40, fontWeight: 700, color: C.navy3, marginTop: 12}}>gratuito, 24 horas</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ================================================================== CENA 9 · encerramento

export const S9: React.FC<P> = ({sc}) => {
  const f = useCurrentFrame();
  const salve = wf(sc, 'salve');
  const mande = wf(sc, 'mande');
  const beats = ['CONVERSE.', 'ESCUTE.', 'ACOLHA.'];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: 285, textAlign: 'center', fontFamily: FONT}}>
        {beats.map((b, i) => <Reveal key={b} at={i * 14}><div style={{fontSize: 60, fontWeight: 900, lineHeight: 1.12, color: i === 2 ? C.amber : C.white, textShadow: '0 4px 16px rgba(0,0,0,.6)'}}>{b}</div></Reveal>)}
      </div>
      <Sprite name="delegado_wave" x={10} y={600} w={500} at={6} from="left" amp={6} tilt={1.5} />
      <Sprite name="shield" x={540} y={640} w={340} at={10} ph={1} glow={0.9} />
      <div style={{position: 'absolute', left: 560, top: 1030, display: 'flex', gap: 20}}>
        {[['bookmark', salve], ['send', mande]].map(([ic, at]) => (
          <Reveal key={ic as string} at={at as number}><PrintedTile tile="tile_navy" size={150}><Ico name={ic as string} size={70} color={C.amber} stroke={2} /></PrintedTile></Reveal>
        ))}
      </div>
      <Abs x={CX - 270} y={1190} style={{opacity: ease(f, mande + 6, mande + 16)}}>
        <div style={{width: 540, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 900, color: C.white, textShadow: '0 4px 16px rgba(0,0,0,.7)'}}>@delegadojorgefigueiredo</div>
      </Abs>
    </AbsoluteFill>
  );
};

export const SCENES: Record<string, React.FC<P>> = {s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, p1: P1, p2: P2, p3: P3, p4: P4, p5: P5, s7: S7, s8: S8, s9: S9};
