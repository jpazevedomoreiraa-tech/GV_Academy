// ============================================================================
//  GV Academy — Estrutura oficial do curso "IA & Claude"
//  Minicurso Interno — 12 módulos · 48 episódios (numeração global 1–48).
//
//  Os campos `podcastUrl` e `pdfUrl` estão vazios por enquanto —
//  preencha quando os conteúdos forem publicados.
// ============================================================================

export interface Episode {
  /** Slug único para URL, ex.: "o-que-e-inteligencia-artificial" */
  slug: string;
  /** Número GLOBAL do episódio (1–48) */
  number: number;
  /** Título curto do episódio */
  title: string;
  /** Tópicos abordados — exibidos no card "TÓPICOS ABORDADOS" */
  topics: string[];
  /** Link do podcast/áudio (opcional) */
  podcastUrl?: string;
  /** Link do PDF de apoio (opcional) */
  pdfUrl?: string;
  /** Duração estimada em minutos (opcional) */
  durationMin?: number;
}

export interface Module {
  /** Slug único para URL, ex.: "fundamentos-de-ia-e-llms" */
  slug: string;
  /** Número do módulo (1–12) */
  number: number;
  /** Título do módulo */
  title: string;
  /** Subtítulo exibido na página da aula */
  subtitle: string;
  /** Lista de episódios */
  episodes: Episode[];
}

export const COURSE_META = {
  title: 'IA & Claude',
  subtitle: 'Minicurso Interno',
  get totalEpisodes() {
    return course.reduce((acc, m) => acc + m.episodes.length, 0);
  }
};

