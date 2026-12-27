import React from "react";
import { AbsoluteFill, Img, Sequence, useCurrentFrame } from "remotion";
import { C, anton, img } from "./theme";
import { Caption, Phone, Pill, Pole, Scene, Words, ease, useSpring } from "./ui";

export const FPS = 30;
const S = [
  { id: "intro", d: 120 },
  { id: "hoje", d: 180 },
  { id: "site", d: 270 },
  { id: "agenda", d: 300 },
  { id: "pix", d: 180 },
  { id: "ia", d: 270 },
  { id: "painel", d: 300 },
  { id: "fim", d: 240 },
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

/* 3. Site novo */
const Site: React.FC = () => {
  const f = useCurrentFrame();
  const scroll = ease(f, 120, 230, 0, -1650);
  return (
    <Scene dur={dur("site")}>
      <Caption kicker="1. Site novo" title="Bonito e feito pro celular" />
      <Phone delay={8}>
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${scroll}px)` }}>
          <div style={{ position: "relative", height: 1456 }}>
            <Img src={img("images/interior-1.webp")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.2 - f / 1400})` }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(11,11,11,.5), rgba(11,11,11,.3) 35%, #0b0b0b 85%)" }} />
            <div style={{ position: "absolute", left: 50, right: 50, top: 70, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: anton, fontSize: 52 }}>VN <span style={{ color: C.y }}>BARBER</span></div>
              <div style={{ background: C.y, color: "#000", fontWeight: 800, fontSize: 32, padding: "16px 28px", borderRadius: 99 }}>Agendar</div>
            </div>
            <div style={{ position: "absolute", left: 50, right: 50, bottom: 110 }}>
              <Pill style={{ fontSize: 28, background: "rgba(11,11,11,.7)" }}><span style={{ color: C.y }}>★★★★★</span> 5,0 no Google · 294 avaliações</Pill>
              <Words text="A barbearia com o seu estilo." delay={22} size={128} accentFrom={4} style={{ marginTop: 30 }} />
              <div style={{ marginTop: 40, background: C.y, color: "#000", fontWeight: 800, fontSize: 40, textAlign: "center", padding: "34px 0", borderRadius: 28, boxShadow: `0 0 0 ${(f % 40) / 2}px rgba(255,200,0,${0.5 - (f % 40) / 80})` }}>Agendar em 1 minuto</div>
            </div>
          </div>
          <div style={{ background: C.y, color: "#000", fontFamily: anton, fontSize: 60, padding: "26px 0", whiteSpace: "nowrap", overflow: "hidden" }}>
            <div style={{ transform: `translateX(${-f * 6}px)` }}>CORTE ✦ BARBA ✦ BARBOTERAPIA ✦ DEGRADÊ ✦ SELAGEM ✦ LUZES ✦ CORTE ✦ BARBA ✦ BARBOTERAPIA</div>
          </div>
          <div style={{ padding: 50, display: "grid", gap: 26 }}>
            {[["Corte", "R$ 50", false], ["Corte e barba", "R$ 90", true], ["Corte, barba e sobrancelha", "R$ 110", false]].map(([n, p, y]) => (
              <div key={n as string} style={{ borderRadius: 36, padding: 40, background: y ? C.y : C.bg2, color: y ? "#000" : C.ink, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div style={{ fontFamily: anton, fontSize: 58, textTransform: "uppercase", maxWidth: 380, lineHeight: 1 }}>{n}</div>
                <div style={{ fontFamily: anton, fontSize: 76 }}>{p}</div>
              </div>
            ))}
          </div>
        </div>
      </Phone>
    </Scene>
  );
};

/* 4. Agendamento */
const Agenda: React.FC = () => {
  const f = useCurrentFrame();
  const passo = f < 80 ? 0 : f < 150 ? 1 : f < 220 ? 2 : 3;
  const titulos = ["Serviço", "Barbeiro", "Dia e hora", "Confirmado"];
  const tap = (start: number) => ease(f, start, start + 6) - ease(f, start + 6, start + 14);
  return (
    <Scene dur={dur("agenda")}>
      <Caption kicker="2. App de agendamento" title="Marca em 4 toques" />
      <Phone delay={6}>
        <div style={{ padding: "60px 50px", height: "100%", display: "flex", flexDirection: "column", gap: 30 }}>
          <div style={{ fontSize: 30, color: C.mute }}>Passo {Math.min(passo + 1, 4)} de 4</div>
          <div style={{ fontFamily: anton, fontSize: 80, textTransform: "uppercase", marginTop: -20 }}>{titulos[passo]}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ height: 10, borderRadius: 9, background: i <= passo ? C.y : "#2a2a2a" }} />)}</div>
          {passo === 0 && ["Corte", "Corte e barba", "Barba", "Barboterapia"].map((n, i) => {
            const on = i === 1 && f > 50;
            return (
              <div key={n} style={{ borderRadius: 30, padding: "34px 36px", border: `3px solid ${on ? C.y : C.line}`, background: on ? "#1e1804" : C.bg2, display: "flex", justifyContent: "space-between", fontSize: 44, fontWeight: 700, transform: i === 1 ? `scale(${1 - tap(44) * 0.04})` : undefined }}>
                <span>{n}</span><span style={{ color: C.y }}>{["R$ 50", "R$ 90", "R$ 40", "R$ 50"][i]}</span>
              </div>
            );
          })}
          {passo === 1 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              {["Ale", "Geovanne", "Mikael", "Vinicius"].map((n, i) => {
                const on = i === 2 && f > 120;
                return (
                  <div key={n} style={{ borderRadius: 34, padding: 34, border: `3px solid ${on ? C.y : C.line}`, background: on ? "#1e1804" : C.bg2, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, transform: i === 2 ? `scale(${1 - tap(114) * 0.05})` : undefined }}>
                    <div style={{ width: 150, height: 150, borderRadius: 99, background: on ? C.y : "#e9e4d8", color: "#000", fontFamily: anton, fontSize: 80, display: "grid", placeItems: "center" }}>{n[0]}</div>
                    <div style={{ fontSize: 42, fontWeight: 700 }}>{n}</div>
                  </div>
                );
              })}
            </div>
          )}
          {passo === 2 && (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 12 }}>
                {["seg 29", "ter 30", "qua 31", "sex 2", "sáb 3", "seg 5"].map((d, i) => (
                  <div key={d} style={{ borderRadius: 24, padding: "20px 0", textAlign: "center", background: i === 0 ? C.y : C.bg2, color: i === 0 ? "#000" : C.ink, fontSize: 28, fontWeight: 700 }}>{d.split(" ")[0]}<div style={{ fontSize: 46 }}>{d.split(" ")[1]}</div></div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
                {["9:00", "10:30", "11:00", "13:30", "14:00", "15:30", "16:00", "17:30", "18:00"].map((h) => {
                  const on = h === "15:30" && f > 190;
                  return <div key={h} style={{ borderRadius: 22, padding: "28px 0", textAlign: "center", fontSize: 40, fontWeight: 700, background: on ? C.y : C.bg2, color: on ? "#000" : C.ink, border: `2px solid ${on ? C.y : C.line}`, transform: h === "15:30" ? `scale(${1 - tap(184) * 0.06})` : undefined }}>{h}</div>;
                })}
              </div>
            </>
          )}
          {passo === 3 && (() => {
            const k = ease(f, 222, 240);
            return (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34, marginTop: 60, textAlign: "center" }}>
                <div style={{ width: 260, height: 260, borderRadius: 999, background: C.y, display: "grid", placeItems: "center", transform: `scale(${0.5 + k * 0.5})` }}>
                  <svg width="140" height="140" viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9" fill="none" stroke="#000" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="20" strokeDashoffset={20 - k * 20} /></svg>
                </div>
                <div style={{ fontFamily: anton, fontSize: 84, textTransform: "uppercase" }}>Horário marcado</div>
                <div style={{ fontSize: 42, color: C.mute }}>Segunda, 29/12 às 15:30<br />Corte e barba com Mikael</div>
                <div style={{ fontSize: 34, background: "#0f2a18", border: `2px solid ${C.wa}`, borderRadius: 28, padding: "24px 30px", color: "#c7f5d6" }}>Confirmação e lembrete chegam no WhatsApp</div>
              </div>
            );
          })()}
        </div>
      </Phone>
    </Scene>
  );
};

