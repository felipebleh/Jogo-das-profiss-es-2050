(function () {
  'use strict';

  const PROFISSOES = Array.isArray(window.PROFISSOES_2050) ? window.PROFISSOES_2050 : [];
  const STORAGE_KEY = 'eletiva_futurismo_profissoes_2050_v1';
  const TOTAL_ESCOLHAS = 10;
  const CIRCUNFERENCIA_ANEL = 2 * Math.PI * 50; // r = 50 -> 314.159

  /* ==================== ESTADO ==================== */
  let cartasRodada = [];
  let selecionadas = []; // IDs na ordem de escolha (máx 10)
  let revelado = false;
  let filtroAtual = 'todas';
  let nomeVisitante = '';
  let detalheAtualId = null;
  let somAtivo = true;
  let toastTimer = null;
  let confirmacaoZerarTimer = null;
  let confirmandoZerar = false;

  /* ==================== ELEMENTOS DOM ==================== */
  const el = {
    bgCanvas: document.getElementById('bgCanvas'),
    telaIntro: document.getElementById('telaIntro'),
    inputVisitante: document.getElementById('inputVisitante'),
    btnIniciar: document.getElementById('btnIniciar'),
    btnAbrirPlacarIntro: document.getElementById('btnAbrirPlacarIntro'),

    painelMissao: document.getElementById('painelMissao'),
    contadorSelecao: document.getElementById('contadorSelecao'),
    slotsSelecao: document.getElementById('slotsSelecao'),
    btnLimpar: document.getElementById('btnLimpar'),
    btnConferir: document.getElementById('btnConferir'),
    btnPlacar: document.getElementById('btnPlacar'),
    btnSom: document.getElementById('btnSom'),
    btnTelaCheia: document.getElementById('btnTelaCheia'),
    btnNovaRodadaHud: document.getElementById('btnNovaRodadaHud'),

    painelResultado: document.getElementById('painelResultado'),
    anelAcerto: document.getElementById('anelAcerto'),
    taxaAcertoNumero: document.getElementById('taxaAcertoNumero'),
    placarExtintasTexto: document.getElementById('placarExtintasTexto'),
    seloDesempenho: document.getElementById('seloDesempenho'),
    tituloResultado: document.getElementById('tituloResultado'),
    subtituloResultado: document.getElementById('subtituloResultado'),
    statAcertouExtinta: document.getElementById('statAcertouExtinta'),
    statErroPegadinha: document.getElementById('statErroPegadinha'),
    statErroEscapou: document.getElementById('statErroEscapou'),
    statAcertouResiliente: document.getElementById('statAcertouResiliente'),
    filtrosGabarito: document.getElementById('filtrosGabarito'),
    countTodas: document.getElementById('countTodas'),
    countAcertos: document.getElementById('countAcertos'),
    countErros: document.getElementById('countErros'),
    countExtintas: document.getElementById('countExtintas'),
    countResilientes: document.getElementById('countResilientes'),
    btnJogarNovamente: document.getElementById('btnJogarNovamente'),

    dicaGabarito: document.getElementById('dicaGabarito'),
    gridCartas: document.getElementById('gridCartas'),
    estadoVazioFiltro: document.getElementById('estadoVazioFiltro'),

    modalDetalhe: document.getElementById('modalDetalhe'),
    btnFecharDetalhe: document.getElementById('btnFecharDetalhe'),
    detalheBanner: document.getElementById('detalheBanner'),
    detalheFoto: document.getElementById('detalheFoto'),
    detalheIcone: document.getElementById('detalheIcone'),
    detalheSetor: document.getElementById('detalheSetor'),
    detalheVereditoBadge: document.getElementById('detalheVereditoBadge'),
    detalheTitulo: document.getElementById('detalheTitulo'),
    detalheStatusJogada: document.getElementById('detalheStatusJogada'),
    detalheRiscoValor: document.getElementById('detalheRiscoValor'),
    detalheRiscoBarra: document.getElementById('detalheRiscoBarra'),
    detalheJustificativa: document.getElementById('detalheJustificativa'),
    detalheHoje: document.getElementById('detalheHoje'),
    detalheFuturo: document.getElementById('detalheFuturo'),
    detalheCuriosidade: document.getElementById('detalheCuriosidade'),
    btnDetalheAnterior: document.getElementById('btnDetalheAnterior'),
    btnDetalheProximo: document.getElementById('btnDetalheProximo'),
    btnDetalheFecharRodape: document.getElementById('btnDetalheFecharRodape'),

    modalPlacar: document.getElementById('modalPlacar'),
    btnFecharPlacar: document.getElementById('btnFecharPlacar'),
    placarTotalParticipantes: document.getElementById('placarTotalParticipantes'),
    placarMediaAcerto: document.getElementById('placarMediaAcerto'),
    placarNotasMaximas: document.getElementById('placarNotasMaximas'),
    listaPegadinhas: document.getElementById('listaPegadinhas'),
    listaHistoricoVisitantes: document.getElementById('listaHistoricoVisitantes'),
    btnZerarPlacar: document.getElementById('btnZerarPlacar'),

    toast: document.getElementById('toast')
  };

  /* ==================== UTILITÁRIOS ==================== */
  function embaralhar(lista) {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function escapeHtml(texto) {
    return String(texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function mostrarToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('visivel');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('visivel');
    }, 3200);
  }

  function classificarCarta(profissao) {
    const foiSelecionada = selecionadas.includes(profissao.id);
    if (profissao.extintaEm2050 && foiSelecionada) return 'acertou-extinta';
    if (!profissao.extintaEm2050 && foiSelecionada) return 'erro-pegadinha';
    if (profissao.extintaEm2050 && !foiSelecionada) return 'erro-escapou';
    return 'acertou-resiliente';
  }

  function obterTextoStatus(estado) {
    switch (estado) {
      case 'acertou-extinta':
        return {
          acertou: true,
          banner: '✅ ACERTOU',
          tagCurta: 'Vai sumir em 2050',
          classe: 'ok-extinta',
          rotulo: '✅ ACERTOU — Vai sumir em 2050'
        };
      case 'erro-pegadinha':
        return {
          acertou: false,
          banner: '❌ ERROU',
          tagCurta: 'Pegadinha! Sobrevive',
          classe: 'pegadinha',
          rotulo: '❌ ERROU — Pegadinha! Sobrevive'
        };
      case 'erro-escapou':
        return {
          acertou: false,
          banner: '❌ ERROU',
          tagCurta: 'Faltou marcar! Vai sumir',
          classe: 'escapou',
          rotulo: '❌ ERROU — Faltou marcar! Vai sumir'
        };
      default:
        return {
          acertou: true,
          banner: '✅ ACERTOU',
          tagCurta: 'Sobrevive em 2050',
          classe: 'ok-resiliente',
          rotulo: '✅ ACERTOU — Sobrevive em 2050'
        };
    }
  }

  /* ==================== ÁUDIO PROCEDURAL (WEB AUDIO API) ==================== */
  const AudioFx = (function () {
    let ctx = null;

    function getCtx() {
      if (!somAtivo) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function tocarNota(freq, duracao, tipo, ganho, atraso) {
      const c = getCtx();
      if (!c) return;
      const inicio = c.currentTime + (atraso || 0);
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = tipo || 'sine';
      osc.frequency.setValueAtTime(freq, inicio);
      gain.gain.setValueAtTime(0.0001, inicio);
      gain.gain.exponentialRampToValueAtTime(ganho || 0.08, inicio + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, inicio + duracao);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(inicio);
      osc.stop(inicio + duracao + 0.02);
    }

    return {
      marcar: (ordem) => tocarNota(420 + ordem * 26, 0.09, 'triangle', 0.07, 0),
      desmarcar: () => tocarNota(310, 0.08, 'sine', 0.05, 0),
      limite: () => tocarNota(165, 0.14, 'sawtooth', 0.05, 0),
      completo10: () => {
        tocarNota(523.25, 0.12, 'triangle', 0.08, 0);
        tocarNota(659.25, 0.12, 'triangle', 0.08, 0.08);
        tocarNota(783.99, 0.18, 'triangle', 0.09, 0.16);
      },
      revelar: (taxa) => {
        const notas = taxa >= 90
          ? [392, 493.88, 587.33, 783.99, 987.77]
          : [349.23, 440, 523.25, 659.25];
        notas.forEach((n, idx) => {
          tocarNota(n, 0.22, 'triangle', 0.08, idx * 0.09);
        });
      }
    };
  })();

  /* ==================== FUNDO HOLOGRÁFICO & CELEBRAÇÃO (CANVAS) ==================== */
  const FundoCanvas = (function () {
    const canvas = el.bgCanvas;
    const ctx = canvas ? canvas.getContext('2d') : null;
    let largura = 0;
    let altura = 0;
    const particulas = [];
    const confetes = [];

    function redimensionar() {
      if (!canvas) return;
      largura = canvas.width = window.innerWidth;
      altura = canvas.height = window.innerHeight;
    }

    function inicializar() {
      if (!ctx) return;
      redimensionar();
      const qtd = Math.min(55, Math.max(24, Math.floor(window.innerWidth / 28)));
      for (let i = 0; i < qtd; i++) {
        particulas.push({
          x: Math.random() * largura,
          y: Math.random() * altura,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.1 + Math.random() * 1.8
        });
      }
      window.addEventListener('resize', redimensionar);
      requestAnimationFrame(loop);
    }

    function celebrar() {
      const cores = ['#00e5ff', '#4dff91', '#ffb703', '#ffffff'];
      for (let i = 0; i < 65; i++) {
        const angulo = Math.random() * Math.PI * 2;
        const vel = 2.5 + Math.random() * 5.5;
        confetes.push({
          x: largura * 0.5,
          y: Math.min(260, altura * 0.3),
          vx: Math.cos(angulo) * vel,
          vy: Math.sin(angulo) * vel - 2.2,
          vida: 1,
          cor: cores[i % cores.length],
          tam: 2.5 + Math.random() * 3.5
        });
      }
    }

    function loop() {
      ctx.clearRect(0, 0, largura, altura);

      for (let i = 0; i < particulas.length; i++) {
        const p = particulas[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = largura;
        if (p.x > largura) p.x = 0;
        if (p.y < 0) p.y = altura;
        if (p.y > altura) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 229, 255, 0.35)';
        ctx.fill();

        for (let j = i + 1; j < particulas.length; j++) {
          const q = particulas[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 14500) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = 'rgba(0, 229, 255, ' + (0.09 * (1 - dist2 / 14500)).toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      for (let i = confetes.length - 1; i >= 0; i--) {
        const c = confetes[i];
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.11;
        c.vida -= 0.015;
        if (c.vida <= 0) {
          confetes.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, c.vida);
        ctx.fillStyle = c.cor;
        ctx.fillRect(c.x, c.y, c.tam, c.tam);
        ctx.globalAlpha = 1;
      }

      requestAnimationFrame(loop);
    }

    return { inicializar, celebrar };
  })();

  /* ==================== PERSISTÊNCIA DO PLACAR DA FEIRA ==================== */
  function lerPlacar() {
    const padrao = { totalParticipantes: 0, somaTaxas: 0, notasMaximas: 0, errosPorProfissao: {}, historico: [] };
    try {
      const bruto = localStorage.getItem(STORAGE_KEY);
      if (!bruto) return padrao;
      const parsed = JSON.parse(bruto);
      return {
        totalParticipantes: Number(parsed.totalParticipantes) || 0,
        somaTaxas: Number(parsed.somaTaxas) || 0,
        notasMaximas: Number(parsed.notasMaximas) || 0,
        errosPorProfissao: parsed.errosPorProfissao && typeof parsed.errosPorProfissao === 'object' ? parsed.errosPorProfissao : {},
        historico: Array.isArray(parsed.historico) ? parsed.historico : []
      };
    } catch (_) {
      return padrao;
    }
  }

  function registrarJogadaNoPlacar(acertos, taxaAcerto) {
    const placar = lerPlacar();
    placar.totalParticipantes += 1;
    placar.somaTaxas += taxaAcerto;
    if (taxaAcerto === 100) {
      placar.notasMaximas += 1;
    }

    cartasRodada.forEach((p) => {
      const estado = classificarCarta(p);
      if (estado === 'erro-pegadinha' || estado === 'erro-escapou') {
        placar.errosPorProfissao[p.id] = (placar.errosPorProfissao[p.id] || 0) + 1;
      }
    });

    const agora = new Date();
    const hora = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    placar.historico.unshift({
      nome: nomeVisitante || 'Visitante',
      acertos,
      taxa: taxaAcerto,
      hora
    });
    if (placar.historico.length > 12) {
      placar.historico = placar.historico.slice(0, 12);
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(placar));
    } catch (_) {
      // Ignora erro caso localStorage esteja bloqueado
    }
  }

  function renderizarPlacarModal() {
    const placar = lerPlacar();
    const media = placar.totalParticipantes > 0
      ? Math.round(placar.somaTaxas / placar.totalParticipantes)
      : 0;

    el.placarTotalParticipantes.textContent = String(placar.totalParticipantes);
    el.placarMediaAcerto.textContent = media + '%';
    el.placarNotasMaximas.textContent = String(placar.notasMaximas);

    const entradasErros = Object.entries(placar.errosPorProfissao)
      .filter(([, qtd]) => qtd > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    if (entradasErros.length === 0 || placar.totalParticipantes === 0) {
      el.listaPegadinhas.innerHTML = '<li class="placar-vazio">Ainda não há erros registrados nesta feira.</li>';
    } else {
      el.listaPegadinhas.innerHTML = entradasErros.map(([id, qtd]) => {
        const prof = PROFISSOES.find((item) => item.id === id);
        const nome = prof ? prof.nome : id;
        const pctErro = Math.min(100, Math.round((qtd / placar.totalParticipantes) * 100));
        return `
          <li class="item-pegadinha">
            <div class="item-pegadinha-topo">
              <span>${escapeHtml(nome)}</span>
              <strong>${qtd}x (${pctErro}%)</strong>
            </div>
            <div class="mini-trilha">
              <div class="mini-barra alta" style="width:${pctErro}%"></div>
            </div>
          </li>
        `;
      }).join('');
    }

    if (placar.historico.length === 0) {
      el.listaHistoricoVisitantes.innerHTML = '<li class="placar-vazio">Nenhum visitante concluiu o desafio ainda.</li>';
    } else {
      el.listaHistoricoVisitantes.innerHTML = placar.historico.map((item) => `
        <li class="item-historico">
          <div>
            <span class="item-historico-nome">${escapeHtml(item.nome)}</span>
            <span class="item-historico-hora">${escapeHtml(item.hora)}</span>
          </div>
          <span class="item-historico-nota">${item.acertos}/10 &bull; ${item.taxa}%</span>
        </li>
      `).join('');
    }
  }

  /* ==================== RENDERIZAÇÃO DO TABULEIRO E HUD ==================== */
  function montarSlotsHud() {
    el.slotsSelecao.innerHTML = '';
    for (let i = 0; i < TOTAL_ESCOLHAS; i++) {
      const slot = document.createElement('span');
      slot.className = 'slot-luz';
      el.slotsSelecao.appendChild(slot);
    }
  }

  function atualizarHudSelecao() {
    const qtd = selecionadas.length;
    const completo = qtd === TOTAL_ESCOLHAS;

    el.contadorSelecao.textContent = `${qtd} / ${TOTAL_ESCOLHAS}`;
    el.contadorSelecao.classList.toggle('completo', completo);

    const slots = el.slotsSelecao.querySelectorAll('.slot-luz');
    slots.forEach((slot, idx) => {
      slot.classList.toggle('ativo', idx < qtd && !completo);
      slot.classList.toggle('completo', completo);
    });

    el.btnLimpar.disabled = revelado || qtd === 0;
    el.btnConferir.disabled = revelado || !completo;
    el.btnConferir.classList.toggle('pronto', !revelado && completo);
    el.btnConferir.textContent = completo && !revelado
      ? '🔍 CONFERIR GABARITO (10/10)'
      : `🔍 CONFERIR GABARITO (${qtd}/10)`;

    el.painelMissao.classList.toggle('modo-gabarito', revelado);
  }

  function atualizarEstadoVisualCartas() {
    const nos = el.gridCartas.querySelectorAll('.carta');
    nos.forEach((cartaEl) => {
      const id = cartaEl.dataset.id;
      const idx = selecionadas.indexOf(id);
      const marcada = idx !== -1;

      cartaEl.classList.toggle('selecionada', marcada);
      if (!revelado) {
        cartaEl.setAttribute('aria-pressed', marcada ? 'true' : 'false');
      }

      const badge = cartaEl.querySelector('.badge-ordem');
      const acao = cartaEl.querySelector('.selo-acao');
      if (badge) {
        badge.textContent = marcada ? `#${idx + 1}` : '—';
      }
      if (acao) {
        acao.textContent = marcada ? '⚡ MARCADA: EXTINTA EM 2050' : 'Marcar como extinta em 2050';
      }
    });
  }

  function renderizarCartas() {
    el.gridCartas.innerHTML = '';

    cartasRodada.forEach((prof) => {
      const carta = document.createElement('article');
      carta.className = 'carta';
      carta.dataset.id = prof.id;
      carta.tabIndex = 0;
      carta.setAttribute('role', 'button');
      carta.setAttribute('aria-pressed', 'false');
      carta.setAttribute('aria-label', `${prof.nome}, setor ${prof.setor}`);

      carta.innerHTML = `
        <div class="carta-miolo">
          <div class="carta-face face-frente">
            <div class="carta-midia">
              <img class="carta-foto" src="${escapeHtml(prof.imagem || '')}" alt="${escapeHtml(prof.nome)}" loading="lazy" />
              <div class="carta-icone-fallback oculto">${prof.svg}</div>
              <div class="frente-topo-overlay">
                <span class="tag-setor">${escapeHtml(prof.setor)}</span>
                <span class="badge-ordem">—</span>
              </div>
            </div>
            <div class="frente-corpo">
              <div class="frente-centro">
                <h3 class="carta-nome">${escapeHtml(prof.nome)}</h3>
                <p class="carta-resumo">${escapeHtml(prof.resumoHoje)}</p>
              </div>
              <div class="frente-rodape">
                <span class="selo-acao">Marcar como extinta em 2050</span>
              </div>
            </div>
          </div>

          <div class="carta-face face-tras">
            <div class="tras-banner-resultado" aria-hidden="true"></div>
            <div class="tras-corpo">
              <div class="tras-topo">
                <span class="status-jogada"></span>
                <h3 class="tras-titulo">${escapeHtml(prof.nome)}</h3>
              </div>
              <div class="tras-risco">
                <div class="tras-risco-linha">
                  <span>Automação até 2050</span>
                  <strong>${prof.riscoAutomacao}%</strong>
                </div>
                <div class="mini-trilha">
                  <div class="mini-barra ${prof.extintaEm2050 ? 'alta' : 'baixa'}" style="width:${prof.riscoAutomacao}%"></div>
                </div>
              </div>
              <p class="tras-justificativa">${escapeHtml(prof.justificativa)}</p>
              <div class="tras-rodape">
                <span class="veredito-tag ${prof.extintaEm2050 ? 'extinta' : 'resiliente'}">
                  ${prof.extintaEm2050 ? '🔴 Vai sumir' : '🟢 Sobrevive'}
                </span>
                <span class="ver-detalhes-link">🔍 Detalhes</span>
              </div>
            </div>
          </div>
        </div>
      `;

      const midiaEl = carta.querySelector('.carta-midia');
      const imgEl = carta.querySelector('.carta-foto');
      const fallbackEl = carta.querySelector('.carta-icone-fallback');
      const ativarFallbackFoto = () => {
        if (imgEl) imgEl.classList.add('oculto');
        if (fallbackEl) fallbackEl.classList.remove('oculto');
        if (midiaEl) midiaEl.classList.add('sem-foto');
      };
      if (!prof.imagem) {
        ativarFallbackFoto();
      } else if (imgEl) {
        imgEl.addEventListener('error', ativarFallbackFoto, { once: true });
      }

      carta.addEventListener('click', () => lidarCliqueCarta(prof.id, carta));
      carta.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          lidarCliqueCarta(prof.id, carta);
        }
      });

      el.gridCartas.appendChild(carta);
    });

    atualizarEstadoVisualCartas();
    atualizarHudSelecao();
  }

  function lidarCliqueCarta(id, cartaEl) {
    if (revelado) {
      abrirModalDetalhe(id);
      return;
    }

    const idx = selecionadas.indexOf(id);
    if (idx !== -1) {
      selecionadas.splice(idx, 1);
      AudioFx.desmarcar();
    } else {
      if (selecionadas.length >= TOTAL_ESCOLHAS) {
        cartaEl.classList.remove('shake');
        void cartaEl.offsetWidth;
        cartaEl.classList.add('shake');
        AudioFx.limite();
        mostrarToast('Você já escolheu 10 profissões! Desmarque uma para trocar ou clique em Conferir Gabarito.');
        return;
      }
      selecionadas.push(id);
      if (selecionadas.length === TOTAL_ESCOLHAS) {
        AudioFx.completo10();
        mostrarToast('10/10 selecionadas! Clique em "CONFERIR GABARITO" para ver sua pontuação.');
      } else {
        AudioFx.marcar(selecionadas.length);
      }
    }

    atualizarEstadoVisualCartas();
    atualizarHudSelecao();
  }

  /* ==================== GABARITO & FILTROS ==================== */
  function obterTituloDesempenho(taxa) {
    if (taxa === 100) {
      return {
        selo: '🔮 Oráculo de 2050!',
        desc: 'Incrível! Você acertou todas as 10 profissões em risco de automação e não caiu em nenhuma pegadinha.'
      };
    }
    if (taxa >= 80) {
      return {
        selo: '🚀 Radar Afiado do Futuro!',
        desc: 'Excelente leitura de tendências! Só faltou um detalhe para gabaritar o desafio de 2050.'
      };
    }
    if (taxa === 70) {
      return {
        selo: '🧭 Boa Visão de Tendências!',
        desc: 'Bom palpite! Vale conferir as pegadinhas abaixo para entender por que algumas profissões resistem à IA.'
      };
    }
    return {
      selo: '🤖 Surpreendido pelas Pegadinhas!',
      desc: 'O futuro reserva surpresas! Veja no gabarito quais funções humanas são difíceis de automatizar.'
    };
  }

  function animarAnelResultado(taxaAcerto) {
    el.anelAcerto.style.strokeDasharray = String(CIRCUNFERENCIA_ANEL);
    el.anelAcerto.style.strokeDashoffset = String(CIRCUNFERENCIA_ANEL);

    let cor = '#ffb703';
    if (taxaAcerto >= 80) cor = '#4dff91';
    else if (taxaAcerto >= 70) cor = '#00e5ff';
    el.anelAcerto.style.stroke = cor;

    const destino = CIRCUNFERENCIA_ANEL * (1 - taxaAcerto / 100);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.anelAcerto.style.strokeDashoffset = String(destino);
      });
    });

    let atual = 0;
    const inicio = performance.now();
    const duracao = 750;
    function passo(agora) {
      const t = Math.min(1, (agora - inicio) / duracao);
      atual = Math.round(taxaAcerto * t);
      el.taxaAcertoNumero.textContent = `${atual}%`;
      if (t < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  function aplicarFiltroGabarito(filtro) {
    filtroAtual = filtro;
    const botoes = el.filtrosGabarito.querySelectorAll('.filtro-btn');
    botoes.forEach((btn) => {
      btn.classList.toggle('ativo', btn.dataset.filtro === filtro);
    });

    let visiveis = 0;
    const nos = el.gridCartas.querySelectorAll('.carta');
    nos.forEach((cartaEl) => {
      const prof = cartasRodada.find((p) => p.id === cartaEl.dataset.id);
      if (!prof) return;
      const estado = classificarCarta(prof);

      let mostrar = true;
      if (filtro === 'acertos') {
        mostrar = estado === 'acertou-extinta' || estado === 'acertou-resiliente';
      } else if (filtro === 'erros') {
        mostrar = estado === 'erro-pegadinha' || estado === 'erro-escapou';
      } else if (filtro === 'extintas') {
        mostrar = prof.extintaEm2050;
      } else if (filtro === 'resilientes') {
        mostrar = !prof.extintaEm2050;
      }

      cartaEl.classList.toggle('oculto', !mostrar);
      if (mostrar) visiveis += 1;
    });

    if (visiveis === 0) {
      el.estadoVazioFiltro.textContent = filtro === 'erros'
        ? '🏆 Nenhum erro nessa rodada! Você acertou todas as 15 cartas.'
        : 'Nenhuma profissão corresponde a este filtro.';
    }
    el.estadoVazioFiltro.classList.toggle('oculto', visiveis > 0);
  }

  function conferirGabarito() {
    if (revelado || selecionadas.length !== TOTAL_ESCOLHAS) return;
    revelado = true;

    let acertouExtinta = 0;
    let erroPegadinha = 0;
    let erroEscapou = 0;
    let acertouResiliente = 0;

    const nos = el.gridCartas.querySelectorAll('.carta');
    nos.forEach((cartaEl, idx) => {
      const prof = cartasRodada.find((p) => p.id === cartaEl.dataset.id);
      if (!prof) return;

      const estado = classificarCarta(prof);
      if (estado === 'acertou-extinta') acertouExtinta += 1;
      else if (estado === 'erro-pegadinha') erroPegadinha += 1;
      else if (estado === 'erro-escapou') erroEscapou += 1;
      else acertouResiliente += 1;

      const statusInfo = obterTextoStatus(estado);
      cartaEl.classList.add(prof.extintaEm2050 ? 'veredito-extinta' : 'veredito-resiliente');
      cartaEl.classList.add(`estado-${estado}`);
      cartaEl.classList.add(statusInfo.acertou ? 'resultado-acerto' : 'resultado-erro');
      cartaEl.removeAttribute('aria-pressed');

      const bannerEl = cartaEl.querySelector('.tras-banner-resultado');
      if (bannerEl) {
        bannerEl.className = `tras-banner-resultado ${statusInfo.acertou ? 'banner-acerto' : 'banner-erro'}`;
        bannerEl.textContent = statusInfo.banner;
      }

      const statusEl = cartaEl.querySelector('.status-jogada');
      if (statusEl) {
        statusEl.className = `status-jogada ${statusInfo.classe}`;
        statusEl.textContent = statusInfo.tagCurta;
      }

      setTimeout(() => {
        if (revelado) {
          cartaEl.classList.add('revelada');
        }
      }, idx * 45);
    });

    const taxaAcerto = Math.round((acertouExtinta / TOTAL_ESCOLHAS) * 100);
    const infoDesempenho = obterTituloDesempenho(taxaAcerto);
    const totalAcertosCartas = acertouExtinta + acertouResiliente;
    const totalErrosCartas = erroPegadinha + erroEscapou;
    const totalExtintas = cartasRodada.filter((p) => p.extintaEm2050).length;
    const totalResilientes = cartasRodada.length - totalExtintas;

    el.seloDesempenho.textContent = infoDesempenho.selo;
    el.placarExtintasTexto.textContent = `${acertouExtinta} de ${TOTAL_ESCOLHAS} extintas`;
    el.tituloResultado.textContent = nomeVisitante
      ? `${nomeVisitante}, seu resultado em 2050:`
      : 'Resultado do Gabarito 2050';
    el.subtituloResultado.textContent = infoDesempenho.desc;

    el.statAcertouExtinta.textContent = String(acertouExtinta);
    el.statErroPegadinha.textContent = String(erroPegadinha);
    el.statErroEscapou.textContent = String(erroEscapou);
    el.statAcertouResiliente.textContent = String(acertouResiliente);

    if (el.countTodas) el.countTodas.textContent = String(cartasRodada.length);
    if (el.countAcertos) el.countAcertos.textContent = String(totalAcertosCartas);
    if (el.countErros) el.countErros.textContent = String(totalErrosCartas);
    if (el.countExtintas) el.countExtintas.textContent = String(totalExtintas);
    if (el.countResilientes) el.countResilientes.textContent = String(totalResilientes);

    el.painelResultado.classList.remove('oculto');
    el.dicaGabarito.classList.remove('oculto');

    aplicarFiltroGabarito('todas');
    atualizarHudSelecao();
    animarAnelResultado(taxaAcerto);
    registrarJogadaNoPlacar(acertouExtinta, taxaAcerto);

    AudioFx.revelar(taxaAcerto);
    if (taxaAcerto >= 80) {
      FundoCanvas.celebrar();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==================== MODAL DETALHES (MODO MEDIAÇÃO) ==================== */
  function obterIdsVisiveis() {
    const ids = [];
    el.gridCartas.querySelectorAll('.carta:not(.oculto)').forEach((c) => {
      ids.push(c.dataset.id);
    });
    return ids;
  }

  function abrirModalDetalhe(id) {
    const prof = cartasRodada.find((p) => p.id === id);
    if (!prof) return;

    detalheAtualId = id;
    const estado = classificarCarta(prof);
    const statusInfo = obterTextoStatus(estado);

    el.detalheIcone.innerHTML = prof.svg;
    el.detalheFoto.onerror = null;
    if (prof.imagem) {
      el.detalheBanner.classList.remove('sem-foto');
      el.detalheIcone.classList.add('oculto');
      el.detalheFoto.classList.remove('oculto');
      el.detalheFoto.alt = prof.nome;
      el.detalheFoto.onerror = () => {
        el.detalheFoto.classList.add('oculto');
        el.detalheIcone.classList.remove('oculto');
        el.detalheBanner.classList.add('sem-foto');
      };
      el.detalheFoto.src = prof.imagem;
    } else {
      el.detalheFoto.removeAttribute('src');
      el.detalheFoto.classList.add('oculto');
      el.detalheIcone.classList.remove('oculto');
      el.detalheBanner.classList.add('sem-foto');
    }

    el.detalheSetor.textContent = prof.setor;
    el.detalheVereditoBadge.textContent = prof.extintaEm2050
      ? '🔴 Em risco de extinção até 2050'
      : '🟢 Resiliente e em alta em 2050';
    el.detalheVereditoBadge.className = `badge-veredito ${prof.extintaEm2050 ? 'extinta' : 'resiliente'}`;

    el.detalheTitulo.textContent = prof.nome;
    el.detalheStatusJogada.textContent = `Sua escolha na rodada: ${statusInfo.rotulo}`;
    el.detalheStatusJogada.className = `detalhe-status ${statusInfo.acertou ? 'status-modal-acerto' : 'status-modal-erro'}`;
    el.detalheRiscoValor.textContent = `${prof.riscoAutomacao}%`;
    el.detalheRiscoBarra.style.width = `${prof.riscoAutomacao}%`;
    el.detalheRiscoBarra.className = `risco-barra mini-barra ${prof.extintaEm2050 ? 'alta' : 'baixa'}`;

    el.detalheJustificativa.textContent = prof.justificativa;
    el.detalheHoje.textContent = prof.hojeVs2050.hoje;
    el.detalheFuturo.textContent = prof.hojeVs2050.futuro;
    el.detalheCuriosidade.textContent = prof.curiosidadeMediador;

    const visiveis = obterIdsVisiveis();
    const pos = visiveis.indexOf(id);
    el.btnDetalheAnterior.disabled = visiveis.length <= 1 || pos === -1;
    el.btnDetalheProximo.disabled = visiveis.length <= 1 || pos === -1;

    el.modalDetalhe.classList.remove('oculto');
  }

  function navegarDetalhe(direcao) {
    const visiveis = obterIdsVisiveis();
    if (visiveis.length <= 1 || !detalheAtualId) return;
    const pos = visiveis.indexOf(detalheAtualId);
    if (pos === -1) return;
    const novoIdx = (pos + direcao + visiveis.length) % visiveis.length;
    abrirModalDetalhe(visiveis[novoIdx]);
  }

  function fecharModalDetalhe() {
    el.modalDetalhe.classList.add('oculto');
    detalheAtualId = null;
  }

  /* ==================== MODAL PLACAR ==================== */
  function abrirModalPlacar() {
    resetarConfirmacaoZerar();
    renderizarPlacarModal();
    el.modalPlacar.classList.remove('oculto');
  }

  function fecharModalPlacar() {
    resetarConfirmacaoZerar();
    el.modalPlacar.classList.add('oculto');
  }

  function resetarConfirmacaoZerar() {
    confirmandoZerar = false;
    clearTimeout(confirmacaoZerarTimer);
    el.btnZerarPlacar.classList.remove('confirmando');
    el.btnZerarPlacar.textContent = '🗑️ Zerar estatísticas da feira';
  }

  function lidarZerarPlacar() {
    if (!confirmandoZerar) {
      confirmandoZerar = true;
      el.btnZerarPlacar.classList.add('confirmando');
      el.btnZerarPlacar.textContent = '⚠️ Clique novamente para confirmar';
      clearTimeout(confirmacaoZerarTimer);
      confirmacaoZerarTimer = setTimeout(resetarConfirmacaoZerar, 4000);
      return;
    }

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {
      // Ignora erro
    }
    resetarConfirmacaoZerar();
    renderizarPlacarModal();
    mostrarToast('Estatísticas da feira zeradas!');
  }

  /* ==================== FLUXO DE NOVA RODADA ==================== */
  function iniciarNovaRodada(voltarParaIntro) {
    selecionadas = [];
    revelado = false;
    filtroAtual = 'todas';
    fecharModalDetalhe();

    el.painelResultado.classList.add('oculto');
    el.dicaGabarito.classList.add('oculto');
    el.estadoVazioFiltro.classList.add('oculto');

    cartasRodada = embaralhar(PROFISSOES);
    renderizarCartas();

    if (voltarParaIntro) {
      el.inputVisitante.value = '';
      nomeVisitante = '';
      el.telaIntro.classList.remove('saindo');
      setTimeout(() => el.inputVisitante.focus(), 120);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function iniciarDesafioDaIntro() {
    nomeVisitante = (el.inputVisitante.value || '').trim();
    el.telaIntro.classList.add('saindo');
    AudioFx.marcar(4);
  }

  function alternarTelaCheia() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  /* ==================== EVENTOS E INICIALIZAÇÃO ==================== */
  function registrarEventos() {
    el.btnIniciar.addEventListener('click', iniciarDesafioDaIntro);
    el.inputVisitante.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        iniciarDesafioDaIntro();
      }
    });

    el.btnAbrirPlacarIntro.addEventListener('click', abrirModalPlacar);
    el.btnPlacar.addEventListener('click', abrirModalPlacar);
    el.btnFecharPlacar.addEventListener('click', fecharModalPlacar);
    el.modalPlacar.addEventListener('click', (ev) => {
      if (ev.target === el.modalPlacar) fecharModalPlacar();
    });
    el.btnZerarPlacar.addEventListener('click', lidarZerarPlacar);

    el.btnLimpar.addEventListener('click', () => {
      if (revelado || selecionadas.length === 0) return;
      selecionadas = [];
      AudioFx.desmarcar();
      atualizarEstadoVisualCartas();
      atualizarHudSelecao();
    });

    el.btnConferir.addEventListener('click', conferirGabarito);
    el.btnJogarNovamente.addEventListener('click', () => iniciarNovaRodada(true));
    el.btnNovaRodadaHud.addEventListener('click', () => {
      iniciarNovaRodada(false);
      mostrarToast('Cartas embaralhadas para uma nova rodada!');
    });

    el.filtrosGabarito.addEventListener('click', (ev) => {
      const btn = ev.target.closest('.filtro-btn');
      if (!btn || !revelado) return;
      aplicarFiltroGabarito(btn.dataset.filtro);
    });

    el.btnFecharDetalhe.addEventListener('click', fecharModalDetalhe);
    el.btnDetalheFecharRodape.addEventListener('click', fecharModalDetalhe);
    el.btnDetalheAnterior.addEventListener('click', () => navegarDetalhe(-1));
    el.btnDetalheProximo.addEventListener('click', () => navegarDetalhe(1));
    el.modalDetalhe.addEventListener('click', (ev) => {
      if (ev.target === el.modalDetalhe) fecharModalDetalhe();
    });

    el.btnSom.addEventListener('click', () => {
      somAtivo = !somAtivo;
      el.btnSom.textContent = somAtivo ? '🔊' : '🔇';
      mostrarToast(somAtivo ? 'Som ativado' : 'Som silenciado');
    });

    el.btnTelaCheia.addEventListener('click', alternarTelaCheia);

    document.addEventListener('keydown', (ev) => {
      const emInput = document.activeElement && (
        document.activeElement.tagName === 'INPUT' ||
        document.activeElement.tagName === 'TEXTAREA'
      );

      if (ev.key === 'Escape') {
        if (!el.modalDetalhe.classList.contains('oculto')) {
          fecharModalDetalhe();
        } else if (!el.modalPlacar.classList.contains('oculto')) {
          fecharModalPlacar();
        }
        return;
      }

      if (!el.modalDetalhe.classList.contains('oculto')) {
        if (ev.key === 'ArrowLeft') {
          ev.preventDefault();
          navegarDetalhe(-1);
        } else if (ev.key === 'ArrowRight') {
          ev.preventDefault();
          navegarDetalhe(1);
        }
        return;
      }

      if (emInput) return;

      if ((ev.key === 'f' || ev.key === 'F') && el.modalPlacar.classList.contains('oculto')) {
        alternarTelaCheia();
        return;
      }

      if (ev.key === 'Enter') {
        const naIntro = !el.telaIntro.classList.contains('saindo');
        if (naIntro && el.modalPlacar.classList.contains('oculto')) {
          const focoEmBotao = document.activeElement && document.activeElement.tagName === 'BUTTON';
          if (!focoEmBotao) {
            ev.preventDefault();
            iniciarDesafioDaIntro();
          }
        } else if (!revelado && selecionadas.length === TOTAL_ESCOLHAS) {
          const emCartaOuBotao = document.activeElement && (
            document.activeElement.classList.contains('carta') ||
            document.activeElement.tagName === 'BUTTON'
          );
          if (!emCartaOuBotao) {
            ev.preventDefault();
            conferirGabarito();
          }
        }
      }
    });
  }

  function inicializar() {
    montarSlotsHud();
    FundoCanvas.inicializar();
    registrarEventos();
    iniciarNovaRodada(false);
  }

  inicializar();
})();
