// Configuração central. Nome oficial da plataforma: ESTRADA-JB.
window.APP = {
  nome: "ESTRADA-JB",
  slogan: "Exames de condução em Moçambique",
  // Configuração pública da aplicação Web Firebase (a apiKey do Firebase é identificador público).
  // O domínio Vercel é usado como authDomain através do proxy /__/auth configurado em vercel.json.
  firebase: {
    apiKey: "AIzaSyBTkZuf3RabULuWA9mFQDIqUBbvMHUBQSI",
    authDomain: (window.location && /(^|\\.)vercel\\.app$/i.test(window.location.hostname || "")) ? "plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app" : "plataforma-exames-conducao.firebaseapp.com",
    projectId: "plataforma-exames-conducao",
    storageBucket: "plataforma-exames-conducao.firebasestorage.app",
    messagingSenderId: "779881429626",
    appId: "1:779881429626:web:43dd5919d69995c72119c3"
  },
  googleOAuthEnabled: true,
  totalExames: 51,
  gratuitos: 3,
  perguntasPorExame: 25,
  minutos: 60,
  valorPorResposta: 0.8,
  limiar: 18,
  // O acesso aos exames pagos depende sempre de uma subscrição válida; não existe bypass de testes.
  modoTesteAcessoPago: false,
  examesAbertosTeste: [],
  planos: [
    { nome: "Free", preco: "0 MT", validade: "Sem limite", exames: "3 fixos", anuncios: "Sim", suporte: "Normal" },
    { nome: "Semanal Básico", preco: "50 MT", validade: "7 dias", exames: "25", anuncios: "Reduzida", suporte: "Normal" },
    { nome: "Semanal Completo", preco: "80 MT", validade: "7 dias", exames: "51", anuncios: "Reduzida", suporte: "Normal" },
    { nome: "Mensal Básico", preco: "80 MT", validade: "30 dias", exames: "25", anuncios: "Sem anúncios", suporte: "Prioritário" },
    { nome: "Mensal Completo", preco: "150 MT", validade: "30 dias", exames: "51", anuncios: "Sem anúncios", suporte: "Prioritário" }
  ]
};
