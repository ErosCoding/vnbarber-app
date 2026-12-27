import React from "react";
import { AbsoluteFill, Img, Sequence, useCurrentFrame } from "remotion";
import { C, anton, img } from "./theme";
import { Caption, Phone, Pill, Pole, Scene, Words, ease, useSpring } from "./ui";

export const FPS = 30;
const S = [
  { id: "intro", d: 120 },
  { id: "hoje", d: 150 },
  { id: "site", d: 210 },
  { id: "agenda", d: 300 },
  { id: "instala", d: 210 },
  { id: "pix", d: 180 },
  { id: "ia", d: 270 },
  { id: "painel", d: 270 },
  { id: "fim", d: 210 },
];
export const TOTAL = S.reduce((a, s) => a + s.d, 0);
const at = (id: string) => S.slice(0, S.findIndex((s) => s.id === id)).reduce((a, s) => a + s.d, 0);
const dur = (id: string) => S.find((s) => s.id === id)!.d;

/* 1. Abertura */
const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const s = useSpring(4, 12);
  return (
    <Scene dur={dur("intro")}>
      <AbsoluteFill style={{ opacity: 0.35 }}>
        <Img src={img("images/interior-1.webp")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.15 - f / 1200})` }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,11,11,.4), #0b0b0b 80%)" }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 40 }}>
        <Img src={img("images/logo-simbolo.webp")} style={{ width: 340, height: 340, borderRadius: 999, transform: `scale(${s}) rotate(${(1 - s) * -90}deg)` }} />
        <Words text="VN Barber" delay={14} size={170} accentFrom={1} style={{ textAlign: "center" }} />
        <div style={{ fontSize: 48, color: C.mute, opacity: ease(f, 36, 56) }}>Uma proposta para a sua barbearia</div>
      </AbsoluteFill>
    </Scene>
  );
};

/* 2. Como é hoje */
const Hoje: React.FC = () => {
  const f = useCurrentFrame();
  const itens = ["Horário marcado na mão pelo WhatsApp", "Cliente que esquece e falta", "Cliente que some e ninguém percebe", "Plano Gold vendido só na conversa"];
  return (
    <Scene dur={dur("hoje")}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 260 }}>
        <div style={{ fontSize: 44, fontWeight: 700, color: C.y, opacity: ease(f, 0, 12) }}>Hoje</div>
        <Words text="Muito tempo no celular" delay={4} size={130} />
        <div style={{ marginTop: 80, display: "grid", gap: 30 }}>
          {itens.map((t, i) => {
            const k = ease(f, 40 + i * 14, 58 + i * 14);
            return (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 50, fontWeight: 600, opacity: k, transform: `translateX(${(1 - k) * -80}px)` }}>
                <span style={{ flex: "none", width: 64, height: 64, borderRadius: 99, background: "#2a0d0d", color: "#ff6b6b", display: "grid", placeItems: "center", fontSize: 40, fontWeight: 800 }}>×</span>
                {t}
              </div>
            );
          })}
        </div>
      </div>
    </Scene>
  );
};

/* Janela de navegador com a tela real do site. */
const Browser: React.FC<{ src: string; url: string; top: number; delay?: number; zoom?: number }> = ({ src, url, top, delay = 0, zoom = 0 }) => {
  const f = useCurrentFrame();
  const s = useSpring(delay, 18);
  const chars = Math.round(ease(f, delay + 8, delay + 34, 0, url.length));
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top, borderRadius: 34, overflow: "hidden", background: "#1b1b1b", boxShadow: "0 60px 140px -40px rgba(255,200,0,.35), 0 0 0 3px #333", transform: `translateY(${(1 - s) * 500}px) scale(${0.9 + s * 0.1})`, opacity: s }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "22px 26px", background: "#232323" }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 22, height: 22, borderRadius: 99, background: c }} />)}
        <div style={{ marginLeft: 18, flex: 1, background: "#111", borderRadius: 99, padding: "12px 26px", fontSize: 30, color: C.mute }}>{url.slice(0, chars)}<span style={{ opacity: f % 30 < 15 ? 1 : 0 }}>|</span></div>
      </div>
      <div style={{ position: "relative", width: "100%", aspectRatio: "1374 / 868", overflow: "hidden" }}>
        <Img src={img(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: "30% 40%", transform: `scale(${1 + zoom * ease(f, delay + 40, delay + 200)})`, opacity: ease(f, delay + 30, delay + 44) }} />
      </div>
    </div>
  );
};

const Itens: React.FC<{ itens: string[]; top: number; start: number }> = ({ itens, top, start }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top, display: "grid", gap: 28 }}>
      {itens.map((t, i) => {
        const k = ease(f, start + i * 12, start + 18 + i * 12);
        return (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 26, fontSize: 48, fontWeight: 700, opacity: k, transform: `translateX(${(1 - k) * -70}px)` }}>
            <span style={{ flex: "none", width: 60, height: 60, borderRadius: 99, background: C.y, color: "#000", display: "grid", placeItems: "center", fontSize: 34, fontWeight: 900 }}>✓</span>{t}
          </div>
        );
      })}
    </div>
  );
};

/* 3. Site novo, já no ar */
const Site: React.FC = () => (
  <Scene dur={dur("site")}>
    <Caption kicker="1. Site novo" title="Já está no ar" />
    <Browser src="images/telas/site-hero-desk.jpg" url="vnbarber-site.vercel.app" top={470} delay={6} zoom={0.12} />
    <Itens top={1200} start={70} itens={["Agendar em 1 minuto, sem cadastro", "Fotos reais, preços e barbeiros", "Feito pro Google de BH", "Celular e computador"]} />
  </Scene>
);

/* 4. App de verdade: telas reais, com os toques */
const Toque: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + 24) return null;
  const k = ease(f, at, at + 24);
  return <div style={{ position: "absolute", left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: 999, border: "8px solid rgba(255,200,0,.9)", background: "rgba(255,200,0,.25)", transform: `scale(${0.4 + k * 0.9})`, opacity: 1 - k }} />;
};

const Agenda: React.FC = () => {
  const f = useCurrentFrame();
  const k = 756 / 486; // escala das telas capturadas no celular
  const telas = [
    { src: "images/telas/app-home.jpg", de: 0, ate: 100 },
    { src: "images/telas/app-dia.jpg", de: 100, ate: 200 },
    { src: "images/telas/app-pronto.jpg", de: 200, ate: 400 },
  ];
  const legenda = f < 100 ? "Abre o app e escolhe o serviço" : f < 200 ? "Escolhe o dia e o horário" : "Pronto: salvo e confirmado no WhatsApp";
  return (
    <Scene dur={dur("agenda")}>
      <Caption kicker="2. App da VN" title="Marca em 4 toques" />
      <Phone delay={6} top={480}>
        {telas.map((t) => {
          const o = Math.min(ease(f, t.de, t.de + 10), ease(f, t.ate, t.ate + 10, 1, 0));
          const y = (1 - ease(f, t.de, t.de + 14)) * 40;
          return <Img key={t.src} src={img(t.src)} style={{ position: "absolute", left: 0, top: 0, width: 756, height: 980 * k, objectFit: "cover", opacity: t.de === 0 ? Math.min(1, ease(f, t.ate, t.ate + 10, 1, 0)) : o, transform: `translateY(${y}px)` }} />;
        })}
        <Toque x={240 * k} y={510 * k} at={70} />
        <Toque x={418 * k} y={440 * k} at={160} />
        <Toque x={405 * k} y={937 * k} at={182} />
      </Phone>
      <div key={legenda} style={{ position: "absolute", left: 80, right: 80, top: 380, fontSize: 40, fontWeight: 700, color: C.mute }}>{legenda}</div>
    </Scene>
  );
};

/* 5. Site oferece o app: fixar na tela inicial */
const Instala: React.FC = () => {
  const f = useCurrentFrame();
  const s = useSpring(110, 10);
  const apps = ["#3b82f6", "#ef4444", "#22c55e", "#a855f7", "#f97316", "#06b6d4", "#eab308"];
  return (
    <Scene dur={dur("instala")}>
      <Caption kicker="3. Sem loja de apps" title="O site oferece o app" />
      <Browser src="images/telas/site-app-desk.jpg" url="vnbarber-site.vercel.app/#app" top={470} delay={4} />
      <div style={{ position: "absolute", left: 140, right: 140, top: 1180, borderRadius: 60, padding: 50, background: "linear-gradient(160deg,#2b2b2b,#141414)", border: "3px solid #333", opacity: ease(f, 80, 96), transform: `translateY(${(1 - ease(f, 80, 100)) * 80}px)` }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 40, justifyItems: "center" }}>
          {apps.map((c, i) => <div key={i} style={{ width: 150, height: 150, borderRadius: 38, background: c, opacity: 0.55 }} />)}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, transform: `scale(${s}) translateY(${(1 - s) * -200}px)` }}>
            <Img src={img("images/logo-simbolo.webp")} style={{ width: 150, height: 150, borderRadius: 38, background: "#0b0b0b", boxShadow: `0 0 0 ${4 + Math.sin(f / 6) * 3}px ${C.y}` }} />
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: 34, fontSize: 40, fontWeight: 800, opacity: ease(f, 130, 145) }}>VN Barber na tela inicial</div>
      </div>
    </Scene>
  );
};

/* 6. Pix pelo Asaas */
const Pix: React.FC = () => {
  const f = useCurrentFrame();
  const pago = f > 95;
  const k = ease(f, 95, 115);
  return (
    <Scene dur={dur("pix")}>
      <Caption kicker="4. Pagamento antecipado" title="Pix na hora com o Asaas" />
      <div style={{ position: "absolute", left: 140, right: 140, top: 700, borderRadius: 60, background: "#f5f2ea", color: "#000", padding: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 30, transform: `translateY(${(1 - ease(f, 6, 30)) * 400}px)` }}>
        <div style={{ fontSize: 40, fontWeight: 700 }}>Corte e barba · R$ 90</div>
        <div style={{ position: "relative", width: 460, height: 460 }}>
          <svg width="460" height="460" viewBox="0 0 21 21" style={{ opacity: pago ? 0.15 : 1 }}><rect width="21" height="21" fill="#fff" /><path d="M1 1h7v7H1zM13 1h7v7h-7zM1 13h7v7H1z" fill="none" stroke="#000" strokeWidth="1" /><path d="M3 3h3v3H3zM15 3h3v3h-3zM3 15h3v3H3zM10 1h1v2h-1zM9 4h2v1H9zM10 6h1v3h-1zM12 10h2v1h-2zM9 10h2v2H9zM15 10h1v3h-1zM17 11h3v1h-3zM10 13h2v2h-2zM13 14h2v1h-2zM16 15h1v3h-1zM18 14h2v2h-2zM12 17h3v1h-3zM10 18h1v2h-1zM18 18h2v2h-2z" fill="#000" /></svg>
          {pago && <div style={{ position: "absolute", inset: 60, borderRadius: 999, background: C.wa, display: "grid", placeItems: "center", transform: `scale(${k})` }}><svg width="200" height="200" viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></div>}
        </div>
        <div style={{ fontSize: 46, fontWeight: 800, color: pago ? "#0a7c3a" : "#000" }}>{pago ? "Pago. Horário garantido." : "Aguardando o Pix..."}</div>
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, bottom: 150, fontSize: 40, color: C.mute, textAlign: "center", opacity: ease(f, 110, 130) }}>Menos falta, dinheiro antes do corte e o Plano Gold cobrado sozinho todo mês.</div>
    </Scene>
  );
};

/* 6. IA no WhatsApp */
const IA: React.FC = () => {
  const f = useCurrentFrame();
  const msgs: [boolean, string][] = [
    [true, "Tem horário amanhã de tarde pra corte e barba?"],
    [false, "Tem sim! 14:00 com Geovanne, 15:30 com Mikael ou 17:00 com Ale. Qual prefere?"],
    [true, "15:30"],
    [false, "Fechado: segunda às 15:30 com Mikael. Te lembro 2 horas antes."],
  ];
  return (
    <Scene dur={dur("ia")}>
      <Caption kicker="5. Atendimento com IA" title="Responde e marca sozinho, 24h" />
      <div style={{ position: "absolute", left: 80, right: 80, top: 620, bottom: 160, borderRadius: 50, background: "#ece5dd", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ background: "#0b5e4a", color: "#fff", padding: "34px 40px", display: "flex", alignItems: "center", gap: 24 }}>
          <Img src={img("images/logo-simbolo.webp")} style={{ width: 86, height: 86, borderRadius: 99 }} />
          <div><div style={{ fontSize: 40, fontWeight: 800 }}>VN Barber</div><div style={{ fontSize: 28, opacity: 0.85 }}>online agora</div></div>
        </div>
        <div style={{ flex: 1, padding: 36, display: "flex", flexDirection: "column", gap: 24 }}>
          {msgs.map(([me, t], i) => {
            const start = 20 + i * 48;
            const k = ease(f, start, start + 12);
            const typing = !me && f > start - 26 && f < start;
            return (
              <React.Fragment key={i}>
                {typing && <div style={{ alignSelf: "flex-start", background: "#fff", borderRadius: 28, padding: "22px 30px", fontSize: 40, color: "#666" }}>• • •</div>}
                {f >= start && (
                  <div style={{ alignSelf: me ? "flex-end" : "flex-start", maxWidth: "78%", background: me ? "#dcf8c6" : "#fff", color: "#111", borderRadius: 28, padding: "22px 30px", fontSize: 40, lineHeight: 1.3, boxShadow: "0 2px 3px rgba(0,0,0,.12)", opacity: k, transform: `translateY(${(1 - k) * 30}px) scale(${0.96 + k * 0.04})` }}>{t}</div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </Scene>
  );
};

/* 7. Painel do dono */
const Painel: React.FC = () => {
  const f = useCurrentFrame();
  const n = (to: number, a: number) => Math.round(to * ease(f, a, a + 40));
  const horas = ease(f, 150, 200, 0, 300);
  return (
    <Scene dur={dur("painel")}>
      <Caption kicker="6. Painel do dono" title="Conheça cada cliente" />
      <div style={{ position: "absolute", left: 80, right: 80, top: 640, display: "grid", gap: 30 }}>
        <div style={{ borderRadius: 44, background: C.bg2, border: `2px solid ${C.line}`, padding: 44, display: "flex", gap: 34, alignItems: "center", opacity: ease(f, 10, 25), transform: `translateY(${(1 - ease(f, 10, 30)) * 60}px)` }}>
          <div style={{ width: 150, height: 150, borderRadius: 99, background: C.y, color: "#000", fontFamily: anton, fontSize: 80, display: "grid", placeItems: "center", flex: "none" }}>R</div>
          <div><div style={{ fontFamily: anton, fontSize: 64, textTransform: "uppercase" }}>Rafael</div><div style={{ fontSize: 34, color: C.mute }}>Vem a cada 18 dias · prefere o Mikael</div></div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
          <div style={{ borderRadius: 44, background: C.y, color: "#000", padding: 40 }}>
            <div style={{ fontSize: 32, fontWeight: 700 }}>Já deixou na casa</div>
            <div style={{ fontFamily: anton, fontSize: 104 }}>R$ {n(1260, 40).toLocaleString("pt-BR")}</div>
          </div>
          <div style={{ borderRadius: 44, background: C.bg2, border: `2px solid ${C.line}`, padding: 40 }}>
            <div style={{ fontSize: 32, color: C.mute, fontWeight: 700 }}>Visitas no ano</div>
            <div style={{ fontFamily: anton, fontSize: 104 }}>{n(14, 50)}</div>
          </div>
        </div>
        <div style={{ borderRadius: 44, background: C.bg2, border: `2px solid ${C.line}`, padding: 40, opacity: ease(f, 90, 110) }}>
          <div style={{ fontSize: 34, fontWeight: 700, marginBottom: 18 }}>Sumiram há mais de 30 dias</div>
          {["Henrique · 37 dias", "Matheus · 42 dias", "Samuel · 45 dias"].map((t, i) => (
            <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderTop: `2px solid ${C.line}`, fontSize: 36, opacity: ease(f, 100 + i * 8, 112 + i * 8) }}>
              <span>{t}</span><span style={{ color: C.wa, fontWeight: 800 }}>IA chama no WhatsApp</span>
            </div>
          ))}
        </div>
        <div style={{ borderRadius: 44, border: `3px solid ${C.y}`, padding: 40, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: ease(f, 145, 160) }}>
          <div style={{ fontSize: 36, fontWeight: 700, maxWidth: 480 }}>Tempo que a IA pode poupar por semana</div>
          <div style={{ fontFamily: anton, fontSize: 110, color: C.y }}>{Math.floor(horas / 60)}h{String(Math.round(horas % 60)).padStart(2, "0")}</div>
        </div>
        <div style={{ fontSize: 26, color: C.mute, opacity: ease(f, 170, 190) }}>Exemplo: 100 agendamentos por semana, 3 minutos de conversa cada. Números ilustrativos.</div>
      </div>
    </Scene>
  );
};

/* 8. Fechamento */
const Fim: React.FC = () => {
  const f = useCurrentFrame();
  const itens = ["Site novo no ar", "App na tela do celular", "Pix e Plano Gold no Asaas", "IA no WhatsApp", "Painel de clientes"];
  return (
    <Scene dur={dur("fim")} bg={C.y}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 220, color: "#000" }}>
        <Words text="Tudo com a cara da VN Barber" size={140} color="#000" />
        <div style={{ marginTop: 70, display: "grid", gap: 26 }}>
          {itens.map((t, i) => {
            const k = ease(f, 40 + i * 10, 56 + i * 10);
            return (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 26, fontSize: 54, fontWeight: 800, opacity: k, transform: `translateX(${(1 - k) * 80}px)` }}>
                <span style={{ width: 64, height: 64, borderRadius: 99, background: "#000", color: C.y, display: "grid", placeItems: "center", fontSize: 38, flex: "none" }}>✓</span>{t}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, bottom: 150, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: ease(f, 120, 140) }}>
        <div style={{ fontFamily: anton, fontSize: 80, color: "#000" }}>BORA?</div>
        <Pole w={44} h={240} style={{ borderColor: "#000" }} />
      </div>
    </Scene>
  );
};

export const Apresentacao: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Sequence from={at("intro")} durationInFrames={dur("intro")}><Intro /></Sequence>
    <Sequence from={at("hoje")} durationInFrames={dur("hoje")}><Hoje /></Sequence>
    <Sequence from={at("site")} durationInFrames={dur("site")}><Site /></Sequence>
    <Sequence from={at("agenda")} durationInFrames={dur("agenda")}><Agenda /></Sequence>
    <Sequence from={at("instala")} durationInFrames={dur("instala")}><Instala /></Sequence>
    <Sequence from={at("pix")} durationInFrames={dur("pix")}><Pix /></Sequence>
    <Sequence from={at("ia")} durationInFrames={dur("ia")}><IA /></Sequence>
    <Sequence from={at("painel")} durationInFrames={dur("painel")}><Painel /></Sequence>
    <Sequence from={at("fim")} durationInFrames={dur("fim")}><Fim /></Sequence>
  </AbsoluteFill>
);