/* 5. Pix pelo Asaas */
const Pix: React.FC = () => {
  const f = useCurrentFrame();
  const pago = f > 95;
  const k = ease(f, 95, 115);
  return (
    <Scene dur={dur("pix")}>
      <Caption kicker="3. Pagamento antecipado" title="Pix na hora com o Asaas" />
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
      <Caption kicker="4. Atendimento com IA" title="Responde e marca sozinho, 24h" />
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
  const horas = ease(f, 150, 200, 0, 350);
  return (
    <Scene dur={dur("painel")}>
      <Caption kicker="5. Painel do dono" title="Conheça cada cliente" />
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
        <div style={{ fontSize: 26, color: C.mute, opacity: ease(f, 170, 190) }}>Exemplo: 70 agendamentos por semana, 5 minutos de conversa cada. Números ilustrativos.</div>
      </div>
    </Scene>
  );
};

/* 8. Fechamento */
const Fim: React.FC = () => {
  const f = useCurrentFrame();
  const itens = ["Site novo", "App de agendamento", "Pix e Plano Gold no Asaas", "IA no WhatsApp", "Painel de clientes"];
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
    <Sequence from={at("pix")} durationInFrames={dur("pix")}><Pix /></Sequence>
    <Sequence from={at("ia")} durationInFrames={dur("ia")}><IA /></Sequence>
    <Sequence from={at("painel")} durationInFrames={dur("painel")}><Painel /></Sequence>
    <Sequence from={at("fim")} durationInFrames={dur("fim")}><Fim /></Sequence>
  </AbsoluteFill>
);
