// Extra detail per case study (slug -> tech stack, main features, screenshots in the "alio-site" bucket).
// Client projects stay anonymous: never add a client name, logo or screenshot here.
export interface ProjectMedia {
  own: boolean;
  tech: string[];
  features: { pt: string; en: string }[];
  shots: { src: string; pt: string; en: string }[];
}

export const PROJECT_MEDIA: Record<string, ProjectMedia> = {
  "booka-it": {
    "own": true,
    "tech": [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Fastify",
      "PostgreSQL",
      "Drizzle ORM",
      "Pyodide"
    ],
    "features": [
      {
        "pt": "Programas guiados de programação",
        "en": "Guided programming tracks"
      },
      {
        "pt": "Exercícios corrigidos por testes no próprio navegador",
        "en": "Exercises checked by tests in the browser"
      },
      {
        "pt": "Tutor que orienta com perguntas e pistas",
        "en": "A tutor that guides with questions and hints"
      },
      {
        "pt": "Plano de estudo adaptado ao seu tempo",
        "en": "A study plan that fits your time"
      }
    ],
    "shots": [
      {
        "src": "/media/projects/booka-it/1.webp",
        "pt": "Página inicial",
        "en": "Home page"
      },
      {
        "src": "/media/projects/booka-it/2.webp",
        "pt": "Plano de estudo do aluno",
        "en": "Learner study plan"
      },
      {
        "src": "/media/projects/booka-it/3.webp",
        "pt": "Escolha do programa",
        "en": "Choosing a programme"
      },
      {
        "src": "/media/projects/booka-it/4.webp",
        "pt": "Lição passo a passo",
        "en": "Step-by-step lesson"
      },
      {
        "src": "/media/projects/booka-it/5.webp",
        "pt": "Exercício com testes e tutor",
        "en": "Exercise with tests and tutor"
      }
    ]
  },
  "okwenda-angola": {
    "own": true,
    "tech": [
      "React",
      "TypeScript",
      "Vite",
      "React Native",
      "Expo",
      "Supabase"
    ],
    "features": [
      {
        "pt": "Pesquisa de destinos, alojamento e gastronomia",
        "en": "Search destinations, stays and food"
      },
      {
        "pt": "Rotas turísticas, guias e eventos",
        "en": "Tour routes, guides and events"
      },
      {
        "pt": "Guia de viagem para quem visita Angola",
        "en": "A travel guide for visitors to Angola"
      },
      {
        "pt": "Área de parceiros",
        "en": "Partner area"
      }
    ],
    "shots": [
      {
        "src": "/media/projects/okwenda-angola/1.webp",
        "pt": "Pesquisa de destinos",
        "en": "Destination search"
      },
      {
        "src": "/media/projects/okwenda-angola/2.webp",
        "pt": "Exploração por categoria",
        "en": "Browse by category"
      },
      {
        "src": "/media/projects/okwenda-angola/3.webp",
        "pt": "Guia de viagem",
        "en": "Travel guide"
      }
    ]
  },
  "ombembwa-escuta": {
    "own": true,
    "tech": [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "PostgreSQL"
    ],
    "features": [
      {
        "pt": "Mural anónimo gratuito (Desabafos)",
        "en": "Free anonymous wall (Desabafos)"
      },
      {
        "pt": "Admissão guiada e escolha do psicólogo",
        "en": "Guided intake and choosing a psychologist"
      },
      {
        "pt": "Sala de conversa e marcação de sessões",
        "en": "Chat room and session booking"
      },
      {
        "pt": "Ajuda imediata sempre visível",
        "en": "Immediate help always visible"
      }
    ],
    "shots": [
      {
        "src": "/media/projects/ombembwa-escuta/1.webp",
        "pt": "Página inicial (protótipo)",
        "en": "Home (prototype)"
      },
      {
        "src": "/media/projects/ombembwa-escuta/2.webp",
        "pt": "Temas de apoio (protótipo)",
        "en": "Support topics (prototype)"
      },
      {
        "src": "/media/projects/ombembwa-escuta/3.webp",
        "pt": "Sala de conversa (protótipo)",
        "en": "Chat room (prototype)"
      },
      {
        "src": "/media/projects/ombembwa-escuta/4.webp",
        "pt": "Marcação de sessões (protótipo)",
        "en": "Booking a session (prototype)"
      }
    ]
  },
  "nante": {
    "own": true,
    "tech": [
      "TypeScript",
      "React",
      "Vite",
      "Node.js",
      "PostgreSQL"
    ],
    "features": [
      {
        "pt": "2 a 4 jogadores no mesmo telemóvel ou online",
        "en": "2 to 4 players on one phone or online"
      },
      {
        "pt": "Jogo contra bots com três níveis",
        "en": "Play against bots at three levels"
      },
      {
        "pt": "Equipas 2×2 e torneios",
        "en": "2v2 teams and tournaments"
      },
      {
        "pt": "Salas com amigos e chat",
        "en": "Rooms with friends and chat"
      }
    ],
    "shots": [
      {
        "src": "/media/projects/nante/1.webp",
        "pt": "Menu e modos de jogo",
        "en": "Menu and game modes"
      },
      {
        "src": "/media/projects/nante/2.webp",
        "pt": "Configurar partida contra bots",
        "en": "Setting up a match against bots"
      },
      {
        "src": "/media/projects/nante/3.webp",
        "pt": "Tabuleiro em jogo",
        "en": "The board in play"
      }
    ]
  },
  "anota": {
    "own": true,
    "tech": [
      "Tauri",
      "React",
      "React Native",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Redis"
    ],
    "features": [
      {
        "pt": "Transcrição e resumo de notas",
        "en": "Note transcription and summaries"
      },
      {
        "pt": "Conversa com as suas notas",
        "en": "Chat with your notes"
      },
      {
        "pt": "Ditado universal",
        "en": "Universal dictation"
      }
    ],
    "shots": []
  },
  "prospecta": {
    "own": true,
    "tech": [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Fastify",
      "Browser extension"
    ],
    "features": [
      {
        "pt": "Pesquisa de potenciais clientes",
        "en": "Lead search"
      },
      {
        "pt": "Pontuação explicável",
        "en": "Explainable scoring"
      },
      {
        "pt": "API e extensão de navegador",
        "en": "API and browser extension"
      }
    ],
    "shots": []
  },
  "arranque": {
    "own": true,
    "tech": [
      "React",
      "TypeScript",
      "Vite",
      "Supabase"
    ],
    "features": [
      {
        "pt": "Currículo e carta de apresentação",
        "en": "CV and cover letter"
      },
      {
        "pt": "Plano de negócio express",
        "en": "Express business plan"
      },
      {
        "pt": "Pré-visualização antes de pagar",
        "en": "Preview before paying"
      },
      {
        "pt": "Pagamento em kwanzas",
        "en": "Payment in kwanzas"
      }
    ],
    "shots": [
      {
        "src": "/media/projects/arranque/1.webp",
        "pt": "Página inicial",
        "en": "Home page"
      },
      {
        "src": "/media/projects/arranque/2.webp",
        "pt": "Criador de currículo",
        "en": "CV builder"
      },
      {
        "src": "/media/projects/arranque/3.webp",
        "pt": "Plano de negócio passo a passo",
        "en": "Step-by-step business plan"
      }
    ]
  },
  "farmalink": {
    "own": true,
    "tech": [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Prisma"
    ],
    "features": [
      {
        "pt": "Verificação de receitas",
        "en": "Prescription verification"
      },
      {
        "pt": "Encontrar e reservar medicamentos",
        "en": "Find and reserve medicines"
      },
      {
        "pt": "Farmácias parceiras",
        "en": "Partner pharmacies"
      }
    ],
    "shots": []
  },
  "super-app-distribuicao": {
    "own": false,
    "tech": [
      "React",
      "TypeScript",
      "Supabase",
      "Leaflet",
      "Express",
      "Recharts"
    ],
    "features": [
      {
        "pt": "Vários portais por perfil",
        "en": "Role-based portals"
      },
      {
        "pt": "Pedidos, entregas e activos",
        "en": "Orders, deliveries and assets"
      },
      {
        "pt": "Mapas e indicadores",
        "en": "Maps and indicators"
      }
    ],
    "shots": []
  },
  "gestao-inventario-stock": {
    "own": false,
    "tech": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "TanStack",
      "Playwright"
    ],
    "features": [
      {
        "pt": "Controlo de activos e stock",
        "en": "Asset and stock control"
      },
      {
        "pt": "Importação de vendas",
        "en": "Sales import"
      },
      {
        "pt": "Dados geográficos e relatórios",
        "en": "Geographic data and reports"
      }
    ],
    "shots": []
  },
  "website-institucional": {
    "own": false,
    "tech": [
      "React",
      "Supabase",
      "i18next",
      "Leaflet",
      "Framer Motion"
    ],
    "features": [
      {
        "pt": "Conteúdos multilingues",
        "en": "Multilingual content"
      },
      {
        "pt": "Mapas interactivos",
        "en": "Interactive maps"
      },
      {
        "pt": "Marca clara e escura",
        "en": "Light and dark brand"
      }
    ],
    "shots": []
  },
  "activacao-digital-eventos": {
    "own": false,
    "tech": [
      "React",
      "TypeScript",
      "Vite",
      "Supabase",
      "PostgreSQL"
    ],
    "features": [
      {
        "pt": "Ecrã táctil",
        "en": "Touchscreen"
      },
      {
        "pt": "Roleta de prémios",
        "en": "Prize wheel"
      },
      {
        "pt": "Funciona sem internet",
        "en": "Works offline"
      }
    ],
    "shots": []
  },
  "plataforma-entregas": {
    "own": false,
    "tech": [
      "React Native",
      "TypeScript"
    ],
    "features": [
      {
        "pt": "App do cliente",
        "en": "Customer app"
      },
      {
        "pt": "App do estafeta",
        "en": "Courier app"
      },
      {
        "pt": "Parceiros e gestão",
        "en": "Partners and management"
      }
    ],
    "shots": []
  },
  "avaliacao-desempenho": {
    "own": false,
    "tech": [
      "React",
      "TypeScript",
      "Supabase",
      "TanStack Query",
      "Recharts",
      "ExcelJS",
      "React PDF"
    ],
    "features": [
      {
        "pt": "Ficha de avaliação digital",
        "en": "Digital appraisal form"
      },
      {
        "pt": "Dashboard anual",
        "en": "Annual dashboard"
      },
      {
        "pt": "Exportação Excel/PDF, auditoria e papéis",
        "en": "Excel/PDF export, auditing and roles"
      }
    ],
    "shots": []
  },
  "website-grupo-investimento": {
    "own": false,
    "tech": [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase"
    ],
    "features": [
      {
        "pt": "Apresentação das áreas de negócio",
        "en": "Business areas"
      },
      {
        "pt": "Formulários de contacto",
        "en": "Contact forms"
      }
    ],
    "shots": []
  },
  "website-exportacao": {
    "own": false,
    "tech": [
      "TypeScript",
      "Vite",
      "CSS"
    ],
    "features": [
      {
        "pt": "Página B2B para exportação",
        "en": "B2B export landing page"
      },
      {
        "pt": "SEO e motores de resposta",
        "en": "SEO and answer engines"
      }
    ],
    "shots": []
  },
  "portal-sectorial-membros": {
    "own": false,
    "tech": [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase"
    ],
    "features": [
      {
        "pt": "Notícias, blog e eventos",
        "en": "News, blog and events"
      },
      {
        "pt": "Portal de membros",
        "en": "Member portal"
      },
      {
        "pt": "Painel de administração",
        "en": "Admin panel"
      }
    ],
    "shots": []
  },
  "website-cms-crm": {
    "own": false,
    "tech": [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "Express"
    ],
    "features": [
      {
        "pt": "Gestão de conteúdos",
        "en": "Content management"
      },
      {
        "pt": "CRM de clientes",
        "en": "Customer CRM"
      }
    ],
    "shots": []
  },
  "website-comercio-servicos": {
    "own": false,
    "tech": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Leaflet"
    ],
    "features": [
      {
        "pt": "Catálogo de serviços",
        "en": "Service catalogue"
      },
      {
        "pt": "Localização em mapa",
        "en": "Location map"
      }
    ],
    "shots": []
  },
  "website-consultoria": {
    "own": false,
    "tech": [
      "React",
      "Vite",
      "Tailwind CSS",
      "i18next"
    ],
    "features": [
      {
        "pt": "Conteúdos bilingues",
        "en": "Bilingual content"
      },
      {
        "pt": "Acessibilidade e desempenho",
        "en": "Accessibility and performance"
      }
    ],
    "shots": []
  },
  "website-b2b-bilingue": {
    "own": false,
    "tech": [
      "React",
      "TypeScript",
      "Supabase",
      "i18next",
      "Framer Motion"
    ],
    "features": [
      {
        "pt": "Português e inglês",
        "en": "Portuguese and English"
      },
      {
        "pt": "Interface animada",
        "en": "Animated interface"
      }
    ],
    "shots": []
  },
  "design-system-website": {
    "own": false,
    "tech": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "Supabase"
    ],
    "features": [
      {
        "pt": "Design system",
        "en": "Design system"
      },
      {
        "pt": "Website bilingue",
        "en": "Bilingual website"
      },
      {
        "pt": "Painel de conteúdo",
        "en": "Content panel"
      }
    ],
    "shots": []
  }
};
