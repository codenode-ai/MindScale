// Mock data for frontend prototype
// TODO: Remove mock functionality when backend is integrated

export const mockPsychologicalTraits = [
  {
    id: '1',
    name: { 'pt-BR': 'Liderança', 'es': 'Liderazgo', 'en': 'Leadership' },
    description: { 
      'pt-BR': 'Capacidade de influenciar e guiar equipes',
      'es': 'Capacidad de influir y guiar equipos',
      'en': 'Ability to influence and guide teams'
    }
  },
  {
    id: '2',
    name: { 'pt-BR': 'Resiliência', 'es': 'Resiliencia', 'en': 'Resilience' },
    description: {
      'pt-BR': 'Capacidade de se adaptar e superar desafios',
      'es': 'Capacidad de adaptarse y superar desafíos',
      'en': 'Ability to adapt and overcome challenges'
    }
  },
  {
    id: '3',
    name: { 'pt-BR': 'Inteligência Emocional', 'es': 'Inteligencia Emocional', 'en': 'Emotional Intelligence' },
    description: {
      'pt-BR': 'Compreensão e gestão de emoções',
      'es': 'Comprensión y gestión de emociones',
      'en': 'Understanding and managing emotions'
    }
  }
];

export const mockQuizzes = [
  {
    id: '1',
    name: { 'pt-BR': 'Quiz de Liderança Básico', 'es': 'Quiz de Liderazgo Básico', 'en': 'Basic Leadership Quiz' },
    traitId: '1',
    questionCount: 10,
    status: 'active' as const
  },
  {
    id: '2',
    name: { 'pt-BR': 'Avaliação de Resiliência', 'es': 'Evaluación de Resiliencia', 'en': 'Resilience Assessment' },
    traitId: '2',
    questionCount: 10,
    status: 'active' as const
  }
];

export const mockAssessments = [
  {
    id: '1',
    name: { 'pt-BR': 'Avaliação Completa de Liderança', 'es': 'Evaluación Completa de Liderazgo', 'en': 'Complete Leadership Assessment' },
    quizzes: ['1'],
    estimatedTime: 3,
    status: 'active' as const
  },
  {
    id: '2',
    name: { 'pt-BR': 'Perfil Comportamental Geral', 'es': 'Perfil Conductual General', 'en': 'General Behavioral Profile' },
    quizzes: ['1', '2'],
    estimatedTime: 6,
    status: 'active' as const
  }
];

export const mockEmployees = [
  {
    id: '1',
    name: 'Maria Silva',
    email: 'maria.silva@empresa.com',
    position: 'Gerente de Vendas',
    department: 'Vendas',
    language: 'pt-BR' as const,
    status: 'active' as const
  },
  {
    id: '2',
    name: 'João Santos',
    email: 'joao.santos@empresa.com',
    position: 'Desenvolvedor Senior',
    department: 'TI',
    language: 'pt-BR' as const,
    status: 'active' as const
  },
  {
    id: '3',
    name: 'Ana Costa',
    email: 'ana.costa@empresa.com',
    position: 'Analista de RH',
    department: 'Recursos Humanos',
    language: 'pt-BR' as const,
    status: 'active' as const
  }
];

export const mockApplications = [
  {
    id: '1',
    employeeId: '1',
    assessmentId: '1',
    status: 'completed' as const,
    progress: 100,
    startedAt: '2024-01-10',
    completedAt: '2024-01-11',
    validUntil: '2024-01-20'
  },
  {
    id: '2',
    employeeId: '2',
    assessmentId: '2',
    status: 'in_progress' as const,
    progress: 60,
    startedAt: '2024-01-12',
    validUntil: '2024-01-25'
  },
  {
    id: '3',
    employeeId: '3',
    assessmentId: '1',
    status: 'pending' as const,
    progress: 0,
    validUntil: '2024-01-30'
  }
];

export const mockResults = [
  {
    id: '1',
    applicationId: '1',
    traitId: '1',
    score: 35,
    percentage: 88,
    category: 'high' as const
  },
  {
    id: '2',
    applicationId: '1',
    traitId: '2',
    score: 28,
    percentage: 70,
    category: 'medium' as const
  }
];

export const mockCompanies = [
  {
    id: '1',
    name: 'TechCorp Ltda',
    cnpj: '12.345.678/0001-90',
    employeeCount: 45
  },
  {
    id: '2',
    name: 'Vendas Pro SA',
    cnpj: '98.765.432/0001-10',
    employeeCount: 120
  }
];

export const mockQuestions = [
  {
    id: '1',
    quizId: '1',
    order: 1,
    text: {
      'pt-BR': 'Como você lida com situações de pressão?',
      'es': '¿Cómo manejas situaciones de presión?',
      'en': 'How do you handle pressure situations?'
    },
    alternatives: [
      {
        id: 'a1',
        text: {
          'pt-BR': 'Mantenho a calma e foco nas soluções',
          'es': 'Mantengo la calma y me enfoco en las soluciones',
          'en': 'I stay calm and focus on solutions'
        },
        weight: 4
      },
      {
        id: 'a2',
        text: {
          'pt-BR': 'Tento me organizar e priorizar',
          'es': 'Intento organizarme y priorizar',
          'en': 'I try to organize and prioritize'
        },
        weight: 3
      },
      {
        id: 'a3',
        text: {
          'pt-BR': 'Fico ansioso mas consigo trabalhar',
          'es': 'Me pongo ansioso pero logro trabajar',
          'en': 'I get anxious but manage to work'
        },
        weight: 2
      },
      {
        id: 'a4',
        text: {
          'pt-BR': 'Tenho dificuldade para lidar',
          'es': 'Tengo dificultad para manejar',
          'en': 'I have difficulty dealing with it'
        },
        weight: 1
      }
    ]
  }
];
