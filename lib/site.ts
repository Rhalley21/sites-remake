/** EDITE AQUI antes de publicar. Campos vazios aparecem como "a definir" no site. */
export const contact = {
  whatsapp: "", // só números, com 55 + DDD. Ex.: 5586999999999
  instagram: "", // usuário sem @
  email: "", // e-mail comercial
};

export const nav = [
  ["Início", "#inicio"],
  ["Serviços", "#servicos"],
  ["Processo", "#processo"],
  ["Planos", "#planos"],
  ["Contato", "#contato"],
] as const;

export const problems = [
  ["Design ultrapassado", "Quem entra percebe que o site parou no tempo e estende essa impressão para a empresa."],
  ["Site desorganizado", "Menus confusos e blocos soltos fazem o visitante desistir antes de entender a oferta."],
  ["Experiência ruim no celular", "Texto minúsculo, botões apertados e páginas que exigem zoom."],
  ["Carregamento lento", "Cada segundo de espera é uma chance de a pessoa voltar para a busca."],
  ["Informações difíceis de encontrar", "Serviços, horários e endereço escondidos em páginas que ninguém abre."],
  ["Poucos caminhos para contato", "O cliente se interessa, mas não acha onde chamar."],
  ["Aparência abaixo da sua qualidade", "O atendimento é ótimo, mas o site não mostra isso."],
] as const;

export const services = [
  ["Redesign visual", "Modernização completa da aparência do site."],
  ["Responsividade", "Adaptação para computadores, tablets e celulares."],
  ["Experiência do usuário", "Melhoria da navegação e organização das informações."],
  ["Desempenho", "Otimização de imagens, recursos e carregamento."],
  ["Integração com WhatsApp", "O contato entre sua empresa e o cliente a um toque."],
  ["SEO básico", "Melhoria da estrutura técnica e dos elementos essenciais para os mecanismos de busca."],
  ["Desenvolvimento de páginas", "Criação e reorganização de páginas institucionais e comerciais."],
] as const;

export const steps = [
  ["Análise do site atual", "Olhamos o que funciona, o que atrapalha e o que seu cliente procura."],
  ["Planejamento da reformulação", "Definimos páginas, conteúdo, prioridades e o caminho até o contato."],
  ["Desenvolvimento do novo design", "Construímos o novo site, pensado primeiro para o celular."],
  ["Aprovação e ajustes", "Você navega, comenta e aprova antes de qualquer publicação."],
  ["Publicação do novo site", "Colocamos no ar no seu domínio e conferimos links e formulários."],
] as const;

export const plans = [
  {
    name: "Essencial",
    text: "Para atualizar a imagem de um site simples.",
    items: ["Modernização visual", "Responsividade", "Organização das informações", "Botão de WhatsApp", "Melhorias básicas de navegação"],
  },
  {
    name: "Profissional",
    text: "Para sites com várias páginas que precisam trazer contatos.",
    items: ["Tudo do plano Essencial", "Reformulação de múltiplas páginas", "Otimização de desempenho", "SEO básico", "Melhorias na experiência do usuário", "Animações e elementos visuais personalizados"],
    featured: true,
  },
  {
    name: "Completo",
    text: "Para quem quer repensar o site por inteiro.",
    items: ["Tudo do plano Profissional", "Redesign completo", "Identidade visual aplicada ao site", "Recursos interativos personalizados", "Elementos visuais avançados", "Integrações conforme necessidade", "Suporte pós-publicação conforme contrato"],
  },
];

export const strengths = [
  ["Projetos personalizados", "O desenho parte do seu negócio, não de um modelo pronto."],
  ["Design moderno", "Visual atual, legível e coerente com a sua marca."],
  ["Desenvolvimento responsivo", "A mesma qualidade do monitor grande ao celular de entrada."],
  ["Atenção aos detalhes", "Espaçamento, textos, links e estados conferidos um a um."],
  ["Comunicação direta", "Você fala com quem está fazendo o seu projeto."],
  ["Soluções sob medida", "Cada empresa recebe o que precisa, sem recurso sobrando."],
] as const;

export const faq = [
  ["Preciso trocar meu domínio?", "Não. O novo site pode ser publicado no endereço que você já usa. Só é preciso ter acesso à conta onde o domínio está registrado."],
  ["Vocês conseguem reformular qualquer site?", "A maioria, sim. Sites presos a plataformas fechadas podem precisar ser reconstruídos em outra tecnologia. A análise inicial mostra qual é o seu caso."],
  ["O site continuará aparecendo no Google?", "Preservamos os endereços importantes ou criamos redirecionamentos e cuidamos da estrutura técnica. Nenhuma empresa pode garantir posição nos resultados, e oscilações após uma mudança são possíveis."],
  ["Quanto tempo demora a reformulação?", "Depende do número de páginas, dos recursos e da rapidez no envio de conteúdo. O prazo é informado junto com o orçamento."],
  ["Posso solicitar alterações?", "Sim. Há uma etapa de aprovação e ajustes antes da publicação. A quantidade de revisões fica registrada na proposta."],
  ["Preciso contratar hospedagem?", "Todo site precisa estar hospedado. Se você já tem um serviço adequado, ele pode ser mantido; se não, indicamos opções compatíveis com o projeto."],
  ["Vocês também desenvolvem sites do zero?", "Sim. Criamos páginas institucionais e comerciais mesmo para quem ainda não tem site."],
  ["Como funciona o orçamento?", "Você conta o que precisa, analisamos o site atual e enviamos uma proposta com escopo, prazo e valor. Não trabalhamos com preço fixo antes dessa análise."],
] as const;
