export const company = {
  name: "Easvilson Business",
  legal: "Easvilson – Tecnologias & Serviços",
  slogan: "Tecnologia que simplifica. Resultados que impulsionam.",
  phoneDisplay: "+244 972 325 962",
  phoneTel: "+244972325962",
  whatsapp: "244972325962",
  email: "easvilsonb@gmail.com",
  website: "www.easvilsonbusiness.com",
  websiteUrl: "https://www.easvilsonbusiness.com",
} as const;

export type ValueItem = { title: string; text: string };

export type Photo = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

export type AboutContent = {
  lead: string;
  body: string;
  storyTitle: string;
  story: string;
  mission: string;
  vision: string;
  values: ValueItem[];
  photos: Photo[];
};

export type SiteContent = {
  heroTitle: string;
  heroSubtitle: string;
  about: AboutContent;
};

export const defaultSite: SiteContent = {
  heroTitle: "Tecnologia, segurança eletrónica e software.",
  heroSubtitle:
    "Sites, aplicações, software de gestão, assiduidade, videovigilância, cercas, portões e redes. Instalação e suporte em Angola.",
  about: {
    lead: "Empresa angolana de tecnologias, segurança eletrónica e transformação digital.",
    body: "A Easvilson – Tecnologias & Serviços desenvolve software e instala segurança eletrónica para empresas, instituições públicas, escolas e organizações. O mesmo fornecedor trata do equipamento, da configuração, da formação e do suporte.",
    storyTitle: "A nossa história",
    story:
      "A Easvilson nasce de uma necessidade concreta: muitas organizações ainda controlam a presença com folhas de ponto, chamadas e registos dispersos.\n\nA resposta começou no software e no equipamento de assiduidade. O AssiduPro organiza colaboradores, registos e relatórios. Os leitores biométricos e RFID fecham o circuito, da entrada até ao painel.\n\nHoje o trabalho é mais largo. Além da gestão de presença, a Easvilson instala videovigilância, cercas elétricas, motores de portão e redes, e desenvolve sites, aplicações e software à medida. O serviço não termina na entrega: montamos, configuramos, formamos quem vai usar e ficamos disponíveis para suporte.",
    mission:
      "Levar tecnologia prática às organizações angolanas: software, segurança eletrónica e redes, com instalação e suporte no mesmo serviço.",
    vision:
      "Ser uma referência em soluções tecnológicas e segurança eletrónica, reconhecida pela clareza do trabalho e pela proximidade do suporte.",
    values: [
      {
        title: "Confiança",
        text: "Dizemos o que o sistema faz e acompanhamos depois da instalação.",
      },
      {
        title: "Rigor",
        text: "Registos, relatórios e montagem tratados com o mesmo cuidado.",
      },
      {
        title: "Proximidade",
        text: "Formação e suporte em português, no terreno e à distância.",
      },
      {
        title: "Segurança",
        text: "Dados de presença tratados como informação da organização, não como vitrine.",
      },
    ],
    photos: [
      {
        id: "fundador",
        src: "/media/fundador.jpg",
        alt: "Responsável da Easvilson Business",
        caption: "Easvilson Business",
      },
    ],
  },
};

