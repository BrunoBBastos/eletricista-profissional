// GERADO por 00_FONTE/atualizar.py a partir de 00_FONTE/*.toml. NÃO EDITE À MÃO: a próxima atualização sobrescreve. Altere a fonte e rode ATUALIZAR.bat.
// Só contém campos PÚBLICOS (nada de valores, notas ou nomes de alunos).
const CURSO = {
  "nome": "Eletricista Profissional",
  "instituicao": "Grau Profissionalizante",
  "cidade": "Natal/RN",
  "diaSemana": "Sábados",
  "horario": "08h00 às 14h00",
  "encontros": 15,
  "horas": 90
};
const SCHEDULE = [
  {
    "id": 1,
    "aula": "01",
    "data": "05/12/2026",
    "modulo": "Ética e Empreendedorismo",
    "tags": [
      "sala",
      "casa",
      "extra"
    ],
    "noDia": [
      "Apresentação do curso",
      "Discussão em sala: <strong>Ética</strong> e <strong>Eletricista Empreendedor</strong>"
    ],
    "casa": "<strong>Lança (Extra):</strong> Cartão de Identificação Profissional → <strong>Prazo: 02/04/2027*</strong> (1 dia antes da Prova Final)"
  },
  {
    "id": 2,
    "aula": "02",
    "data": "12/12/2026",
    "modulo": "Introdução à Eletricidade (1/2)",
    "tags": [
      "sala",
      "casa"
    ],
    "noDia": [
      "Grandezas elétricas, Lei de Ohm e exercícios em sala"
    ],
    "casa": "<strong>Lança (Casa):</strong> Caça às Placas de Casa → <strong>Prazo: 18/12/2026</strong> (1 dia antes da Aula 03)<br><a class=\"btn-link-mobile\" href=\"./caca-placas.html\">📱 Abrir ficha no celular</a>"
  },
  {
    "id": 3,
    "aula": "03",
    "data": "19/12/2026",
    "modulo": "Introdução à Eletricidade (2/2)",
    "tags": [
      "sala",
      "casa"
    ],
    "noDia": [
      "<strong>Debate:</strong> Caça às Placas de Casa",
      "Resistores, efeito Joule e circuitos série, paralelo e misto",
      "Capacitores, indutores e corrente alternada",
      "Magnetismo, ímãs, eletroímã e indução eletromagnética (transformador)",
      "Sistemas monofásico, bifásico e trifásico",
      "<strong>Lança:</strong> Siga a Energia: da rua ao aterramento"
    ],
    "casa": "<strong>Lança (Casa):</strong> Siga a Energia: da rua ao aterramento → <strong>Prazo: 08/01/2027</strong> (1 dia antes da Aula 04)<br><a class=\"btn-link-mobile\" href=\"./inspecao.html\">📱 Abrir ficha no celular</a>"
  },
  {
    "id": 3.1,
    "aula": "—",
    "data": "26/12/2026",
    "modulo": "Recesso Pós-Natal",
    "recess": true,
    "tags": [],
    "noDia": [
      "Não há aula"
    ],
    "casa": "—"
  },
  {
    "id": 3.2,
    "aula": "—",
    "data": "02/01/2027",
    "modulo": "Recesso Ano Novo",
    "recess": true,
    "tags": [],
    "noDia": [
      "Não há aula"
    ],
    "casa": "—"
  },
  {
    "id": 4,
    "aula": "04",
    "data": "09/01/2027",
    "modulo": "Práticas de Instalações Elétricas (1/3)",
    "tags": [
      "sala",
      "lab"
    ],
    "noDia": [
      "<strong>Conversa:</strong> Siga a Energia (resultados da turma)",
      "Teoria dos circuitos prediais — Parte 1",
      "<strong>Medição:</strong> multímetro e alicate amperímetro (tensão, continuidade, corrente)",
      "<strong>Prática 1:</strong> circuito simples de tomada e iluminação"
    ],
    "casa": "—"
  },
  {
    "id": 5,
    "aula": "05",
    "data": "16/01/2027",
    "modulo": "Práticas de Instalações Elétricas (2/3)",
    "tags": [
      "sala",
      "lab"
    ],
    "noDia": [
      "Teoria dos circuitos prediais — Parte 2",
      "<strong>Prática 2:</strong> conversão de aterramento em QDC",
      "<strong>Kit Eletricista</strong> (em sala, sem entrega)"
    ],
    "casa": "—"
  },
  {
    "id": 6,
    "aula": "06",
    "data": "23/01/2027",
    "modulo": "Práticas de Instalações Elétricas (3/3)",
    "tags": [
      "sala",
      "lab",
      "casa"
    ],
    "noDia": [
      "Circuitos avançados e dispositivos inteligentes",
      "<strong>Prática 3:</strong> aterramento TN-C-S",
      "<strong>Kahoot I</strong> (revisão)",
      "<strong>Conteúdos Extra</strong> (pedidos da turma para as próximas aulas)"
    ],
    "casa": "<strong>Lança (Casa):</strong> Croqui de uma residência familiar com instalação elétrica → <strong>Prazo: 26/02/2027</strong> (1 dia antes do fim de Motores)"
  },
  {
    "id": 7,
    "aula": "07",
    "data": "30/01/2027",
    "modulo": "Projetos e Orçamentos",
    "tags": [
      "sala",
      "casa",
      "extra"
    ],
    "noDia": [
      "<strong>Visita Pedagógica às Lojas</strong>",
      "Mini-Projeto e Orçamento Predial em sala + grupos da Clínica Técnica Intercursos"
    ],
    "casa": "<strong>Lança (Extra):</strong> Vídeo Curto de Portfólio → <strong>Prazo: 26/03/2027*</strong> (1 dia antes de Luminotécnica)"
  },
  {
    "id": 7.1,
    "aula": "—",
    "data": "06/02/2027",
    "modulo": "Sábado de Carnaval",
    "recess": true,
    "tags": [],
    "noDia": [
      "Não há aula"
    ],
    "casa": "—"
  },
  {
    "id": 8,
    "aula": "08",
    "data": "13/02/2027",
    "modulo": "Motores (1/3)",
    "tags": [
      "sala",
      "lab"
    ],
    "noDia": [
      "<strong>Oficina Caça ao Defeito</strong>",
      "Janela para Clínica Técnica / Conteúdos Extra"
    ],
    "casa": "—"
  },
  {
    "id": 9,
    "aula": "09",
    "data": "20/02/2027",
    "modulo": "Motores (2/3)",
    "tags": [
      "lab"
    ],
    "noDia": [
      "<strong>Prática de Motores 1</strong>",
      "Janela para Conteúdos Extra"
    ],
    "casa": "—"
  },
  {
    "id": 10,
    "aula": "10",
    "data": "27/02/2027",
    "modulo": "Motores (3/3)",
    "tags": [
      "sala",
      "lab"
    ],
    "noDia": [
      "<strong>Clínica Técnica Intercursos</strong>",
      "<strong>Prática de Motores 2</strong> / fechamento de Motores"
    ],
    "casa": "Entrega do Croqui encerrada em 26/02/2027"
  },
  {
    "id": 11,
    "aula": "11",
    "data": "06/03/2027",
    "modulo": "Comandos Elétricos (1/3)",
    "tags": [
      "lab"
    ],
    "noDia": [
      "<strong>Prática em Quadro 1:</strong> partida direta"
    ],
    "casa": "—"
  },
  {
    "id": 12,
    "aula": "12",
    "data": "13/03/2027",
    "modulo": "Comandos Elétricos (2/3)",
    "tags": [
      "lab"
    ],
    "noDia": [
      "<strong>Prática em Quadro 2:</strong> reversão, intertravamento e sinalização"
    ],
    "casa": "—"
  },
  {
    "id": 13,
    "aula": "13",
    "data": "20/03/2027",
    "modulo": "Comandos Elétricos (3/3)",
    "tags": [
      "lab"
    ],
    "noDia": [
      "<strong>Prática em Quadro 3:</strong> estrela-triângulo, inversor de frequência e automação"
    ],
    "casa": "—"
  },
  {
    "id": 14,
    "aula": "14",
    "data": "27/03/2027*",
    "modulo": "Luminotécnica",
    "tags": [
      "lab",
      "sala"
    ],
    "noDia": [
      "<strong>Prática de Luminotécnica:</strong> iluminação, fitas de LED e fita RGB Wi-Fi",
      "<strong>Kahoot II</strong> (revisão geral)"
    ],
    "casa": "Entrega do Vídeo Curto encerrada em 26/03/2027*"
  },
  {
    "id": 15,
    "aula": "15",
    "data": "03/04/2027*",
    "modulo": "Prova Final",
    "tags": [
      "sala"
    ],
    "noDia": [
      "Aplicação da <strong>Prova Institucional</strong> e encerramento"
    ],
    "casa": "Entrega do Cartão Profissional encerrada em 02/04/2027*"
  }
];
const NOTA_INCERTA = "Nota sobre 27/03/2027 (Sábado de Aleluia): não é feriado oficial. Caso a escola decida emendar, a Aula 14 passa para 03/04/2027 (prazo do Vídeo Curto em 02/04/2027) e a Prova Final para 10/04/2027 (prazo do Cartão Profissional em 09/04/2027).";
