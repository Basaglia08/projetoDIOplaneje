# Planej.ai — Educador Financeiro Inteligente

Aplicação web para apoiar o planejamento financeiro pessoal. A pessoa informa sua renda, gastos fixos, dívidas e uma meta; em seguida, recebe uma simulação com um diagnóstico gerado por IA e pode tirar dúvidas sobre aquele cenário.

> O Planej.ai tem caráter educativo. As informações apresentadas não substituem orientação financeira profissional ou recomendação individual de investimentos.

## Funcionalidades

- Formulário guiado para registrar renda, custos fixos, dívidas e objetivos financeiros;
- Cálculo do valor disponível por mês a partir dos dados informados;
- Diagnóstico financeiro personalizado com a API Gemini;
- Chat para perguntas sobre a simulação e o diagnóstico gerado;
- Histórico de simulações e conversas salvos localmente no navegador;
- Tema claro e escuro.

## Fluxo principal

1. Na página inicial, preencha os dados financeiros e defina uma meta.
2. Ao concluir o formulário, a simulação é armazenada no navegador.
3. A página de resultado apresenta o resumo dos valores e solicita o diagnóstico à IA.
4. Use a aba **Educador** para fazer perguntas sobre a meta e a análise.
5. Acesse **Histórico** para rever ou excluir simulações anteriores.

## Tecnologias utilizadas

- **React 19** — construção da interface;
- **TypeScript** — tipagem e maior segurança no desenvolvimento;
- **Vite** — ambiente de desenvolvimento e geração de build;
- **React Router** — navegação entre formulário, resultado e histórico;
- **Tailwind CSS** — estilização responsiva;
- **Google Gemini API** — geração de insights e respostas do educador financeiro;
- **localStorage** — persistência das simulações e conversas no dispositivo.

## Como executar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (recomenda-se uma versão LTS);
- `pnpm` instalado globalmente, ou adaptação dos comandos para `npm`;
- uma chave de API do Google Gemini.

### Instalação

Clone o repositório e acesse a pasta do projeto:

```bash
git clone <URL_DO_SEU_REPOSITORIO>
cd planeje
```

Instale as dependências:

```bash
pnpm install
```

Crie um arquivo chamado `.env.local` na raiz do projeto e adicione sua chave:

```env
VITE_GEMINI_API_KEY=sua_chave_aqui
```

Inicie o ambiente de desenvolvimento:

```bash
pnpm dev
```

Abra o endereço exibido no terminal, normalmente `http://localhost:5173`.

> Não envie o arquivo `.env.local` ou sua chave de API para o GitHub.

## Como testar o fluxo principal

Use dados fictícios para validar a jornada completa. Por exemplo:

| Campo | Valor de teste |
| --- | ---: |
| Renda mensal | R$ 5.000,00 |
| Custos fixos | R$ 2.000,00 |
| Dívidas/parcelas | R$ 500,00 |
| Meta | Viagem de férias |
| Custo da meta | R$ 12.000,00 |
| Prazo | 12 meses |

Com esse cenário, verifique se:

1. o formulário avança por todas as etapas e direciona para a página de resultado;
2. o resultado mostra os dados informados e o valor disponível mensalmente;
3. o diagnóstico da IA é carregado com os dados da simulação;
4. uma pergunta feita na aba **Educador** recebe resposta e permanece ao recarregar a página;
5. a simulação aparece em **Histórico**, pode ser reaberta e pode ser excluída.

Para verificar o projeto antes da publicação, execute:

```bash
pnpm lint
pnpm build
```

## Melhoria implementada

Além do diagnóstico inicial, o projeto inclui um chat contextualizado na tela de resultado. Ele permite aprofundar dúvidas sobre uma simulação específica, usando os dados financeiros informados e o insight já gerado como contexto.

As mensagens são associadas à simulação e armazenadas no `localStorage`. Assim, a pessoa pode voltar ao histórico sem perder a conversa, mesmo após atualizar a página.

## Estrutura do projeto

```text
src/
├── components/    # Componentes reutilizáveis e funcionalidades da interface
├── data/          # Etapas do formulário, tipos e instruções para a IA
├── hooks/         # Estado de insights, tema e armazenamento local
├── pages/         # Páginas de formulário, resultado e histórico
├── services/      # Comunicação com a API Gemini
└── utils/         # Cálculos e formatação de moeda
```

## Aprendizados do desafio

Durante o desenvolvimento, os principais aprendizados foram:

- modelar uma jornada de formulário em múltiplas etapas com React;
- organizar rotas e páginas em uma aplicação de página única;
- persistir dados locais e recuperar simulações por identificador;
- estruturar prompts para obter respostas previsíveis em JSON;
- tratar os estados de carregamento e erro de uma integração com IA;
- separar cálculos financeiros, serviços e componentes para facilitar manutenção.

## Próximos passos

- Exibir, de forma mais explícita, a comparação entre o valor disponível e o valor mensal necessário para atingir a meta;
- adicionar validações numéricas e mensagens de orientação durante o preenchimento;
- criar testes automatizados para cálculos e componentes críticos;
- mover a chamada da API para um backend, evitando expor a chave no cliente;
- permitir exportar ou compartilhar um resumo da simulação.

## Evidências visuais

### Formulário de simulação

Etapa inicial da jornada, na qual a pessoa informa a renda mensal para iniciar a análise financeira.

![Formulário de simulação do Planej.ai](./docs/images/formulario.png)

### Resultado e insight financeiro

Resumo da meta, valores informados e diagnóstico personalizado gerado pela IA.

![Resultado da simulação com insight financeiro do Planej.ai](./docs/images/resultado.png)