export const services = [
  {
    title: "Websites profissionais",
    text: "Sites institucionais para apresentar a empresa e receber pedidos de contacto.",
    points: ["Institucional", "Telemóvel", "Contacto direto"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    alt: "Desenvolvimento de websites profissionais",
  },
  {
    title: "Aplicações",
    text: "Aplicações para Android, iOS e web, feitas para o uso da organização.",
    points: ["Android", "iOS", "Web"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    alt: "Aplicações móveis e web",
  },
  {
    title: "Software de gestão",
    text: "Programas de gestão desenhados para o processo da organização.",
    points: ["À medida", "Gestão", "Integração"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    alt: "Software de gestão e dashboards",
  },
  {
    title: "Assiduidade e acesso",
    text: "Sistemas de controlo de presença e de acesso, com biometria, RFID e o AssiduPro.",
    points: ["Biometria", "RFID", "AssiduPro"],
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80",
    alt: "Sistema de controlo de assiduidade",
  },
  {
    title: "Videovigilância",
    text: "Instalação de sistemas de CCTV para acompanhar as instalações.",
    points: ["CCTV", "Instalação", "Marcas reconhecidas"],
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80",
    alt: "Câmara de videovigilância CCTV",
  },
  {
    title: "Cercas elétricas",
    text: "Instalação de cercas elétricas como parte da segurança do perímetro.",
    points: ["Perímetro", "Instalação", "Suporte"],
    image: "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Cerca de segurança no perímetro",
  },
  {
    title: "Motores de portão",
    text: "Automatização de portões com motores automáticos.",
    points: ["Portões", "Motores", "Configuração"],
    image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Portão automatizado",
  },
  {
    title: "Redes informáticas",
    text: "Instalação, configuração, administração e manutenção de redes empresariais.",
    points: ["Cablagem", "Configuração", "Manutenção"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    alt: "Equipamento de redes informáticas",
  },
  {
    title: "Cloud e servidores",
    text: "Soluções em cloud e servidores para o software e os dados da organização.",
    points: ["Cloud", "Servidores", "Acesso reservado"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    alt: "Infraestrutura cloud e servidores",
  },
  {
    title: "Manutenção informática",
    text: "Manutenção preventiva e corretiva, com assistência técnica especializada.",
    points: ["Preventiva", "Corretiva", "Assistência"],
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80",
    alt: "Manutenção e assistência informática",
  },
  {
    title: "Formação",
    text: "Capacitação de quem vai operar os sistemas no dia a dia.",
    points: ["Utilizadores", "No terreno", "Português"],
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
    alt: "Formação de utilizadores",
  },
] as const;

export const products = [
  {
    name: "ZKTeco K40",
    image: "/media/k40.jpg",
    alt: "Terminal biométrico ZKTeco K40",
    summary: "Leitor de impressão digital com cartão RFID, pensado para o registo diário de presença.",
    specs: ["Leitor biométrico", "Cartão RFID", "TCP/IP", "USB Host"],
  },
  {
    name: "Hikvision DS-K1A8503MF-B",
    image: "/media/hikvision.jpg",
    alt: "Terminal Hikvision DS-K1A8503MF-B",
    summary: "Terminal inteligente de controlo de assiduidade, com impressão digital e cartão MIFARE.",
    specs: ["Biometria", "MIFARE", "1.000 utilizadores", "TCP/IP e USB"],
  },
  {
    name: "Leitor RFID USB",
    image: "/media/leitor-usb.jpg",
    alt: "Leitor RFID USB de secretária",
    summary: "Leitor de secretária para registo por cartão, ligado ao posto de trabalho.",
    specs: ["Compatível com AssiduLocal", "Compatível com AssiduPro"],
  },
] as const;

export const assiduFeatures = [
  "Gestão de funcionários",
  "Controlo de presença",
  "Relatórios",
  "Dashboard",
  "Exportação PDF",
  "Exportação Excel",
  "Cloud",
  "Multiempresa",
  "Tempo real",
] as const;

export const flow = [
  { title: "Funcionário", text: "Chega ao ponto de registo." },
  { title: "Cartão RFID ou impressão digital", text: "Identifica-se no equipamento." },
  { title: "Leitor", text: "O terminal valida o acesso." },
  { title: "AssiduPro", text: "O software recebe o evento." },
  { title: "Servidor", text: "Cloud ou rede local." },
  { title: "Dashboard", text: "A gestão acompanha o dia." },
  { title: "Relatórios", text: "PDF e Excel quando precisa." },
] as const;

export const benefits = [
  { title: "Maior produtividade", text: "Menos tempo a reunir folhas de ponto." },
  { title: "Redução de faltas", text: "O registo passa a ser visível no próprio dia." },
  { title: "Maior controlo", text: "Entradas, saídas e excepções num só painel." },
  { title: "Relatórios automáticos", text: "Exportação pronta para a gestão e para a contabilidade." },
  { title: "Integração com hardware", text: "Biometria e RFID dos fabricantes que já instalamos." },
  { title: "Cloud e local", text: "AssiduPro online ou AssiduLocal na rede da empresa." },
] as const;

export const reasons = [
  { title: "Um só fornecedor", text: "Software, segurança eletrónica, redes e suporte na mesma equipa." },
  { title: "Equipa técnica", text: "Instalação, configuração e assistência feitas por quem conhece o sistema." },
  { title: "Marcas reconhecidas", text: "Equipamentos Hikvision, ZKTeco e outras marcas usadas no terreno." },
  { title: "Software próprio", text: "O AssiduPro e os programas à medida são desenvolvidos pela Easvilson." },
] as const;

export const audiences = [
  "Empresas",
  "Escolas",
  "Universidades",
  "Hospitais",
  "Indústrias",
  "Instituições públicas",
] as const;

export const sectors = [
  { title: "Empresas", image: "/media/escritorio.jpg", alt: "Recepção de uma empresa" },
  { title: "Escolas", image: "/media/escola.jpg", alt: "Secretaria de uma escola" },
  { title: "Indústria", image: "/media/industria.jpg", alt: "Entrada de uma unidade industrial" },
] as const;

export const skincareCatalogs = [
  {
    id: "rosto",
    title: "Rosto",
    text: "Limpeza, tratamento e hidratação.",
    items: [
      { name: "Limpeza facial", text: "Gel ou espuma para a lavagem diária.", image: "/media/skin-limpeza.jpg", alt: "Frasco de limpeza facial" },
      { name: "Tónico", text: "O passo a seguir à limpeza.", image: "/media/skin-tonico.jpg", alt: "Frasco de tónico" },
      { name: "Sérum", text: "Tratamento concentrado para o rosto.", image: "/media/skin-serum.jpg", alt: "Sérum em conta-gotas" },
      { name: "Hidratante", text: "Creme ou loção de dia e de noite.", image: "/media/skin-hidratante.jpg", alt: "Creme hidratante e sérum" },
      { name: "Contorno de olhos", text: "Cuidado da zona dos olhos.", image: "/media/skin-olhos.jpg", alt: "Creme para o contorno dos olhos" },
    ],
  },
  {
    id: "corpo",
    title: "Corpo",
    text: "Hidratação e cuidado da pele do corpo.",
    items: [
      { name: "Gel de banho", text: "Limpeza suave para o duche.", image: "/media/skin-banho.jpg", alt: "Gel de banho e esponja" },
      { name: "Loção corporal", text: "Hidratação depois do banho.", image: "/media/skin-locao.jpg", alt: "Loção corporal com doseador" },
      { name: "Manteiga corporal", text: "Textura mais rica para a pele seca.", image: "/media/skin-manteiga.jpg", alt: "Manteiga de karité" },
      { name: "Óleo corporal", text: "Acabamento leve na pele.", image: "/media/skin-oleo.jpg", alt: "Óleos para o corpo" },
    ],
  },
  {
    id: "protecao",
    title: "Proteção",
    text: "Proteção para o dia a dia.",
    items: [
      { name: "Protetor solar rosto", text: "Uso diário no rosto.", image: "/media/skin-solar-rosto.jpg", alt: "Spray de proteção solar" },
      { name: "Protetor solar corpo", text: "Proteção para braços, pernas e tronco.", image: "/media/skin-solar-corpo.jpg", alt: "Protetores solares na praia" },
      { name: "Bálsamo labial", text: "Proteção dos lábios.", image: "/media/skin-labial.jpg", alt: "Bálsamos labiais" },
    ],
  },
] as const;

export const skincareBanners = [
  {
    image: "/media/skin-banner-rosto.jpg",
    alt: "Produtos de skincare para o rosto: limpeza, sérum e hidratante",
    title: "Rosto",
    text: "Limpeza, sérum e hidratação.",
    fit: "cover",
  },
  {
    image: "/media/skin-banner-corpo.jpg",
    alt: "Produtos de skincare para o corpo: loção, óleo e manteiga",
    title: "Corpo",
    text: "Loção, óleo e manteiga corporal.",
    fit: "cover",
  },
  {
    image: "/media/skin-banner-protecao.jpg",
    alt: "Protetor solar em tubo e spray",
    title: "Proteção",
    text: "Proteção para o rosto e para o corpo.",
    fit: "cover",
  },
] as const;

export const banners = [
  {
    image: "/media/banner-easvilson.jpg",
    alt: "Easvilson Business: tecnologia que conecta pessoas, processos e resultados",
    title: "Easvilson Business",
    text: "Tecnologia que conecta pessoas, processos e resultados.",
    fit: "contain",
  },
  {
    image: "/media/banner-assidupro.jpg",
    alt: "AssiduPro, sistema de gestão de presença e assiduidade",
    title: "AssiduPro",
    text: "Mais controlo. Menos tempo perdido.",
    fit: "contain",
  },
  {
    image: "/media/fundador.jpg",
    alt: "Responsável da Easvilson Business com o colete da empresa",
    title: "Easvilson Business",
    text: "Tecnologia no terreno, em Angola.",
    fit: "cover",
  },
  {
    image: "/media/escritorio.jpg",
    alt: "Recepção de uma empresa com leitor de cartão na entrada",
    title: "Empresas",
    text: "Presença e acesso no mesmo fluxo, do cartão ao relatório.",
    fit: "cover",
  },
  {
    image: "/media/escola.jpg",
    alt: "Secretaria de uma escola com terminal biométrico",
    title: "Escolas",
    text: "Registo de pessoal com leitura biométrica ou cartão RFID.",
    fit: "cover",
  },
  {
    image: "/media/industria.jpg",
    alt: "Entrada de uma unidade industrial com controlo de acesso",
    title: "Indústria",
    text: "Turnos visíveis no próprio dia, na cloud ou na rede local.",
    fit: "cover",
  },
  {
    image: "/media/acesso.jpg",
    alt: "Porta de escritório com leitor de cartão RFID",
    title: "Controlo de acesso",
    text: "Leitores biométricos e RFID integrados ao AssiduPro.",
    fit: "cover",
  },
] as const;

export const nav = [
  { id: "inicio", label: "Início", href: "/#inicio" },
  { id: "produtos", label: "Produtos", href: "/#produtos" },
  { id: "assidupro", label: "AssiduPro", href: "/#assidupro" },
  { id: "servicos", label: "Serviços", href: "/#servicos" },
  { id: "quem-somos", label: "Quem somos", href: "/quem-somos" },
  { id: "historia", label: "História", href: "/historia" },
  { id: "skincare", label: "Skincare", href: "/skincare" },
  { id: "contacto", label: "Contacto", href: "/#contacto" },
] as const;