// ----------------------------------------------------------------------------
export const course: Module[] = [
  {
    number: 1,
    slug: 'fundamentos-de-ia-e-llms',
    title: 'Fundamentos de IA e LLMs',
    subtitle: 'Bases conceituais para começar bem',
    episodes: [
      {
        number: 1,
        slug: 'o-que-e-inteligencia-artificial',
        title: 'O que é Inteligência Artificial?',
        topics: [
          'Conceitos básicos de IA',
          'Diferença entre IA tradicional e IA generativa',
          'Exemplos práticos do dia a dia'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=17_EID5SB7SPa4E6zuNEAx-v2H2RVy7RT'
      },
      {
        number: 2,
        slug: 'entendendo-llms',
        title: 'Entendendo LLMs',
        topics: [
          'O que são Large Language Models',
          'Como os LLMs são treinados',
          'Capacidades e limitações dos modelos'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1ADfSVrDWsOLRInLVLBP7p0ICWY3vPtGs'
      },
      {
        number: 3,
        slug: 'a-evolucao-das-ias-generativas',
        title: 'A Evolução das IAs Generativas',
        topics: [
          'Linha do tempo dos modelos mais relevantes',
          'Dos primeiros transformers ao Claude',
          'Multimodalidade e raciocínio avançado'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=10H3QVai8CWJZgzV-haWYfJYk_iOZPvWv'
      },
      {
        number: 4,
        slug: 'consumo-e-impacto-das-ias',
        title: 'Consumo e Impacto das IAs',
        topics: [
          'Custos computacional e ambiental',
          'Impacto em mercados e profissões',
          'IA no contexto do Grupo Velas'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1D0Qo7z5yMZ47RLE4_iypzLcocpv31asE'
      }
    ]
  },

  {
    number: 2,
    slug: 'estruturacao-de-dados',
    title: 'Estruturação de Dados',
    subtitle: 'Dados bem organizados geram melhores resultados',
    episodes: [
      {
        number: 5,
        slug: 'organizacao-de-informacoes',
        title: 'Organização de Informações',
        topics: [
          'Por que organização importa para a IA',
          'Hierarquia e categorização',
          'Boas práticas de nomenclatura'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1ztkvjV3MSkooK8ERtR_ZVvxv_0ZIR7Br'
      },
      {
        number: 6,
        slug: 'preparacao-de-dados-para-ia',
        title: 'Preparação de Dados para IA',
        topics: [
          'Limpeza e padronização',
          'Formatos recomendados (CSV, JSON, Markdown)',
          'Sensibilidade de dados e LGPD'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1_qoboPzDGUpyJENI5GZb6zO8b8I7UZVU'
      },
      {
        number: 7,
        slug: 'padroes-de-dados-efetivos',
        title: 'Padrões de Dados Efetivos',
        topics: [
          'Estruturas que a IA entende bem',
          'Contexto mínimo x contexto ideal',
          'Templates do Grupo Velas'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1Sx8BZ7_YSLXgrbnsFCyS3DKwPOINc1wl'
      }
    ]
  },

  {
    number: 3,
    slug: 'introducao-ao-claude',
    title: 'Introdução ao Claude',
    subtitle: 'Conhecendo a família de modelos da Anthropic',
    episodes: [
      {
        number: 8,
        slug: 'conhecendo-claude',
        title: 'Conhecendo Claude',
        topics: [
          'História e filosofia da Anthropic',
          'Família Opus, Sonnet e Haiku',
          'Diferenciais no mercado'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1B1tBPkB1ra3nobHZ2d6SZGCnjujbLMQh'
      },
      {
        number: 9,
        slug: 'primeiros-passos',
        title: 'Primeiros Passos',
        topics: [
          'Acesso ao Claude.ai e ao Cowork',
          'Interface e principais atalhos',
          'Criando sua primeira conversa produtiva'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1mbUexCoPVqWDsio82-RYWbyKVyDWGf0o'
      },
      {
        number: 10,
        slug: 'conversas-e-contexto',
        title: 'Conversas e Contexto',
        topics: [
          'Como o Claude usa o histórico',
          'Quando abrir uma nova conversa',
          'Evitando contaminação de contexto'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1KMG12MLdD-yQGvcwnZjihC81J7PE2wpJ'
      }
    ]
  },

  {
    number: 4,
    slug: 'funcionalidades-essenciais-do-claude',
    title: 'Funcionalidades Essenciais do Claude',
    subtitle: 'Ferramentas que fazem diferença no dia a dia',
    episodes: [
      {
        number: 11,
        slug: 'busca-e-pesquisa-na-web',
        title: 'Busca e Pesquisa na Web',
        topics: [
          'Quando usar a busca web',
          'Curadoria e verificação de fontes',
          'Casos de uso no Grupo Velas'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1OS7-DW6oRMyY7E-BeaHWJJXi1F22E3DU'
      },
      {
        number: 12,
        slug: 'upload-de-arquivos',
        title: 'Upload de Arquivos',
        topics: [
          'Formatos suportados',
          'Extraindo dados de PDFs e planilhas',
          'Limites e boas práticas'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1pb11qVjWcVLICv2ituayrp64rdR4tXpG'
      },
      {
        number: 13,
        slug: 'criando-imagens',
        title: 'Criando Imagens',
        topics: [
          'Geração e edição com IA',
          'Alinhamento com a identidade Velas',
          'Boas práticas de uso'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1whgQQMFnJsCjwQvfh5_TAWs8-zQqT-eb'
      },
      {
        number: 14,
        slug: 'historico-e-memoria',
        title: 'Histórico e Memória',
        topics: [
          'Projects e memória de longo prazo',
          'Organização por contexto',
          'Privacidade e governança'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1IE2qv3CCzawG3PFbBx6sR_s2-7XWLhE3'
      }
    ]
  },

  {
    number: 5,
    slug: 'artefatos-e-criacao-de-conteudo',
    title: 'Artefatos e Criação de Conteúdo',
    subtitle: 'Do rascunho ao material pronto para compartilhar',
    episodes: [
      {
        number: 15,
        slug: 'introducao-aos-artefatos',
        title: 'Introdução aos Artefatos',
        topics: [
          'O que são artefatos do Claude',
          'Quando o artefato é melhor que o chat',
          'Fluxo de iteração e versionamento'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1rSwdcSE5O2GQ1A9Je6ah-wycNQBHECYW'
      },
      {
        number: 16,
        slug: 'criando-documentos',
        title: 'Criando Documentos',
        topics: [
          'Documentos Word profissionais',
          'Templates do Grupo Velas',
          'Revisão e formatação'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1hp8v44kqkYVkTeZ7pk8rqaD_-AcxWzvr'
      },
      {
        number: 17,
        slug: 'codigo-e-scripts',
        title: 'Código e Scripts',
        topics: [
          'Gerando código de qualidade',
          'Testes e validação',
          'Boas práticas para não-devs'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1LsRUyINFJGiOOm5ss4yvsj1uiUW6MAES'
      },
      {
        number: 18,
        slug: 'design-e-visualizacao',
        title: 'Design e Visualização',
        topics: [
          'Gráficos, diagramas e SVG',
          'Aplicando o design system Velas',
          'Casos para comitês e reuniões'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1FuVx5KMpkd4eqZ9TKtFVrU5N3jOcjT4q'
      },
      {
        number: 19,
        slug: 'apresentacoes-e-relatorios',
        title: 'Apresentações e Relatórios',
        topics: [
          'Estrutura narrativa de decks',
          'Geração em PPTX com padrão Velas',
          'Relatórios executivos'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1gSINeO3NSe521igHMGF0ubuxNd6kNfnv'
      }
    ]
  },

  {
    number: 6,
    slug: 'tecnicas-avancadas-de-prompting',
    title: 'Técnicas Avançadas de Prompting',
    subtitle: 'Tirando o máximo do modelo',
    episodes: [
      {
        number: 20,
        slug: 'anatomia-de-um-prompt-efetivo',
        title: 'Anatomia de um Prompt Efetivo',
        topics: [
          'Papel, tarefa, contexto e formato',
          'Exemplos positivos e negativos',
          'Checklist do Grupo Velas'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1huxRuaIz7fVYXelG38Mlnv1TTASoGk-j'
      },
      {
        number: 21,
        slug: 'chain-of-thought',
        title: 'Chain of Thought (CoT)',
        topics: [
          'Pensamento passo a passo',
          'Quando forçar raciocínio explícito',
          'Reduzindo alucinações'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1y7Yh7jWR6X8iMZedMss0d9mCHqH7s7Kn'
      },
      {
        number: 22,
        slug: 'few-shot-prompting',
        title: 'Few-Shot Prompting',
        topics: [
          'Quando e quantos exemplos usar',
          'Diversidade e representatividade',
          'Evitando vieses'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1lDCngrHikcUmqSKi-pWDpjXxu1M5zQaH'
      },
      {
        number: 23,
        slug: 'sistemas-de-prompt',
        title: 'Sistemas de Prompt',
        topics: [
          'System prompts poderosos',
          'Controle de tom, estilo e voz',
          'Personas internas do Grupo Velas'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1FhkfeWUn01oZdgaOhoy1XzyHQnartonj'
      },
      {
        number: 24,
        slug: 'tratamento-de-erros-e-refinamento',
        title: 'Tratamento de Erros e Refinamento',
        topics: [
          'Diagnóstico de respostas ruins',
          'Ciclo iterativo de refinamento',
          'Versionamento de prompts'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1ZPWDIKvQhvCAI4m0jM5jcC9aswH9LWGA'
      }
    ]
  },

  {
    number: 7,
    slug: 'automacao-com-skills-e-agentes',
    title: 'Automação com Skills e Agentes',
    subtitle: 'Do chat pontual ao agente autônomo',
    episodes: [
      {
        number: 25,
        slug: 'introducao-a-agentes',
        title: 'Introdução a Agentes',
        topics: [
          'O que são agentes de IA',
          'Quando usar agentes vs. prompts',
          'Riscos e salvaguardas'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1ZkXw7GqXVVx8t1B99hkmLkjJT7IHgSLD'
      },
      {
        number: 26,
        slug: 'criando-skills-basicos',
        title: 'Criando Skills Básicos',
        topics: [
          'Conceito de Skill no ecossistema Claude',
          'Estrutura de pasta e SKILL.md',
          'Publicando para o time'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=19c21oQo95UicexiAyojDxHBCSKVfSQQ_'
      },
      {
        number: 27,
        slug: 'integracoes-e-apis',
        title: 'Integrações e APIs',
        topics: [
          'Conectando sistemas do Grupo Velas',
          'Uso do MCP (Model Context Protocol)',
          'Boas práticas de segurança'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1IBeM6PiGYHcLBn2yBxd_GMlEGWQo1HVS'
      },
      {
        number: 28,
        slug: 'workflows-complexos',
        title: 'Workflows Complexos',
        topics: [
          'Orquestração de múltiplas skills',
          'Humanos no loop',
          'Observabilidade e métricas'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1zny7yYSsI-MZJIdCaahdWEf4eT-v9ZXH'
      }
    ]
  },

  {
    number: 8,
    slug: 'claude-para-produtividade',
    title: 'Claude para Produtividade',
    subtitle: 'Aplicando no dia a dia das áreas do Grupo',
    episodes: [
      {
        number: 29,
        slug: 'escrita-e-comunicacao',
        title: 'Escrita e Comunicação',
        topics: [
          'E-mails e mensagens internas',
          'Revisão e tom adequado',
          'Comunicados oficiais'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1AjCNwPeaF1oCGcEsLoLjVVXTvdj2TFWi'
      },
      {
        number: 30,
        slug: 'analise-de-dados',
        title: 'Análise de Dados',
        topics: [
          'Exploração rápida de planilhas',
          'Geração de insights e gráficos',
          'Validação crítica dos resultados'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1TNRfvkZCq6sM62QT1fQ0Q3DNR6aYR7ls'
      },
      {
        number: 31,
        slug: 'pesquisa-e-aprendizado',
        title: 'Pesquisa e Aprendizado',
        topics: [
          'Estudo acelerado de temas novos',
          'Resumos e comparações',
          'Fontes confiáveis e citações'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1MghT_xkCV6gCD5RiXlZ3FbFfm_2ti_et'
      },
      {
        number: 32,
        slug: 'prototipagem-rapida',
        title: 'Prototipagem Rápida',
        topics: [
          'Protótipos em HTML/React',
          'Simulações de processos',
          'Validação com stakeholders'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1Ni-zYqK4BDQf2tvAbtFpMNZgthdaxM8l'
      }
    ]
  },

  {
    number: 9,
    slug: 'desenvolvimento-com-claude-api',
    title: 'Desenvolvimento com Claude API',
    subtitle: 'Para o time de tecnologia',
    episodes: [
      {
        number: 33,
        slug: 'introducao-a-claude-api',
        title: 'Introdução à Claude API',
        topics: [
          'Chaves, autenticação e SDK',
          'Modelos e preços',
          'Primeira chamada funcional'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1CNRe5xrTqsJNsVZLWVuojWJC47AvgeG-'
      },
      {
        number: 34,
        slug: 'integrando-em-aplicacoes',
        title: 'Integrando em Aplicações',
        topics: [
          'Arquiteturas recomendadas',
          'Padrões de UX com streaming',
          'Casos reais do Grupo Velas'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1ALv4KP1GV45vccKYH65bNj9MusiJ8SOR'
      },
      {
        number: 35,
        slug: 'casos-de-uso-avancados',
        title: 'Casos de Uso Avançados',
        topics: [
          'Tool use e orquestração',
          'Agentes dentro dos produtos',
          'Guardrails de segurança'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1RxXWMszzblgdSUjiD6I7IjUS_bOx_b-H'
      },
      {
        number: 36,
        slug: 'otimizacao-e-performance',
        title: 'Otimização e Performance',
        topics: [
          'Controle de custos e latência',
          'Cacheamento e prompt design',
          'Avaliações contínuas (evals)'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1epWFMvwfAWJQq_BgxjhEu4P_90yFgsBe'
      }
    ]
  },

  {
    number: 10,
    slug: 'casos-de-uso-praticos',
    title: 'Casos de Uso Práticos',
    subtitle: 'IA resolvendo problemas reais do Grupo',
    episodes: [
      {
        number: 37,
        slug: 'claude-para-marketing',
        title: 'Claude para Marketing',
        topics: [
          'Briefings e campanhas',
          'Variações A/B e conteúdo',
          'Revisão de marca'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1xhyRt116wmAIw3kqPmCbZK0NdDSZTyGj'
      },
      {
        number: 38,
        slug: 'claude-para-vendas',
        title: 'Claude para Vendas',
        topics: [
          'Propostas personalizadas',
          'Qualificação de leads',
          'Follow-up inteligente'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1tMAH6ORKMUr36QY0XZw_8EQ_lZtOL4gj'
      },
      {
        number: 39,
        slug: 'claude-para-desenvolvimento',
        title: 'Claude para Desenvolvimento',
        topics: [
          'Geração e revisão de código',
          'Debug assistido',
          'Pair programming com IA'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1KtFJIqiy3Hc3cFZ5FpMtNKXt81POSPt8'
      },
      {
        number: 40,
        slug: 'claude-para-educacao',
        title: 'Claude para Educação',
        topics: [
          'Trilhas personalizadas',
          'Avaliação formativa',
          'Treinamentos internos'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1ToR2BeLsQeymEJd0-hkGSibd4_GgYY_S'
      },
      {
        number: 41,
        slug: 'integracoes-completas',
        title: 'Integrações Completas',
        topics: [
          'Fluxos fim a fim entre áreas',
          'Conectores e automações',
          'Medindo ROI'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1wWy7mvsazohBL_9-vtUlZ3mw5WZJuVYr'
      }
    ]
  },

  {
    number: 11,
    slug: 'seguranca-etica-e-boas-praticas',
    title: 'Segurança, Ética e Boas Práticas',
    subtitle: 'Usando IA com responsabilidade',
    episodes: [
      {
        number: 42,
        slug: 'seguranca-de-dados',
        title: 'Segurança de Dados',
        topics: [
          'Classificação de informações',
          'O que nunca colocar em prompts',
          'Política do Grupo Velas'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=19ga9fReBVqxIepzjCO3SvXDWW98rHKdS'
      },
      {
        number: 43,
        slug: 'limitacoes-e-etica',
        title: 'Limitações e Ética',
        topics: [
          'Vieses e alucinações',
          'Impacto em decisões humanas',
          'Transparência e accountability'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=185XeGZxc0S8iHNoueYcyQRQ9hv73dmZ8'
      },
      {
        number: 44,
        slug: 'boas-praticas',
        title: 'Boas Práticas',
        topics: [
          'Checklist antes de publicar',
          'Revisão humana obrigatória',
          'Documentação dos casos'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1VLizKbEU8I9gmQdRzuM-OSBjTH8JDQDA'
      },
      {
        number: 45,
        slug: 'tendencias-futuras',
        title: 'Tendências Futuras',
        topics: [
          'Próximos passos da IA',
          'O que vem pela frente na Anthropic',
          'Preparação contínua do time Velas'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1T9D_0HQyL_inTRHGEdfF4ZYhRmjXMcFg'
      }
    ]
  },

  {
    number: 12,
    slug: 'projeto-final-e-consolidacao',
    title: 'Projeto Final e Consolidação',
    subtitle: 'Aplicando tudo em um desafio real',
    episodes: [
      {
        number: 46,
        slug: 'planeje-seu-projeto-final',
        title: 'Planeje seu Projeto Final',
        topics: [
          'Escolhendo um problema real da sua área',
          'Definição de escopo e métricas',
          'Validação com o líder imediato'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=16fSBw7GMubb4-LZX-JKamEBhBnj85aqS'
      },
      {
        number: 47,
        slug: 'implementacao-guiada',
        title: 'Implementação Guiada',
        topics: [
          'Construindo a solução com Claude',
          'Iterações e testes',
          'Checkpoint com a banca'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1JoCNVbkebsifRdWu_Nr27tL5Q6wj-NUI'
      },
      {
        number: 48,
        slug: 'apresentacao-e-licoes-aprendidas',
        title: 'Apresentação e Lições Aprendidas',
        topics: [
          'Pitch do projeto em 5 minutos',
          'Resultados e aprendizados',
          'Próximos passos e escala'
        ],
        pdfUrl: 'https://drive.google.com/uc?export=download&id=1JzL5o7TLJeysDn2ISPcQLCOQKUQtYOCZ'
      }
    ]
  }
];

// ----------------------------------------------------------------------------
// Helpers de navegação
// ----------------------------------------------------------------------------
export interface EpisodeRef {
  module: Module;
  episode: Episode;
}

export function findEpisode(
  moduleSlug: string,
  epSlug: string
): EpisodeRef | null {
  const mod = course.find((m) => m.slug === moduleSlug);
  if (!mod) return null;
  const ep = mod.episodes.find((e) => e.slug === epSlug);
  if (!ep) return null;
  return { module: mod, episode: ep };
}

export function flatEpisodes(): EpisodeRef[] {
  const list: EpisodeRef[] = [];
  course.forEach((m) => m.episodes.forEach((e) => list.push({ module: m, episode: e })));
  return list;
}

export function neighbors(moduleSlug: string, epSlug: string) {
  const list = flatEpisodes();
  const idx = list.findIndex(
    (r) => r.module.slug === moduleSlug && r.episode.slug === epSlug
  );
  return {
    prev: idx > 0 ? list[idx - 1] : null,
    next: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null,
    index: idx,
    total: list.length
  };
}

export function firstEpisode(): EpisodeRef {
  return { module: course[0], episode: course[0].episodes[0] };
}
