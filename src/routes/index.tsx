import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Crosshair,
  Expand,
  Flame,
  Gamepad2,
  Menu,
  Play,
  Shield,
  ShoppingBag,
  Sparkles,
  Swords,
  Wind,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import hero from "@/assets/hero.asset.json";
import { characters, gallery, spirits } from "@/lib/crossover";
import { getCountdown } from "@/lib/event";

const title = "Fortnite × Ultrakill: O Inferno Desce à Ilha";
const description =
  "Conheça o crossover fictício Fortnite × Ultrakill: trajes lendários, espíritos elementais e um novo passe. Chega à Ilha em 20 de fevereiro de 2027.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Brand() {
  return (
    <span className="brand">
      <span className="brand-fortnite">FORTNITE</span>
      <span className="brand-cross">×</span>
      <span className="brand-ultrakill">ULTRAKILL</span>
    </span>
  );
}
function Countdown() {
  const [count, setCount] = useState<ReturnType<typeof getCountdown> | null>(null);
  useEffect(() => {
    const update = () => setCount(getCountdown(Date.now()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const units = [
    ["DIAS", count?.days],
    ["HORAS", count?.hours],
    ["MIN", count?.minutes],
    ["SEG", count?.seconds],
  ] as const;
  return (
    <div aria-label="Contagem regressiva para 20 de fevereiro de 2027">
      <p className="mt-6 text-[11px] font-semibold">
        {count?.released ? "O inferno chegou à Ilha." : "CHEGA À ILHA EM 20 DE FEVEREIRO DE 2027"}
      </p>
      <div className="countdown">
        {units.map(([label, value], i) => (
          <div key={label} className="flex gap-2">
            {i > 0 && <span className="countdown-colon">:</span>}
            <div className="countdown-unit">
              <span className="countdown-value">
                {value === undefined ? "--" : String(value).padStart(2, "0")}
              </span>
              <span className="countdown-label">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function SectionHeading({
  kicker,
  title: heading,
  description: text,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <div className="section-kicker">{kicker}</div>
      <h2 className="section-title">{heading}</h2>
      <p className="section-description">{text}</p>
    </div>
  );
}

function Index() {
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState<"trailer" | "pass" | "character" | "gallery" | null>(null);
  const [selected, setSelected] = useState(0);
  const [frame, setFrame] = useState(0);
  const [reserved, setReserved] = useState(false);
  useEffect(() => {
    if (modal !== "trailer") return;
    setFrame(0);
    const timer = window.setInterval(() => setFrame((value) => (value + 1) % gallery.length), 4000);
    return () => window.clearInterval(timer);
  }, [modal]);
  const openPass = () => {
    setReserved(false);
    setModal("pass");
  };
  const selectedCharacter = characters[selected];
  const selectedImage = gallery[selected];
  const trailerFrame = gallery[frame];
  const links = [
    ["O crossover", "crossover"],
    ["Passe de batalha", "passe"],
    ["Elementais", "elementais"],
    ["Galeria", "galeria"],
  ] as const;
  return (
    <>
      <header className="site-header relative z-20">
        <div className="site-width flex h-full items-center justify-between gap-5">
          <a href="#inicio" aria-label="Fortnite × Ultrakill — início">
            <Brand />
          </a>
          <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
            {links.map(([label, id]) => (
              <a className="nav-link" href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="gold" onClick={openPass} className="hidden sm:inline-flex">
              <ShoppingBag /> GARANTIR MEU PASSE
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={menu ? "Fechar menu" : "Abrir menu"}
              className="lg:hidden"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menu && (
          <nav
            aria-label="Navegação móvel"
            className="absolute inset-x-0 top-full flex flex-col gap-5 border-b border-border bg-background p-6 lg:hidden"
          >
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="nav-link">
                {label}
              </a>
            ))}
            <Button
              variant="gold"
              onClick={() => {
                setMenu(false);
                openPass();
              }}
            >
              GARANTIR MEU PASSE
            </Button>
          </nav>
        )}
      </header>
      <main>
        <section id="inicio" className="hero">
          <img
            className="hero-art"
            src={hero.url}
            alt="Ônibus de Batalha no céu azul e V1, Minos Prime e Gabriel descendo em um céu vermelho"
            fetchPriority="high"
          />
          <div className="site-width hero-inner">
            <div className="eyebrow">
              <span className="live-dot" /> DOIS UNIVERSOS. UMA ÚNICA ILHA.
            </div>
            <h1 className="hero-title">
              FORTNITE <span className="title-cross">×</span> ULTRAKILL
              <span className="subtitle-line">
                O INFERNO
                <br />
                DESCE À ILHA<span className="text-primary">.</span>
              </span>
            </h1>
            <p className="hero-description">
              Domine a velocidade, equipe as lendas e lute pela sobrevivência. O crossover
              definitivo chegou.
            </p>
            <Countdown />
            <div className="mt-7 flex flex-wrap gap-3">
              <Button variant="game" onClick={() => setModal("trailer")}>
                <Play fill="currentColor" /> Assistir ao Trailer
              </Button>
              <Button variant="gameOutline" onClick={openPass}>
                <ShoppingBag /> Comprar Passe do Evento
              </Button>
            </div>
          </div>
          <div className="hero-bottom site-width flex items-center justify-between gap-4">
            <span className="flex items-center gap-2">
              <Crosshair size={12} /> COLABORAÇÃO CONCEITUAL · CRIADA POR FÃS
            </span>
            <a href="#crossover" className="flex items-center gap-2">
              EXPLORE O EVENTO <ArrowDown size={13} />
            </a>
          </div>
        </section>
        <div className="status-strip">
          <div className="site-width grid grid-cols-2 gap-6 py-5 md:grid-cols-4">
            <div className="strip-item">
              <Swords /> 4 TRAJES LENDÁRIOS
            </div>
            <div className="strip-item">
              <Sparkles /> 3 NOVOS ELEMENTAIS
            </div>
            <div className="strip-item">
              <Gamepad2 /> DOIS MUNDOS EM COLISÃO
            </div>
            <div className="strip-item">
              <Flame /> UM EVENTO INFERNAL
            </div>
          </div>
        </div>
        <section id="crossover" className="section site-width">
          <SectionHeading
            kicker="A colisão dos universos"
            title="CONSTRUÇÃO ENCONTRA DESTRUIÇÃO."
            description="A Ilha nunca viu nada assim. O Battle Royale encontra a ação implacável de Ultrakill."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="game-panel">
              <img src={gallery[1]?.image} alt="Ilha colorida de Fortnite" loading="lazy" />
              <div className="game-panel-content">
                <div className="text-[10px] font-bold text-electric">EPIC GAMES</div>
                <h3>FORTNITE</h3>
                <p>
                  Construa. Sobreviva. Vença. O Battle Royale que une construção, sobrevivência e os
                  maiores ícones da cultura pop em uma ilha em constante transformação.
                </p>
                <div className="mt-5 flex gap-2">
                  <span className="micro-tag">BATTLE ROYALE</span>
                  <span className="micro-tag">CONSTRUÇÃO</span>
                </div>
              </div>
            </article>
            <article className="game-panel">
              <img src={characters[0]?.image} alt="V1, a máquina de Ultrakill" loading="lazy" />
              <div className="game-panel-content">
                <div className="text-[10px] font-bold text-primary">NEW BLOOD INTERACTIVE</div>
                <h3 className="text-primary">ULTRAKILL</h3>
                <p>
                  A humanidade morreu. Sangue é combustível. O inferno está cheio. Um FPS retro-3D
                  de ação ultrarrápida, onde cada movimento conta e o estilo dita as regras.
                </p>
                <div className="mt-5 flex gap-2">
                  <span className="micro-tag">FPS RETRO-3D</span>
                  <span className="micro-tag">AÇÃO ULTRARRÁPIDA</span>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section id="passe" className="section pass-section">
          <div className="site-width">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <SectionHeading
                kicker="Passe de batalha do evento"
                title="LENDAS DO INFERNO. AGORA NA ILHA."
                description="Quatro presenças impossíveis de ignorar. Escolha quem vai dominar a sua próxima partida."
              />
              <span className="micro-tag text-secondary">
                <Sparkles size={12} /> EDIÇÃO CROSSOVER
              </span>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {characters.map((character, i) => (
                <Button
                  variant="ghost"
                  className="character-card block h-auto p-0 whitespace-normal"
                  key={character.name}
                  onClick={() => {
                    setSelected(i);
                    setModal("character");
                  }}
                  aria-label={`Ver traje ${character.name}`}
                >
                  <div className="character-art">
                    <img src={character.image} alt={character.name} loading="lazy" />
                    <span className="absolute left-3 top-3 z-10 bg-background/80 px-2 py-1 text-[9px] font-bold text-secondary">
                      LENDÁRIO
                    </span>
                  </div>
                  <div className="px-4 pb-5">
                    <div className="flex items-center justify-between">
                      <h3 className="character-name">{character.name}</h3>
                      <span className="character-number">0{i + 1}</span>
                    </div>
                    <p className="mt-1 min-h-8 text-[12px] font-normal text-muted-foreground">
                      {character.subtitle}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-1 border-t border-border pt-4">
                      <span className="text-[8px] font-bold text-secondary">{character.tag}</span>
                      <ArrowUpRight size={15} className="text-muted-foreground" />
                    </div>
                  </div>
                </Button>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-6">
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <Shield size={15} className="text-secondary" /> Trajes, estilos e acessórios
                exclusivos do evento.
              </p>
              <Button variant="gold" onClick={openPass}>
                GARANTIR MEU PASSE <ArrowRight />
              </Button>
            </div>
          </div>
        </section>
        <section id="elementais" className="section site-width">
          <SectionHeading
            kicker="Novos espíritos elementais"
            title="PEQUENOS ALIADOS. PODER INFERNAL."
            description="Os elementais clássicos deram lugar a novas criaturas. Equipe seu espírito e mude as regras da partida."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {spirits.map((spirit) => (
              <article className="spirit-card" key={spirit.name}>
                <img className="spirit-art" src={spirit.image} alt={spirit.name} loading="lazy" />
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-3xl font-bold">{spirit.name}</h3>
                    {spirit.Icon === "shield" ? (
                      <Shield size={20} className={spirit.color} />
                    ) : spirit.Icon === "wind" ? (
                      <Wind size={20} className={spirit.color} />
                    ) : (
                      <Zap size={20} className={spirit.color} />
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{spirit.alias}</p>
                  <p className="mt-4 min-h-20 text-[13px] leading-6 text-muted-foreground">
                    {spirit.description}
                  </p>
                  <div
                    className={`mt-5 border-t border-border pt-4 text-[10px] font-bold ${spirit.color}`}
                  >
                    {spirit.type}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="galeria" className="section border-t border-border">
          <div className="site-width">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <SectionHeading
                kicker="Direto da ilha"
                title="O CAOS NUNCA FOI TÃO BONITO."
                description="Um primeiro olhar sobre o encontro de dois mundos que não seguem as regras."
              />
              <span className="text-[10px] text-muted-foreground">IMAGENS CONCEITUAIS</span>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {gallery.map((item, i) => (
                <Button
                  variant="ghost"
                  className="gallery-item block h-auto p-0 whitespace-normal"
                  key={item.caption}
                  onClick={() => {
                    setSelected(i);
                    setModal("gallery");
                  }}
                  aria-label={`Ampliar: ${item.caption}`}
                >
                  <img src={item.image} alt={item.caption} loading="lazy" />
                  <Expand size={18} className="absolute right-4 top-4" />
                  <span className="gallery-caption">{item.caption}</span>
                </Button>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="site-width flex flex-wrap items-center justify-between gap-6 py-8">
          <Brand />
          <div className="flex items-center gap-5">
            <a
              href="https://www.epicgames.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Epic Games"
              className="footer-brand leading-5"
            >
              EPIC
              <br />
              <span className="text-xs">GAMES</span>
            </a>
            <span className="h-8 w-px bg-border" />
            <a
              href="https://newblood.games/"
              target="_blank"
              rel="noreferrer"
              className="footer-brand leading-5 text-primary"
            >
              NEW BLOOD
              <br />
              <span className="text-[10px] text-muted-foreground">INTERACTIVE</span>
            </a>
          </div>
          <div className="flex gap-5 text-xs text-muted-foreground">
            <a href="https://www.instagram.com/fortnite/" target="_blank" rel="noreferrer">
              Instagram <ArrowUpRight className="inline" size={12} />
            </a>
            <a href="https://www.youtube.com/@fortnite" target="_blank" rel="noreferrer">
              YouTube <ArrowUpRight className="inline" size={12} />
            </a>
            <a href="https://x.com/ULTRAKILLGame" target="_blank" rel="noreferrer">
              X <ArrowUpRight className="inline" size={12} />
            </a>
          </div>
        </div>
        <div className="site-width flex flex-wrap justify-between gap-3 border-t border-border py-5 text-[10px] leading-5 text-muted-foreground">
          <p>
            Projeto conceitual fictício criado por fãs. Sem vínculo oficial com a Epic Games ou a
            New Blood Interactive.
          </p>
          <p>FORTNITE × ULTRAKILL · FAN CONCEPT 2027</p>
        </div>
      </footer>
      <Dialog
        open={modal !== null}
        onOpenChange={(open) => {
          if (!open) setModal(null);
        }}
      >
        <DialogContent className="max-h-[90vh] w-[calc(100%-32px)] max-w-3xl overflow-y-auto rounded-lg border-border bg-card p-6">
          {modal === "trailer" && (
            <>
              <DialogTitle className="font-display text-3xl">O INFERNO DESCE À ILHA</DialogTitle>
              <DialogDescription>
                Prévia conceitual animada com artes do evento. Não é um trailer oficial.
              </DialogDescription>
              <div className="trailer-scene">
                {trailerFrame && (
                  <img key={frame} src={trailerFrame.image} alt={trailerFrame.caption} />
                )}
                <span className="trailer-caption">
                  {
                    [
                      "DOIS UNIVERSOS. UMA ILHA.",
                      "NOVOS ALIADOS. NOVAS REGRAS.",
                      "LENDAS DO INFERNO.",
                      "20 DE FEVEREIRO DE 2027.",
                    ][frame]
                  }
                </span>
              </div>
              <div className="flex justify-center gap-2">
                {gallery.map((item, i) => (
                  <Button
                    key={item.image}
                    variant={frame === i ? "game" : "ghost"}
                    size="icon"
                    aria-label={`Cena ${i + 1}`}
                    onClick={() => setFrame(i)}
                  >
                    {i + 1}
                  </Button>
                ))}
              </div>
            </>
          )}
          {modal === "pass" && (
            <>
              <DialogTitle className="font-display text-3xl">PASSE DO EVENTO</DialogTitle>
              <DialogDescription>
                Projeto fictício de fãs. Nenhuma compra ou cobrança será realizada.
              </DialogDescription>
              <div className="grid grid-cols-4 gap-2">
                {characters.map((character) => (
                  <div key={character.name}>
                    <img
                      className="aspect-[3/4] w-full rounded object-cover"
                      src={character.image}
                      alt={character.name}
                    />
                    <p className="mt-2 text-center font-display text-lg font-bold">
                      {character.name}
                    </p>
                  </div>
                ))}
              </div>
              <div className="my-2 flex flex-col gap-3 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Check size={16} className="text-secondary" /> 4 trajes lendários e estilo V2
                  editável
                </p>
                <p className="flex items-center gap-2">
                  <Check size={16} className="text-secondary" /> Asas de Gabriel, aura reativa e
                  efeitos de impacto
                </p>
                <p className="flex items-center gap-2">
                  <Check size={16} className="text-secondary" /> Lançamento fictício: 20 de
                  fevereiro de 2027
                </p>
              </div>
              <Button variant="gold" disabled={reserved} onClick={() => setReserved(true)}>
                {reserved ? (
                  <>
                    <Check /> PASSE CONCEITUAL SELECIONADO
                  </>
                ) : (
                  <>
                    <ShoppingBag /> SELECIONAR PASSE CONCEITUAL
                  </>
                )}
              </Button>
              {reserved && (
                <p role="status" className="text-center text-sm text-secondary">
                  Você escolheu o passe! Esta é apenas uma demonstração, sem cobrança.
                </p>
              )}
            </>
          )}
          {modal === "character" && selectedCharacter && (
            <>
              <DialogTitle className="font-display text-3xl">
                {selectedCharacter.name} — {selectedCharacter.subtitle}
              </DialogTitle>
              <DialogDescription>{selectedCharacter.detail}</DialogDescription>
              <img
                className="mx-auto max-h-[50vh] rounded object-contain"
                src={selectedCharacter.image}
                alt={selectedCharacter.name}
              />
              <span className="micro-tag justify-center text-secondary">
                {selectedCharacter.tag}
              </span>
              <Button variant="gold" onClick={openPass}>
                VER PASSE DO EVENTO <ArrowRight />
              </Button>
            </>
          )}
          {modal === "gallery" && selectedImage && (
            <>
              <DialogTitle className="pr-5 font-display text-2xl">
                {selectedImage.caption}
              </DialogTitle>
              <DialogDescription>
                Arte conceitual do crossover fictício Fortnite × Ultrakill.
              </DialogDescription>
              <img
                className="w-full rounded"
                src={selectedImage.image}
                alt={selectedImage.caption}
              />
              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() =>
                    setSelected((value) => (value + gallery.length - 1) % gallery.length)
                  }
                >
                  Anterior
                </Button>
                <span className="self-center text-sm text-muted-foreground">
                  {selected + 1} / {gallery.length}
                </span>
                <Button
                  variant="outline"
                  onClick={() => setSelected((value) => (value + 1) % gallery.length)}
                >
                  Próxima <ArrowRight />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
