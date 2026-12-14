/* =====================================================================
   PORTFÓLIO · arquivo de conteúdo
   Tudo o que aparece no site sai daqui. Para mudar um texto, mude aqui.

   COMO ADICIONAR UM PROJETO NOVO
   1. Crie a pasta img/NOME-DO-PROJETO e coloque os prints (1.jpg, 2.jpg...).
      Tamanho bom: 1280 px de largura. Prints de celular: m1.jpg, m2.jpg...
   2. Copie um bloco { ... } da lista PROJETOS abaixo e cole no fim da lista.
   3. Troque o id (sem espaço nem acento), os textos, as imagens e o link.
   4. Enquanto não estiver pronto, use status: 'em-breve' (o card fica
      marcado como "Em breve" e não abre demo).
   5. Suba a pasta inteira de novo no Cloudflare Pages. Pronto.

   Campos de resultado vazios ([]) simplesmente não aparecem no site.
   ===================================================================== */

window.PERFIL={
  nome:'Mário Sérgio Rodrigues Junior',
  apelido:'Marinho',
  titulo:'Automações, robôs com IA e sistemas internos',
  frases:['sistemas internos','robôs de WhatsApp','atendimento com IA','painéis de dados','integrações por API'],
  resumo:'Painéis de operação, robôs de atendimento e integrações entre sistemas, feitos para a rotina real de quem usa. Venho da qualidade de software, testando sistemas de banco, seguradora e telecom, então construo pensando em como as coisas quebram.',
  local:'Guarujá, SP · remoto ou híbrido',
  email:'maariojunioor2@gmail.com',
  whatsapp:'5513981662581',
  whatsappTexto:'Oi, Mário! Vi seu portfólio e queria conversar.',
  linkedin:'',          // cole aqui o link do seu LinkedIn
  github:'',            // opcional
  curriculo:'curriculo.pdf', // coloque o PDF do currículo na pasta com este nome
  // 'auto' conta sozinho os projetos com demo no ar
  numeros:[
    ['15','anos em tecnologia'],
    ['auto','projetos com demonstração no ar'],
    ['4','grandes clientes atendidos em QA'],
    ['EN','inglês avançado']
  ]
};

window.CATEGORIAS=[
  ['todos','Todos'],
  ['sistemas','Sistemas internos'],
  ['ia','Robôs e IA'],
  ['dados','Dados e mapas'],
  ['apps','Apps']
];

