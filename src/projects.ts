export const projects = [
 {name:'Look Facas',type:'Indústria gráfica',image:'./look.webp',alt:'Laser sobre a matriz gráfica no vídeo da Look Facas',work:'O vídeo de abertura mostra o corte a laser em ação. Quem precisa de uma faca gráfica pode pedir orçamento pelo WhatsApp.',url:'https://prototipo-look-facas.vercel.app/'},
 {name:'Capril Sparta',type:'Agroecologia familiar',image:'./sparta.svg',alt:'Capa ilustrada do Capril Sparta com colinas do Vale do Ribeira',work:'O catálogo sugere combinações de sabores. O cliente escolhe os produtos e leva a encomenda pronta para o WhatsApp.',url:'https://v0-capril-sparta.vercel.app/'},
 {name:'BRUTUS',type:'Barbearia',image:'./01-hero.webp',alt:'Tela do conceito BRUTUS com a chamada para agendar um horário',work:'Neste conceito de barbearia, o cliente vê os cortes, confere os preços e escolhe o serviço antes de pedir um horário.',url:'https://brutus-barbershop.vercel.app/',screen:'brutus'},
 {name:'Bonvino & Pereira',type:'Advocacia',image:'./bonvino.webp',alt:'Retrato dos sócios do escritório Bonvino & Pereira',work:'As fotos dos sócios e as áreas de atuação ajudam quem busca orientação a decidir com quem falar.',url:'https://site-bonvino.vercel.app/'},
 {name:'Legacy',type:'Projetos esportivos',image:'./legacy.webp',alt:'Sessão de alongamento no acervo da Legacy Prime Solutions',work:'Fotos e vídeos por projeto mostram aos patrocinadores como cada atividade aconteceu.',url:'https://legacy-prime-solutions.vercel.app/'},
 {name:'Site Kodava',type:'Soluções digitais',image:'./orbit.svg',alt:'Ilustração inspirada no planeta interativo do site Kodava',work:'Um planeta 3D convida a explorar o portfólio. As galerias revelam os projetos conforme a página rola.'},
 {name:'Empório Glass',type:'Vidraçaria',image:'./emporioglass.webp',alt:'Site do Empório Glass com chamada para solicitar orçamento',work:'Os serviços em vidro aparecem junto ao botão de orçamento. Quem encontra o que precisa já sabe onde pedir uma cotação.',screen:'glass-shop'},
 {name:'Açaí Puro',type:'Açaiteria artesanal',image:'./acai-puro.webp',alt:'Página da Açaí Puro com chamada para o cardápio',work:'Da apresentação do açaí ao cardápio, o cliente vê as opções e encontra onde fazer o pedido.',screen:'acai'},
 {name:'Covre',type:'Logística autônoma',image:'./covre.svg',alt:'Ilustração de uma encomenda em azul',work:'A rolagem acompanha uma encomenda da movimentação interna ao caminhão. As cenas dão forma à ideia de logística autônoma.',url:'https://covre-landing.vercel.app/',illustrated:true},
 {name:'Espetaria JRC',type:'Espetaria',image:'./jrc.svg',alt:'Ilustração de um corte de carne em tons de brasa',work:'O cardápio descreve ingredientes e preparo. Dá para comparar o frango com bacon e o cupim defumado antes de escolher.',url:'https://espetaria-jrc.vercel.app/',illustrated:true},
 {name:'Auto Escola Medeiros',type:'Formação de condutores',image:'./medeiros.svg',alt:'Ilustração de um carro visto de frente',work:'Quem busca a primeira habilitação encontra as categorias de moto e carro e pode consultar como funciona o agendamento de exames.',url:'https://auto-escola-medeiros.vercel.app/',illustrated:true},
]

// Cor, pergunta, percurso e detalhe de cada peça, na ordem da vitrine.
export const stories = [
 [198,'Vídeo → Matriz → Orçamento','Como explicar o corte de uma matriz gráfica a quem vai pedir um orçamento?', 'A abertura começa na oficina. Depois do vídeo, o visitante pode chamar a equipe pelo WhatsApp.', 'O ponto de luz mostra por onde o laser passa na matriz.'],
 [106,'Sabores → Seleção → Encomenda','Como escolher produtos que combinam sem ter que perguntar por cada sabor?', 'O catálogo apresenta os sabores, sugere pares e reúne a seleção para envio pelo WhatsApp.', 'As colinas da capa ilustrada remetem ao Vale do Ribeira, onde fica o capril.'],
 [26,'Corte → Preço → Horário','Quanto custa o corte e como reservar um horário?', 'O cliente compara os cortes, consulta o preço e escolhe o serviço que quer agendar.', 'O convite para agendar aparece logo na primeira tela.'],
 [39,'Sócios → Áreas → Contato','Quem pode me orientar sobre o meu caso?', 'O site apresenta os sócios e organiza as áreas de atuação do escritório.', 'O retrato em dupla apresenta as pessoas que vão receber o contato.'],
 [157,'Projeto → Acervo → Atividades','Como mostrar aos patrocinadores o que aconteceu em cada atividade?', 'O acervo reúne fotos e vídeos por projeto para facilitar a consulta.', 'O registro do alongamento mostra uma etapa da atividade em grupo.'],
 [231,'Planeta → Galeria → Projeto','Como apresentar trabalhos diferentes sem perder a continuidade entre eles?', 'A visita começa no planeta interativo e segue pelas galerias com a rolagem.', 'A ilustração da capa retoma a forma do planeta 3D.'],
 [204,'Serviços → Vidro → Cotação','Onde pedir uma cotação para o serviço em vidro que encontrei?', 'A página aproxima a apresentação dos serviços do pedido de orçamento.', 'A chamada para cotação fica visível na abertura do site.'],
 [280,'Açaí → Cardápio → Pedido','Como chegar ao cardápio quando bate a vontade de açaí?', 'A apresentação do açaí leva ao cardápio e, de lá, ao pedido.', 'A primeira tela já convida o visitante a conferir o cardápio.'],
 [202,'Transporte → Embalagem → Caminhão','Como mostrar o caminho de uma encomenda dentro da operação?', 'A rolagem conduz a visita por cenas de transporte, embalagem e expedição.', 'A cena do caminhão encerra a sequência que começa no elevador.'],
 [18,'Cardápio → Ingredientes → Escolha','O que diferencia um espeto do outro?', 'O cardápio apresenta os pratos e descreve o que vai à brasa.', 'A descrição do cupim destaca a defumação e a crosta de queijo coalho.'],
 [44,'Categoria → Exames → Contato','Por onde começar para tirar a primeira habilitação?', 'O aluno identifica a categoria desejada e consulta os serviços antes de falar com a autoescola.', 'A página associa a categoria A à moto e a B ao carro.'],
] as const

export function storyStep(progress:number){
 return Math.max(0,Math.min(5,Math.floor(progress*6)))
}
