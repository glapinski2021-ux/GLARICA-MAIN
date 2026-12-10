import { Software } from '../types/software';

export const INITIAL_SOFTWARES: Software[] = [
  {
    id: 'glarica-sentinel',
    slug: 'glarica-sentinel',
    name: 'GLARICA Sentinel',
    tagline: 'Guarda de integridade de sistema e firewall aplicativo para Windows.',
    description: 'Monitoramento em tempo real de processos, conexões de rede ativas e proteção avançada contra invasões no Windows 11 e 10.',
    longDescription: 'O GLARICA Sentinel foi desenvolvido especificamente para usuários que exigem visibilidade total sobre o que roda em seu sistema operacional Windows. Construído em código nativo de baixo nível sem consumo desnecessário de memória RAM, ele analisa portas abertas, conexões de saída suspeitas e valida a assinatura digital de cada processo ativo em tempo real.',
    category: 'Segurança & Rede',
    version: '3.4.2',
    releaseDate: '15 de Janeiro de 2026',
    updatedAt: '28 de Outubro de 2026',
    icon: 'ShieldCheck',
    screenshots: [
      '/src/assets/images/glarica_sentinel_ui_1794025144360.jpg'
    ],
    windowsCompatibility: 'Windows 11 / Windows 10 (Build 19044+) 64-bit',
    systemRequirements: {
      minimum: {
        os: 'Windows 10 64-bit (v21H2 ou posterior)',
        processor: 'Intel Core i3 4ª Geração / AMD Ryzen 3 ou equivalente',
        ram: '2 GB de memória RAM',
        storage: '180 MB de espaço disponível em disco',
        architecture: 'x64 / AMD64 nativo',
        additional: 'Privilégios de Administrador para monitoramento de pacotes WFP.'
      },
      recommended: {
        os: 'Windows 11 64-bit (v22H2 / 23H2 / 24H2)',
        processor: 'Intel Core i5 / AMD Ryzen 5 ou superior',
        ram: '4 GB ou mais',
        storage: '350 MB (para histórico de logs e diagnósticos)',
        architecture: 'x64 nativo com suporte a instruções AVX2',
        additional: 'Aceleração de hardware DirectX 11 para renderização do painel.'
      }
    },
    fileSize: '28.4 MB',
    fileType: '.exe (Instalador Autônomo com Certificado)',
    downloadFileName: 'GlaricaSentinel_v3.4.2_x64_Setup.exe',
    downloadUrl: '#download-glarica-sentinel',
    sha256: '9f83a4c172d8e4093bb182f04ac2913e61899db49a8820cfbb8194ad9538fa21',
    status: 'disponivel',
    developer: {
      name: 'Equipe de Segurança & Redes',
      organization: 'GLARICA CORP.',
      signatureStatus: 'Assinatura Digital SHA-256 Verificada'
    },
    features: [
      {
        title: 'Inspeção WFP (Windows Filtering Platform)',
        description: 'Bloqueio instantâneo de tráfego não autorizado sem recorrer a drivers instáveis de terceiros.'
      },
      {
        title: 'Verificador de Assinatura de Binários',
        description: 'Alerta imediato quando executáveis sem certificação tentam se injetar na inicialização do Windows.'
      },
      {
        title: 'Impacto Quase Nulo em Jogos e Renderização',
        description: 'Uso de CPU inferior a 0,3% em segundo plano, projetado para máxima eficiência energética.'
      },
      {
        title: 'Registro e Exportação Forense de Logs',
        description: 'Exportação com 1 clique para formatos JSON, CSV e relatórios técnicos em Markdown.'
      }
    ],
    changelog: [
      {
        version: 'v3.4.2',
        date: '28 de Outubro de 2026',
        isLatest: true,
        highlights: [
          'Otimização do subsistema de análise de soquetes TCP/UDP para Windows 11 24H2.',
          'Novo filtro rápido para processos da suíte Microsoft Office e navegadores.',
          'Correção na detecção de adaptadores virtuais de máquinas virtuais Hyper-V.'
        ]
      },
      {
        version: 'v3.3.0',
        date: '14 de Julho de 2026',
        highlights: [
          'Implementação do painel de telemetria de tráfego com gráficos de baixa latência.',
          'Suporte à execução silenciosa com parâmetros /VERYSILENT para administradores de TI.'
        ]
      },
      {
        version: 'v3.0.0',
        date: '15 de Janeiro de 2026',
        highlights: [
          'Reescrita do motor principal em C++20 com foco em desempenho multithread.',
          'Nova interface gráfica minimalista em modo escuro metálico.'
        ]
      }
    ],
    downloadsCount: 14280,
    featured: true
  },
  {
    id: 'glarica-flow',
    slug: 'glarica-flow',
    name: 'GLARICA Flow',
    tagline: 'Automação visual de rotinas e orquestração de arquivos no Windows.',
    description: 'Crie gatilhos automáticos, renomeação em massa, sincronização e pipelines de tarefas sem precisar programar.',
    longDescription: 'O GLARICA Flow é a solução definitiva para profissionais que repetem tarefas monótonas no Windows. Seja processando centenas de arquivos brutos, monitorando pastas por novos downloads, convertendo formatos ou enviando webhooks de integração, o Flow oferece um canvas de nós interativo que conecta ações do Windows com precisão milimétrica.',
    category: 'Automação & Produtividade',
    version: '2.1.0',
    releaseDate: '10 de Março de 2026',
    updatedAt: '28 de Outubro de 2026',
    icon: 'Workflow',
    screenshots: [
      '/src/assets/images/glarica_flow_ui_1794025144404.jpg'
    ],
    windowsCompatibility: 'Windows 11 / Windows 10 (64-bit)',
    systemRequirements: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Processador Dual Core 2.0 GHz ou superior',
        ram: '4 GB RAM',
        storage: '220 MB de espaço disponível',
        architecture: 'x64',
        additional: '.NET Desktop Runtime 8.0 (instalado automaticamente se necessário)'
      },
      recommended: {
        os: 'Windows 11 64-bit',
        processor: 'Processador Quad Core ou superior',
        ram: '8 GB RAM',
        storage: '500 MB em SSD',
        architecture: 'x64',
        additional: 'Aceleração gráfica Direct3D habilitada'
      }
    },
    fileSize: '34.1 MB',
    fileType: '.exe (Instalador Inteligente)',
    downloadFileName: 'GlaricaFlow_v2.1.0_Setup.exe',
    downloadUrl: '#download-glarica-flow',
    sha256: '4a1b9f62cd8e2098b174ac9188fa638a19de023f71948ba93217acde488219fa',
    status: 'disponivel',
    developer: {
      name: 'Divisão de Produtividade',
      organization: 'GLARICA CORP.',
      signatureStatus: 'Assinatura Digital SHA-256 Verificada'
    },
    features: [
      {
        title: 'Editor Visual de Nós em Fluxograma',
        description: 'Arraste blocos lógicos como Condições, Filtros, Ações de Arquivo e Notificações do Windows.'
      },
      {
        title: 'Disparadores por Eventos de Diretório',
        description: 'Execute ações no momento em que um arquivo for criado, modificado ou baixado em qualquer disco.'
      },
      {
        title: 'Integração Nativa com PowerShell e CMD',
        description: 'Invoque scripts do sistema diretamente dentro de nós de segurança protegidos por sandbox.'
      },
      {
        title: 'Execução Agendada e Serviço em Segundo Plano',
        description: 'Permite rodar fluxos mesmo com a tela de bloqueio do Windows ativada.'
      }
    ],
    changelog: [
      {
        version: 'v2.1.0',
        date: '28 de Outubro de 2026',
        isLatest: true,
        highlights: [
          'Novo nó de envio de webhooks REST e notificações toast nativas do Windows 11.',
          'Importação e exportação de templates de automação em formato .flw.',
          'Redução de 35% no tempo de inicialização a frio.'
        ]
      },
      {
        version: 'v2.0.0',
        date: '02 de Maio de 2026',
        highlights: [
          'Canvas de nós reestruturado com suporte a gestos de zoom contínuo.',
          'Adição de triggers de monitoramento do clipboard da área de transferência.'
        ]
      }
    ],
    downloadsCount: 11840,
    featured: true
  },
  {
    id: 'glarica-studio',
    slug: 'glarica-studio',
    name: 'GLARICA Studio Master',
    tagline: 'Processamento de áudio digital de ultra baixa latência e espectro em tempo real.',
    description: 'Estação de monitoramento de som com suporte nativo a drivers ASIO e WASAPI Exclusivo para Windows.',
    longDescription: 'Projetado para engenheiros de som, músicos e criadores que utilizam o ecossistema Windows. O GLARICA Studio Master faz o roteamento de áudio multicanal direto para os drivers de hardware com buffers de até 64 amostras, eliminando delay perceptível e garantindo visualização precisa de frequências de 20 Hz a 20.000 Hz.',
    category: 'Multimídia & Áudio',
    version: '4.0.1',
    releaseDate: '20 de Fevereiro de 2026',
    updatedAt: '26 de Outubro de 2026',
    icon: 'Radio',
    screenshots: [
      '/src/assets/images/glarica_studio_ui_1794025144743.jpg'
    ],
    windowsCompatibility: 'Windows 11 / Windows 10 (x64)',
    systemRequirements: {
      minimum: {
        os: 'Windows 10 64-bit (1909+)',
        processor: 'Intel Core i5 6ª Geração / AMD Ryzen 5',
        ram: '4 GB RAM',
        storage: '300 MB de espaço disponível',
        architecture: 'x64',
        additional: 'Dispositivo de saída compatível com WASAPI ou interface ASIO.'
      },
      recommended: {
        os: 'Windows 11 64-bit',
        processor: 'Intel Core i7 10ª Geração / AMD Ryzen 7 3700X ou superior',
        ram: '16 GB RAM',
        storage: '1 GB SSD',
        architecture: 'x64 com AVX/AVX2',
        additional: 'Interface de áudio externa USB/Thunderbolt com driver ASIO nativo.'
      }
    },
    fileSize: '58.7 MB',
    fileType: '.msi (Pacote de Instalação Corporativo)',
    downloadFileName: 'GlaricaStudioMaster_v4.0.1_x64.msi',
    downloadUrl: '#download-glarica-studio',
    sha256: 'bc941e73a00941df829ac4801fb29994c98099318ba8d2348ff98a1002341dce',
    status: 'disponivel',
    developer: {
      name: 'Laboratório de DSP & Áudio',
      organization: 'GLARICA CORP.',
      signatureStatus: 'Assinatura Digital SHA-256 Verificada'
    },
    features: [
      {
        title: 'Mecanismo DSP de Ponto Flutuante de 64 bits',
        description: 'Cálculo de headroom cristalino sem distorções de truncamento digital.'
      },
      {
        title: 'Analisador de Espectro Logarítmico em Alta Definição',
        description: 'Renderização fluida a 120 FPS utilizando DirectX para acompanhar transientes em tempo real.'
      },
      {
        title: 'Modo WASAPI Exclusivo com Auto-Sample Rate',
        description: 'Adapta a taxa de amostragem de 44.1 kHz até 192 kHz sem resampling degradante do Windows.'
      },
      {
        title: 'Suporte a Efeitos VST3 Selecionados',
        description: 'Carregamento leve de plugins de equalização e compressão para cadeia de monitoramento.'
      }
    ],
    changelog: [
      {
        version: 'v4.0.1',
        date: '26 de Outubro de 2026',
        isLatest: true,
        highlights: [
          'Suporte aprimorado para interfaces USB-C com taxas de 384 kHz.',
          'Novo tema de faders metálicos de alta precisão com ajuste fino via Scroll.',
          'Correção de conflito de clock em sistemas com múltiplos monitores.'
        ]
      },
      {
        version: 'v3.8.0',
        date: '04 de Abril de 2026',
        highlights: [
          'Implementação do visualizador de correlação de fase estéreo.',
          'Otimização do uso de memória para sessões de longa duração.'
        ]
      }
    ],
    downloadsCount: 8920,
    featured: true
  },
  {
    id: 'glarica-system-tuner',
    slug: 'glarica-system-tuner',
    name: 'GLARICA System Tuner',
    tagline: 'Calibração de latência de hardware, otimização de CPU e limpeza avançada de cache.',
    description: 'Diagnóstico detalhado de DPC Latency, agendador de threads e ajuste refinado de parâmetros do Windows.',
    longDescription: 'O GLARICA System Tuner é um utilitário técnico focado em extrair estabilidade máxima do hardware no Windows. Identifica gargalos de interrupção de drivers (ISR/DPC), calibra o timer de alta precisão HPET, desativa telemetrias intrusivas de terceiros e otimiza a fila de I/O de unidades NVMe.',
    category: 'Utilitários do Sistema',
    version: '1.9.5',
    releaseDate: '05 de Março de 2026',
    updatedAt: '25 de Outubro de 2026',
    icon: 'Cpu',
    screenshots: [
      '/src/assets/images/glarica_tuner_ui_1794025144974.jpg'
    ],
    windowsCompatibility: 'Windows 11 / Windows 10 (x64 / ARM64)',
    systemRequirements: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Qualquer processador compatível com arquitetura x86_64 ou ARM64',
        ram: '1 GB RAM',
        storage: '45 MB livres',
        architecture: 'x64 / ARM64',
        additional: 'Execução com privilégios elevados para acesso aos registros de hardware.'
      },
      recommended: {
        os: 'Windows 11 64-bit (qualquer compilação moderna)',
        processor: 'Processadores modernos com arquitetura híbrida (P-cores e E-cores)',
        ram: '2 GB RAM',
        storage: '80 MB em SSD',
        architecture: 'x64 nativo',
        additional: 'Suporte a ACPI 5.0+'
      }
    },
    fileSize: '18.2 MB',
    fileType: '.zip (Versão Portátil — Sem necessidade de instalação)',
    downloadFileName: 'GlaricaSystemTuner_v1.9.5_Portable_x64.zip',
    downloadUrl: '#download-glarica-tuner',
    sha256: '72e3914a1c5d0892bf3901ca94892c904fa1883be0958190dcae987103289091',
    status: 'disponivel',
    developer: {
      name: 'Engenharia de Kernel & Otimização',
      organization: 'GLARICA CORP.',
      signatureStatus: 'Assinatura Digital SHA-256 Verificada'
    },
    features: [
      {
        title: 'Monitor de Latência DPC e Tempo Real',
        description: 'Descubra exatamente qual driver está provocando micro-travamentos ou stuttering no Windows.'
      },
      {
        title: 'Gerenciador de Alocação de P-Core e E-Core',
        description: 'Direcione tarefas prioritárias aos núcleos de alta performance para máxima resposta.'
      },
      {
        title: 'Limpeza Cirúrgica de Cache do Sistema',
        description: 'Liberação de Working Set e cache Standby sem reiniciar o computador.'
      },
      {
        title: '100% Portátil e Sem Resíduos no Registro',
        description: 'Execute diretamente de um pendrive sem criar serviços indesejados no Windows.'
      }
    ],
    changelog: [
      {
        version: 'v1.9.5',
        date: '25 de Outubro de 2026',
        isLatest: true,
        highlights: [
          'Suporte inicial aos novos processadores Intel Core Ultra e AMD Ryzen 9000.',
          'Novo medidor de jitter de temporizador multimídia (QueryPerformanceCounter).',
          'Exportação de diagnóstico em formato HTML autônomo com gráficos incorporados.'
        ]
      },
      {
        version: 'v1.8.0',
        date: '12 de Junho de 2026',
        highlights: [
          'Otimização do parser de eventos ETW do Windows para consumir menos CPU.',
          'Aprimoramento das recomendações de plano de energia.'
        ]
      }
    ],
    downloadsCount: 19450,
    featured: true
  },
  {
    id: 'glarica-vault',
    slug: 'glarica-vault',
    name: 'GLARICA Vault Shield',
    tagline: 'Criptografia militar de arquivos locais e partições com integração ao menu de contexto.',
    description: 'Proteja diretórios inteiros e dados confidenciais com cifra AES-256-GCM autenticada no Windows.',
    longDescription: 'O GLARICA Vault Shield fornece criptografia transparente e ultrarrápida diretamente no Windows Explorer. Com integração ao menu de contexto através de clique com botão direito, você protege arquivos confidenciais em segundos, com suporte a derivação de chaves Argon2id e bloqueio automático por inatividade.',
    category: 'Segurança & Rede',
    version: '2.0.4',
    releaseDate: '18 de Fevereiro de 2026',
    updatedAt: '20 de Outubro de 2026',
    icon: 'Lock',
    screenshots: [],
    windowsCompatibility: 'Windows 11 / Windows 10 (64-bit)',
    systemRequirements: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Processador x64 com suporte a instruções AES-NI',
        ram: '2 GB RAM',
        storage: '90 MB de espaço disponível',
        architecture: 'x64',
        additional: 'Suporte a teclado físico ou Windows Hello (opcional).'
      },
      recommended: {
        os: 'Windows 11 64-bit',
        processor: 'Processador moderno com módulo TPM 2.0 ativado',
        ram: '4 GB RAM',
        storage: '200 MB',
        architecture: 'x64',
        additional: 'Suporte a autenticação biométrica via Windows Hello.'
      }
    },
    fileSize: '22.6 MB',
    fileType: '.exe (Instalador com Extensão de Shell)',
    downloadFileName: 'GlaricaVault_v2.0.4_x64_Setup.exe',
    downloadUrl: '#download-glarica-vault',
    sha256: '51d200ac89e378904bb91230fa9824cda98234ff901238aaef9812450912ab56',
    status: 'disponivel',
    developer: {
      name: 'Segurança Criptográfica',
      organization: 'GLARICA CORP.',
      signatureStatus: 'Assinatura Digital SHA-256 Verificada'
    },
    features: [
      {
        title: 'Criptografia de Disco & Arquivos AES-256-GCM',
        description: 'Proteção contra adulterações com tags de integridade criptográfica.'
      },
      {
        title: 'Derivação de Chaves com Argon2id',
        description: 'Resistência de ponta contra ataques de força bruta baseados em GPU e FPGA.'
      },
      {
        title: 'Integração Nativa ao Windows 11 Shell',
        description: 'Menu contextual moderno com ações "Criptografar com Vault" e "Descriptografar".'
      },
      {
        title: 'Triturador de Arquivos com Sobregravação',
        description: 'Exclusão permanente de dados em conformidade com o padrão DoD 5220.22-M.'
      }
    ],
    changelog: [
      {
        version: 'v2.0.4',
        date: '20 de Outubro de 2026',
        isLatest: true,
        highlights: [
          'Integração opcional com o Windows Hello para desbloqueio por PIN ou biometria.',
          'Suporte a criação de contêineres virtuais montados como unidade de disco virtual.'
        ]
      }
    ],
    downloadsCount: 7630,
    featured: false
  },
  {
    id: 'glarica-hexa-terminal',
    slug: 'glarica-hexa-terminal',
    name: 'GLARICA Hexa Terminal',
    tagline: 'Emulador de console GPU-acelerado com suporte a múltiplos perfis e multiplexador nativo.',
    description: 'Interface de linha de comando para administradores e desenvolvedores com renderização DirectWrite e abas.',
    longDescription: 'O GLARICA Hexa Terminal revoluciona o trabalho em terminal no Windows. Ele oferece velocidade de renderização incomparável graças ao pipeline DirectX 12, painéis divididos horizontais e verticais, suporte a fontes Nerd Fonts com ligaduras completas e integração perfeita com WSL2, PowerShell 7 e Git Bash.',
    category: 'Ferramentas do Desenvolvedor',
    version: '1.5.0',
    releaseDate: '12 de Maio de 2026',
    updatedAt: '18 de Outubro de 2026',
    icon: 'Terminal',
    screenshots: [],
    windowsCompatibility: 'Windows 11 / Windows 10 (Build 19041+) 64-bit',
    systemRequirements: {
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Processador x64 dual-core',
        ram: '2 GB RAM',
        storage: '120 MB',
        architecture: 'x64',
        additional: 'GPU com suporte a DirectX 11 Feature Level 10_0'
      },
      recommended: {
        os: 'Windows 11 64-bit',
        processor: 'Processador moderno',
        ram: '4 GB RAM',
        storage: '250 MB',
        architecture: 'x64',
        additional: 'GPU dedicada com DirectX 12 para renderização a 144Hz+'
      }
    },
    fileSize: '31.0 MB',
    fileType: '.exe (Instalador ou Portátil)',
    downloadFileName: 'GlaricaHexaTerminal_v1.5.0_x64.exe',
    downloadUrl: '#download-glarica-hexa',
    sha256: '38a9bc18e00192a49b29184019a28409ff091823bbda9823901baef4819488a0',
    status: 'disponivel',
    developer: {
      name: 'Ferramentas de Engenharia de Software',
      organization: 'GLARICA CORP.',
      signatureStatus: 'Assinatura Digital SHA-256 Verificada'
    },
    features: [
      {
        title: 'Renderização Acelerada por GPU DirectWrite',
        description: 'Rolagem sem tearing mesmo em saídas de texto contendo milhões de linhas.'
      },
      {
        title: 'Divisão de Painéis (Splits) e Abas Flexíveis',
        description: 'Organize comandos, logs e sessões SSH lado a lado com atalhos de teclado ágeis.'
      },
      {
        title: 'Perfis Pré-configurados para WSL2 e PowerShell',
        description: 'Detecção automática de distribuições Linux instaladas na máquina.'
      },
      {
        title: 'Personalização Estética Metálica & Minimalista',
        description: 'Cores calibradas para leitura prolongada com opacidade e blur Mica do Windows 11.'
      }
    ],
    changelog: [
      {
        version: 'v1.5.0',
        date: '18 de Outubro de 2026',
        isLatest: true,
        highlights: [
          'Suporte ao efeito de translucidez Mica do Windows 11 no cabeçalho das abas.',
          'Novo buffer circular otimizado com busca regex ultrarrápida.',
          'Correção na renderização de glifos compostos Unicode 15.'
        ]
      }
    ],
    downloadsCount: 15900,
    featured: false
  }
];