window.PROJETOS=[
  {
    id:'central',
    titulo:'Central de operação',
    subtitulo:'O painel do dia a dia de uma imobiliária',
    categorias:['sistemas'],
    status:'no-ar',
    ano:'2025–2026',
    papel:'Ideia, desenvolvimento e implantação',
    demo:'https://orla-demo-cu1.pages.dev/',
    capa:'img/central/1.jpg',
    imagens:['img/central/1.jpg','img/central/2.jpg','img/central/3.jpg','img/central/4.jpg','img/central/5.jpg'],
    resumo:'Tarefas, fila da vez, leads do CRM, calendário, vitrine de imóveis e gerador de artes num só lugar, com perfis e permissões por pessoa.',
    problema:'A rotina da equipe ficava espalhada entre CRM, planilhas e grupos de mensagem. Pedido se perdia, ninguém sabia quem era o próximo da fila e as artes dos imóveis eram feitas uma a uma.',
    solucao:'Um painel único que cada pessoa abre no começo do dia. A gestão cria perfis e escolhe quais menus cada um vê. Os leads chegam do CRM por API e o painel mostra quem está sem retorno.',
    destaques:[
      'Mural de avisos e fila da vez do atendimento presencial',
      'Board de tarefas com prioridade, prazos e responsáveis',
      'Leads do CRM por API, com indicadores de feedback e tempo de resposta',
      'Calendário da equipe e controle de exclusividades com vencimento',
      'Vitrine de imóveis, stories e vídeos gerados direto no navegador',
      'Perfil do dono que cria usuários e libera menus; instalável como app (PWA)'
    ],
    tecnologias:['JavaScript','HTML e CSS','Cloudflare Pages','Supabase','API REST','PWA'],
    resultados:[],   // ex.: ['Equipe de 12 pessoas usando todo dia','Tempo de resposta a lead caiu de X para Y']
    nota:'Demonstração com marca e dados fictícios. Entre com qualquer perfil na tela inicial.'
  },
  {
    id:'robos',
    titulo:'Robôs de atendimento',
    subtitulo:'WhatsApp com proprietários e Instagram com IA',
    categorias:['ia'],
    status:'no-ar',
    ano:'2026',
    papel:'Arquitetura, desenvolvimento e operação',
    demo:'https://robos-orla-demo.pages.dev/',
    capa:'img/robos/2.jpg',
    imagens:['img/robos/1.jpg','img/robos/4.jpg','img/robos/3.jpg','img/robos/2.jpg','img/robos/5.jpg'],
    celular:['img/robos/m2.jpg','img/robos/m1.jpg'],
    resumo:'Dois robôs: um faz campanhas no WhatsApp oficial para atualizar imóveis com os proprietários; o outro lê comentários do Instagram, entende o pedido com IA e prepara a resposta pública e o Direct.',
    problema:'Manter a carteira atualizada exigia ligar para centenas de proprietários. No Instagram, perguntas como "qual o valor?" ficavam horas sem resposta, e cada uma pedia consultar o sistema.',
    solucao:'O robô de WhatsApp lê os imóveis do sistema por API, envia a mensagem oficial com formulário e organiza as respostas para conferência. O do Instagram interpreta o comentário, consulta a ficha do imóvel e escreve a resposta; uma pessoa aprova antes de sair.',
    destaques:[
      'Envio pelo canal oficial da Meta, com modelo aprovado e formulário (Flow)',
      'Lotes com pausa, intervalo entre mensagens, horário permitido e trava contra envio duplicado',
      'Respostas agrupadas por telefone e comparadas com o cadastro',
      'IA local: os comentários não saem do computador da loja',
      'Regras fora do modelo: valores altos só no Direct, nunca inventar dado',
      'Feedback refaz o rascunho e as melhores respostas viram exemplo'
    ],
    tecnologias:['Node.js','WhatsApp Cloud API','Instagram Graph API','Webhooks','IA local (LLM)','Postgres','SQLite','Cloudflare'],
    resultados:[],
    nota:'Demonstração: nenhuma mensagem é enviada. Use o seletor no topo para trocar de robô.'
  },
  {
    id:'captacao',
    titulo:'Mapa e ranking de captações',
    subtitulo:'Da rua entregue ao corretor até o ranking',
    categorias:['dados','sistemas'],
    status:'no-ar',
    ano:'2026',
    papel:'Ideia, desenvolvimento e implantação',
    demo:'https://captacoes-orla-demo.pages.dev/',
    capa:'img/captacao/2.jpg',
    imagens:['img/captacao/1.jpg','img/captacao/2.jpg','img/captacao/5.jpg','img/captacao/3.jpg','img/captacao/4.jpg'],
    celular:['img/captacao/m1.jpg','img/captacao/m2.jpg'],
    resumo:'A gestão entrega ruas inteiras aos corretores por link, acompanha as visitas prédio a prédio e vê as oportunidades virarem captação no ranking da equipe.',
    problema:'A lista de captação era controlada no papel e o ranking dependia de contagem manual, com dúvida sobre parcerias e imóveis reativados.',
    solucao:'Um mapa de ruas com link próprio para cada corretor, sem senha, e um ranking que lê o histórico do sistema de imóveis: conta a primeira ativação, divide parcerias em partes iguais e manda casos incompletos para conferência.',
    destaques:[
      'Mapa com ruas entregues, a confirmar e livres; nada de rastrear a pessoa',
      'Link do corretor: visitas, zelador, unidades e prédios novos encontrados em campo',
      'Ranking por semana, mês e ano com divisão exata de parcerias',
      'Captação gravada é permanente: venda ou reativação não apagam nem duplicam',
      'Conferência manual com travas: data futura não entra, registro não é sobrescrito',
      'Exportação de planilha e importação diária automática'
    ],
    tecnologias:['Cloudflare Workers','Cloudflare D1','Durable Objects','MapLibre GL','API REST','Vite','Testes automatizados'],
    resultados:[],
    nota:'Demonstração com mapa ilustrativo e dados fictícios. Teste o botão “Link do corretor” no topo.'
  },
  {
    id:'conveniencia',
    titulo:'App para conveniências e adegas',
    subtitulo:'Em construção',
    categorias:['apps'],
    status:'em-breve',
    ano:'2026',
    papel:'',
    demo:'',
    capa:'',
    icone:'🛒',
    imagens:[],
    resumo:'Em breve por aqui.',
    problema:'',solucao:'',destaques:[],tecnologias:[],resultados:[]
  },
  {
    id:'escritorio-ia',
    titulo:'Escritório virtual de IA',
    subtitulo:'Em construção',
    categorias:['ia'],
    status:'em-breve',
    ano:'2026',
    papel:'',
    demo:'',
    capa:'',
    icone:'🤖',
    imagens:[],
    resumo:'Em breve por aqui.',
    problema:'',solucao:'',destaques:[],tecnologias:[],resultados:[]
  }
];

window.EXPERIENCIA=[
  {quando:'2025 – 2026',onde:'Imobiliária no Guarujá',cargo:'Responsável por TI e apoio à gestão',texto:'Criei os sistemas internos, os robôs de atendimento e as integrações com CRM, WhatsApp e Instagram. Antes, auxiliar de escritório na mesma empresa.'},
  {quando:'2022 – 2023',onde:'Inmetrics',cargo:'QA Jr · cliente Santander',texto:'Testes de sistemas bancários.'},
  {quando:'2018 – 2021',onde:'Connect Manutenções · RE/MAX',cargo:'Sócio-proprietário e corretor de imóveis',texto:'Gestão do próprio negócio e, em paralelo, vendas de imóveis.'},
  {quando:'2016 – 2017',onde:'Headway',cargo:'Líder de projetos de QA · Porto Seguro',texto:'Liderança de equipe de 3 pessoas em projetos de teste.'},
  {quando:'2014 – 2016',onde:'FCamara',cargo:'Analista de testes pleno · Libra Terminais',texto:'Testes de sistemas de operação portuária.'},
  {quando:'2011 – 2014',onde:'Headway',cargo:'QA · Porto Seguro Saúde · Dev Jr na Nextel',texto:'Início de carreira em desenvolvimento (DOC1) e qualidade de software.'}
];

window.COMPETENCIAS=[
  ['Construção',['JavaScript','Node.js','Python','HTML e CSS','SQL e Oracle','Desenvolvimento com IA (Claude e ChatGPT)']],
  ['Integração',['APIs REST','Webhooks','WhatsApp Cloud API','Instagram Graph API','CRMs imobiliários']],
  ['Infraestrutura',['Cloudflare Pages e Workers','Cloudflare D1','Supabase','PWA']],
  ['Qualidade',['Planejamento de testes','ALM','TestLink','Mantis','Jira','Scrum']]
];
