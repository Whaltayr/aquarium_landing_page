// Single source of truth for everything editable on the site.
// Replace placeholders here; components never hold business content.

export const company = {
  name: "Soluções Aquáticas", // placeholder: replace with the real company name
  logo: null, // e.g. '/images/logo.svg'. When null, the name is shown as a text wordmark.
  description:
    "Construção, instalação e manutenção de ambientes aquáticos: aquários, cascatas decorativas e piscinas.",
};

// Leave a field empty ('') and its link is simply not shown.
export const contact = {
  whatsapp: "+244 924 147 665", // international format
  whatsappMessage: "Olá! Gostaria de saber mais sobre os vossos serviços.",
  phone: "",
  email: "heberjustino1@hotmail.com",
  location: "",
  instagram: "", // full profile URL
  facebook: "", // full profile URL
};

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Projectos", href: "#projectos" },
];

export const footerLinks = [
  ...navLinks,
  { label: "Quem somos", href: "#sobre" },
];

export const hero = {
  title: "Transformamos espaços com vida aquática.",
  text: "Construção de aquários, cascatas e piscinas. Soluções de manutenção e alimentação para os seus peixes.",
  cta: { label: "Conheça os nossos serviços", href: "#servicos" },
  video: "/videos/aquarium-background.mp4",
  poster: "/images/aquarium-hero.webp",
};

export const services = {
  eyebrow: "O que fazemos",
  title: "Soluções para dar vida à água.",
  description:
    "Desenvolvemos e cuidamos de ambientes aquáticos, desde aquários e cascatas decorativas até piscinas e soluções de alimentação para peixes.",
  // `className` carries the desktop grid placement of each card.
  items: [
    {
      number: "01",
      title: "Construção de cascatas",
      description:
        "Criamos cascatas decorativas que combinam água, natureza e design para transformar os seus espaços.",
      image: "/images/services/cascatas.webp",
      size: [1400, 1000],
      alt: "Cascata decorativa com pedras naturais, água a correr e vegetação.",
      className: "lg:col-span-7 lg:h-[30rem]",
    },
    {
      number: "02",
      title: "Construção de aquários",
      description:
        "Construímos aquários personalizados que valorizam os ambientes e criam espaços dedicados à vida aquática.",
      image: "/images/services/aquarios.webp",
      size: [1200, 1100],
      alt: "Aquário com peixes ornamentais coloridos, plantas aquáticas e pedras.",
      className: "lg:col-span-5 lg:h-[30rem]",
    },
    {
      number: "03",
      title: "Manutenção de aquários",
      description:
        "Prestamos serviços de manutenção para ajudar a preservar a limpeza, o equilíbrio e a qualidade dos seus aquários.",
      image: "/images/services/manutencao.webp",
      size: [1200, 1000],
      alt: "Aquário limpo e bem mantido, com filtro e equipamento de limpeza.",
      className: "lg:col-span-4 lg:h-[26rem]",
    },
    {
      number: "04",
      title: "Venda de comida para peixes",
      description:
        "Disponibilizamos alimentação para peixes, com opções destinadas aos cuidados e à nutrição da vida aquática.",
      image: "/images/services/comida.webp",
      size: [1000, 1000],
      alt: "Embalagem de comida para peixes rodeada de flocos e pellets.",
      className: "lg:col-span-3 lg:h-[26rem]",
    },
    {
      number: "05",
      title: "Construção de piscinas",
      description:
        "Desenvolvemos projectos de piscinas que transformam espaços exteriores em ambientes de lazer e tranquilidade.",
      image: "/images/services/piscinas.webp",
      size: [1400, 1000],
      alt: "Piscina moderna de água cristalina rodeada por um deck.",
      className: "lg:col-span-5 lg:h-[26rem]",
    },
  ],
};

export const gallery = {
  eyebrow: "O nosso trabalho",
  title: "Projectos que ganham vida.",
  description:
    "Conheça alguns dos ambientes aquáticos e projectos que representam o nosso trabalho.",
  // Set to false once every image below is a real photograph of the company's work.
  illustrative: true,
  illustrativeNote:
    "Imagens ilustrativas. As fotografias dos projectos realizados serão adicionadas em breve.",
  // Replace the files in /public/images/gallery with real photographs (same names, or edit `src`).
  // `className` carries mobile (2 columns) and desktop (12 columns) grid placement.
  items: [
    {
      src: "/images/za.jpeg",
      size: [1400, 1100],
      alt: "Aquário de grandes dimensões com peixes ornamentais e plantas.",
      className: "col-span-2 row-span-2 lg:col-span-7 lg:row-span-8",
    },
    {
      src: "/images/gallery/project-02.webp",
      size: [1200, 820],
      alt: "Cascata decorativa em jardim ao entardecer.",
      className: "row-span-2 lg:col-span-5 lg:row-span-5",
    },
    {
      src: "/images/gallery/project-03.webp",
      size: [1400, 560],
      alt: "Piscina iluminada à noite com água turquesa.",
      className: "lg:col-span-5 lg:row-span-3",
    },
    {
      src: "/images/gallery/project-04.webp",
      size: [1200, 1020],
      alt: "Aquário plantado com peixes pequenos e tons verdes.",
      className: "lg:col-span-4 lg:row-span-6",
    },
    {
      src: "/images/gallery/project-05.webp",
      size: [1200, 1020],
      alt: "Piscina retangular iluminada vista de cima.",
      className: "row-span-2 lg:col-span-4 lg:row-span-6",
    },
    {
      src: "/images/gallery/project-06.webp",
      size: [1200, 1020],
      alt: "Lago ornamental com carpas e nenúfares.",
      className: "lg:col-span-4 lg:row-span-6",
    },
    {
      src: "/images/gallery/project-07.webp",
      size: [1200, 820],
      alt: "Aquário de água azul com cardume de peixes coloridos.",
      className: "lg:col-span-5 lg:row-span-6",
    },
    {
      src: "/images/gallery/project-08.webp",
      size: [1400, 680],
      alt: "Cascata em muro de pedra natural com lago.",
      className: "col-span-2 lg:col-span-7 lg:row-span-6",
    },
  ],
};

export const about = {
  eyebrow: "Quem somos",
  title: "Especialistas em soluções aquáticas.",
  description:
    "Somos dedicados à criação, construção e manutenção de ambientes aquáticos. Trabalhamos com aquários, cascatas decorativas e piscinas, complementando os nossos serviços com soluções de alimentação para peixes.",
  image: "/images/about.webp",
  size: [1000, 1250],
  alt: "Cascata de pedra natural com lago e vegetação envolvente.",
  areas: [
    {
      title: "Vida aquática",
      text: "Aquários, peixes ornamentais, plantas aquáticas e cuidados.",
    },
    {
      title: "Água em movimento",
      text: "Cascatas decorativas, pedras naturais e paisagismo.",
    },
    {
      title: "Construção aquática",
      text: "Piscinas, estruturas de aquários e ambientes aquáticos projectados.",
    },
  ],
};

export const footer = {
  lead: "Vamos dar vida ao seu espaço.",
  emptyContacts: "Contactos disponíveis brevemente.",
};
