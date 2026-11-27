# 🔮 Eletiva Futurismo — Jogo das Profissões 2050

Jogo interativo em formato de **flashcards 3D** desenvolvido para a **Culminância da Eletiva de Futurismo**, desafiando os visitantes a identificar quais **10 profissões** dentre **15 opções** tendem a desaparecer (ou ser quase totalmente automatizadas) até **2050**.

> **100% Offline:** não precisa de internet, servidor ou instalação. Basta abrir o arquivo [`index.html`](./index.html) em qualquer navegador moderno.

---

## 🎮 Como Jogar na Culminância
1. **Tela Inicial:** O visitante pode informar o nome/apelido (opcional) e clicar em **Iniciar Desafio**.
2. **Seleção (15 Cartas Embaralhadas):** As 15 profissões aparecem em ordem aleatória a cada rodada. O visitante escolhe exatamente **10 profissões** que acredita estarem em risco de extinção até 2050.
3. **Conferir Gabarito:** Ao completar `10/10`, o botão **Conferir Gabarito** é liberado. Todas as cartas viram em 3D revelando:
   - **Taxa de Acerto (%)** animada no painel de resultado;
   - Classificação individual de cada carta (*Acertou*, *Caiu na Pegadinha*, *Deixou Escapar* ou *Protegeu Certo*);
   - **Filtros do Gabarito** (*Todas as 15*, *Onde você escorregou*, *As 10 em Extinção*, *As 5 que Sobrevivem*);
   - **Modo Mediação:** Ao clicar em qualquer cartão revelado, abre-se um painel ampliado com o índice estimado de automação, comparativo **Hoje (2026) vs. Horizonte 2050** e uma **Dica para os Apresentadores**.
4. **Placar da Feira (`localStorage`):** Registra o total de visitantes, média de acerto, quem gabaritou e um ranking em tempo real das **Maiores Pegadinhas da Feira**.

---

## 📋 As 15 Profissões do Jogo

### 🔴 As 10 em risco de extinção / automação até 2050
1. **Operador de Caixa de Supermercado** *(Varejo)*
2. **Operador de Telemarketing / SAC Básico** *(Atendimento)*
3. **Cobrador de Ônibus / Pedágio** *(Mobilidade)*
4. **Frentista de Posto de Combustível** *(Energia & Pista)*
5. **Caixa Bancário** *(Finanças)*
6. **Motorista de Caminhão / Entregas Padrão** *(Logística)*
7. **Tradutor de Textos Simples / Transcritor** *(Idiomas)*
8. **Agente de Viagens Tradicional** *(Turismo)*
9. **Operador de Linha de Montagem Repetitiva** *(Indústria)*
10. **Atendente de Balcão de Fast-Food** *(Alimentação)*

### 🟢 As 5 resilientes / em alta em 2050
11. **Eletricista / Encanador (Manutenção)** *(Manutenção)*
12. **Psicólogo / Terapeuta** *(Saúde Mental)*
13. **Enfermeiro / Cuidador de Idosos** *(Saúde & Cuidado)*
14. **Professor / Mentor Educacional** *(Educação)*
15. **Especialista em Energias Renováveis** *(Sustentabilidade)*

---

## ⌨️ Atalhos de Teclado
- `Enter`: Inicia o desafio na tela inicial ou confere o gabarito quando `10/10` estiverem selecionadas.
- `←` / `→`: Navega entre as profissões no modal de detalhes (**Modo Mediação**).
- `F`: Ativa ou sai do modo tela cheia.
- `Esc`: Fecha o modal aberto.

---

## 🗂️ Estrutura dos Arquivos
- `index.html` — Estrutura da tela inicial, HUD, gabarito, grade de cartões e modais.
- `style.css` — Estilização holográfica da Eletiva Futurismo, flashcards 3D e layout responsivo.
- `dados.js` — Base das 15 profissões (`window.PROFISSOES_2050`), ícones SVG e conteúdos pedagógicos.
- `app.js` — Embaralhamento, seleção de 10 cartas, gabarito, áudio Web Audio API, partículas em Canvas e placar em `localStorage`.
- `README.md` — Documentação rápida do projeto.
