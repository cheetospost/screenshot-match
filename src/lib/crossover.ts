import v1 from "@/assets/v1.asset.json";
import gabriel from "@/assets/gabriel.asset.json";
import minos from "@/assets/minos.asset.json";
import sisyphus from "@/assets/sisyphus.asset.json";
import maurice from "@/assets/maurice.asset.json";
import mindflyer from "@/assets/mindflyer.asset.json";
import filth from "@/assets/filth.asset.json";
import galleryV2 from "@/assets/gallery-v2.asset.json";
import galleryMindflyer from "@/assets/gallery-mindflyer.asset.json";
import galleryMinos from "@/assets/gallery-minos.asset.json";
import gallerySisyphus from "@/assets/gallery-sisyphus.asset.json";

export const characters = [
  {
    name: "V1",
    subtitle: "A Máquina Suprema",
    image: v1.url,
    tag: "ESTILO V2 INCLUSO",
    detail:
      "Uma máquina feita para dominar. O traje V1 inclui o estilo editável V2, com uma versão vermelha personalizável para entrar na batalha.",
  },
  {
    name: "GABRIEL",
    subtitle: "O Juiz do Inferno",
    image: gabriel.url,
    tag: "ASA-DELTA EXCLUSIVA",
    detail:
      "O esplendor divino encontra a Ilha. Gabriel chega com suas asas de luz como Asa-delta, deixando um rastro celestial a cada salto.",
  },
  {
    name: "MINOS PRIME",
    subtitle: "O Rei da Camada da Luxúria",
    image: minos.url,
    tag: "AURA REATIVA",
    detail:
      "Uma alma que não conhece limites. A aura translúcida de Minos Prime reage ao dano recebido, tornando cada confronto ainda mais intenso.",
  },
  {
    name: "SISYPHUS PRIME",
    subtitle: "O Líder da Insurreição",
    image: sisyphus.url,
    tag: "EFEITOS DE IMPACTO",
    detail:
      "A insurreição chegou. Sisyphus Prime deixa efeitos de poeira e impacto ao correr, com a presença de quem desafia os próprios deuses.",
  },
];
export const spirits = [
  {
    name: "MAURICE",
    alias: "Malicious Face",
    image: maurice.url,
    type: "RESISTÊNCIA + ATAQUE",
    color: "text-primary",
    Icon: "shield",
    description:
      "Uma cabeça de pedra flutuante em miniatura. Concede resistência a explosões e dispara um feixe de calor no cenário.",
  },
  {
    name: "MINDFLYER",
    alias: "Espírito Cibernético",
    image: mindflyer.url,
    type: "MOBILIDADE + ESCUDO",
    color: "text-cyan",
    Icon: "wind",
    description:
      "Um espírito cibernético e plástico. Permite pairar no ar e realizar recargas rápidas de escudos durante a partida.",
  },
  {
    name: "FILTH",
    alias: "Espírito Terrestre",
    image: filth.url,
    type: "VELOCIDADE + DANO",
    color: "text-lime",
    Icon: "zap",
    description:
      "Veloz, agressivo e sempre faminto. Aumenta a velocidade de movimentação base e o dano de picareta contra estruturas.",
  },
];
export const gallery = [
  { image: galleryV2.url, caption: "V1 (Estilo V2) enfrentando Gabriel nas Torres Tortas" },
  {
    image: galleryMindflyer.url,
    caption: "Jogador utilizando o elemental Mindflyer para planar sobre o mapa",
  },
  {
    image: galleryMinos.url,
    caption: "Minos Prime realizando um emote com o elemental Maurice nas costas",
  },
  { image: gallerySisyphus.url, caption: "Sisyphus Prime destruindo construções com a picareta" },
];
