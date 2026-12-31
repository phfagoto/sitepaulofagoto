(function () {
  'use strict';

  /* ============================================================
     CONFIGURAÇÕES GERAIS DO SITE (EDITE AQUI)
     ============================================================ */
  var SITE_CONFIG = {
    // 1. FAVICON: Coloque o nome do seu arquivo de ícone aqui.
    favicon: "favicon.ico", 

    // 2. GOOGLE ANALYTICS (ID de métrica):
    googleAnalyticsId: "G-TYPXSYT58D",

    // 3. E-MAIL DE CONTATO:
    email: "adm@paulofagoto.com.br", 

    // 3. MENU DE NAVEGAÇÃO: Adicione novas páginas aqui.
    // Para adicionar uma nova, copie uma linha inteira, cole abaixo e mude o nome e o link.
    // Não esqueça da vírgula no final da linha anterior!
    paginas: [
      { nome: "Início", link: "index.html" },
      { nome: "Ferramentas", link: "ferramentas.html" }
      // Exemplo de como ficará no futuro:
      // ,{ nome: "Serviços", link: "servicos.html" }
      // ,{ nome: "Sobre", link: "sobre.html" }
    ],

    // 4. REDES SOCIAIS (Rodapé): Adicione seus links aqui.
    // O "icone" pode ser um emoji (como 💬 ou 📸) ou o nome da rede.
    redes: [
      // O WhatsApp foi removido. Quando quiser adicionar Instagram, Facebook, etc, use o exemplo abaixo:
      // { nome: "Instagram", icone: "📸", link: "https://instagram.com/seu-perfil" }
    ]
  };

  /* ============================================================
     INJETAR FAVICON
     ============================================================ */
  if (SITE_CONFIG.favicon) {
    var link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/x-icon';
    link.href = SITE_CONFIG.favicon;
    document.head.appendChild(link);
  }

  /* ============================================================
     INJETAR GOOGLE ANALYTICS
     ============================================================ */
  if (SITE_CONFIG.googleAnalyticsId) {
    var gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + SITE_CONFIG.googleAnalyticsId;
    document.head.appendChild(gaScript);

    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', SITE_CONFIG.googleAnalyticsId);
  }

  /* ============================================================
     INJETAR MENU DE NAVEGAÇÃO
     ============================================================ */
  var header = document.getElementById('global-header');
  if (header) {
    var navHTML = '<nav class="global-nav"><ul>';
    SITE_CONFIG.paginas.forEach(function (pagina) {
      // Descobre em qual página o usuário está para pintar o link de azul
      var isActive = window.location.pathname.endsWith(pagina.link) || 
                     (window.location.pathname === '/' && pagina.link === 'index.html') ||
                     (window.location.pathname === '/index.html' && pagina.link === 'index.html');
      var activeClass = isActive ? 'class="active"' : '';
      
      navHTML += '<li><a href="' + pagina.link + '" ' + activeClass + '>' + pagina.nome + '</a></li>';
    });
    navHTML += '</ul></nav>';
    header.innerHTML = navHTML;
  }

  /* ============================================================
     INJETAR RODAPÉ
     ============================================================ */
  var footer = document.getElementById('global-footer');
  if (footer) {
    var footerHTML = '<div class="footer-content">';
    
    // E-mail
    if (SITE_CONFIG.email) {
      footerHTML += '<p class="footer-email"><a href="mailto:' + SITE_CONFIG.email + '">' + SITE_CONFIG.email + '</a></p>';
    }
    
    // Redes Sociais
    if (SITE_CONFIG.redes && SITE_CONFIG.redes.length > 0) {
      footerHTML += '<div class="footer-social">';
      SITE_CONFIG.redes.forEach(function (rede) {
        footerHTML += '<a href="' + rede.link + '" target="_blank" rel="noopener noreferrer">' + rede.icone + ' ' + rede.nome + '</a>';
      });
      footerHTML += '</div>';
    }
    
    footerHTML += '</div>';
    footer.innerHTML = footerHTML;
  }

  /* ============================================================
     WHATSAPP (COM MODAL PERSONALIZADO)
     ============================================================ */
  var TELEFONE = '5519971540808';
  var MENSAGEM = 'Olá Paulo, vim pelo site e preciso do seu serviço como técnico em informática.';
  var btn = document.getElementById('btnWhatsapp');
  
  if (btn) {
    var whatsappUrl = 'https://wa.me/' + TELEFONE + '?text=' + encodeURIComponent(MENSAGEM);
    btn.href = whatsappUrl;

    var modal = document.getElementById('modalAviso');
    var btnCancelar = document.getElementById('btnCancelar');
    var btnConfirmar = document.getElementById('btnConfirmar');

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    });

    btnCancelar.addEventListener('click', function () {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    });

    btnConfirmar.addEventListener('click', function () {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      window.open(whatsappUrl, '_blank');
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  /* ============================================================
     SPOTLIGHT SEGUINDO O MOUSE
     ============================================================ */
  var spotlight = document.getElementById('spotlight');
  if (spotlight && window.matchMedia('(pointer: fine)').matches) {
    var mx = 50, my = 40, cx = 50, cy = 40;
    window.addEventListener('pointermove', function (e) {
      mx = (e.clientX / window.innerWidth) * 100;
      my = (e.clientY / window.innerHeight) * 100;
    }, { passive: true });
    (function animate() {
      cx += (mx - cx) * 0.08;
      cy += (my - cy) * 0.08;
      spotlight.style.setProperty('--mx', cx + '%');
      spotlight.style.setProperty('--my', cy + '%');
      requestAnimationFrame(animate);
    })();
  }

  /* ============================================================
     PARTÍCULAS
     ============================================================ */
  var particlesBox = document.getElementById('particles');
  if (particlesBox && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var total = window.innerWidth < 640 ? 12 : 22;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < total; i++) {
      var p = document.createElement('span');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = (100 + Math.random() * 20) + '%';
      var dur = 14 + Math.random() * 18;
      p.style.animationDuration = dur + 's';
      p.style.animationDelay = (-Math.random() * dur) + 's';
      var scale = 0.5 + Math.random() * 1.2;
      p.style.transform = 'scale(' + scale + ')';
      frag.appendChild(p);
    }
    particlesBox.appendChild(frag);
  }

  /* ============================================================
     TILT SUTIL NO PAINEL
     ============================================================ */
  var panel = document.querySelector('.panel');
  if (
    panel &&
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    var rafId = null;
    window.addEventListener('pointermove', function (e) {
      if (rafId) return;
      rafId = requestAnimationFrame(function () {
        var rect = panel.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width - 0.5;
        var py = (e.clientY - rect.top) / rect.height - 0.5;
        var rx = (-py * 3).toFixed(2);
        var ry = (px * 3).toFixed(2);
        panel.style.transform = 'perspective(1200px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
        rafId = null;
      });
    }, { passive: true });

    document.addEventListener('pointerleave', function () {
      panel.style.transform = '';
    });
  }

  /* ============================================================
     EFEITO DE TEXTO DIGITANDO
     ============================================================ */
  var typingText = document.getElementById('typing-text');
  if (typingText && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var frases = [
      "Manutenção e conserto de notebooks em Valinhos/SP.",
      "Formatação Windows 10 e 11.",
      "Troca de tela, teclado e conector de notebook.",
	  "Reparo de carcaça e dobradiça.",
      "Instalação de programas e impressoras.",
      "Visita técnica para computadores de mesa.",
      "Desenvolvimento de sites e suporte remoto."
    ];
    var fraseIndex = 0;
    var charIndex = 0;
    var apagando = false;
    var velocidade = 80;

    function type() {
      var fraseAtual = frases[fraseIndex];
      
      if (apagando) {
        typingText.textContent = fraseAtual.substring(0, charIndex - 1);
        charIndex--;
        velocidade = 40;
      } else {
        typingText.textContent = fraseAtual.substring(0, charIndex + 1);
        charIndex++;
        velocidade = 100;
      }

      if (!apagando && charIndex === fraseAtual.length) {
        apagando = true;
        velocidade = 2000;
      } else if (apagando && charIndex === 0) {
        apagando = false;
        fraseIndex = (fraseIndex + 1) % frases.length;
        velocidade = 500;
      }

      setTimeout(type, velocidade);
    }
    
    setTimeout(type, 1500);
  }
  
    /* ============================================================
     LÓGICA DA PÁGINA "MINHAS FERRAMENTAS"
     ============================================================ */
  var toolsGrid = document.getElementById('tools-grid');
  
  if (toolsGrid) {
    // ---------------------------------------------------------
    // 🛠️ EDITE AQUI A SUA LISTA DE FERRAMENTAS
    // Para adicionar uma nova, copie um bloco { ... } e cole abaixo.
    // Não esqueça da vírgula entre os blocos!
    // "foto": se não tiver foto, deixe as aspas vazias "".
    // ---------------------------------------------------------
    var minhasFerramentas = [
      {
        codigo: "A01",
        nome: "Pen drive Windows 11",
        descricao: "Pen Drive montado no Rufus em GPT/UEFI sem os requisitos.",
      },
	  {
        codigo: "A02",
        nome: "Pen drive Windows 11 com TPM 2.0 e Office 365",
        descricao: "Pen Drive montado no Rufus com TPM 2.0, sem exigência Microsoft + Office 365 pt/br.",
      },
	  {
        codigo: "A03",
        nome: "Pen drive Windows 10 e 11 MBR",
        descricao: "Pen Drive montado no Ventoy em MBR com Windows 10 x64 e 11.",
      },
	  {
        codigo: "A04",
        nome: "Pen drive Windows 10 GPT",
        descricao: "Pen Drive montado no Rufus em GPT/UEFI.",
      },
	  {
        codigo: "A05",
        nome: "Testador Usb Digital Voltímetro",
        descricao: "Testar USB se está funcionando",
      },
	  {
        codigo: "A06",
        nome: "Pinça Anti-Estática",
        descricao: "Pinça anti-estática Yaxun",
      },
	  {
        codigo: "A07",
        nome: "Espátula / Paleta Yaxun",
        descricao: "Paleta/Espátula para abrir notebook",
      },
	  {
        codigo: "A08",
        nome: "Pasta Térmica Tapcamp",
        descricao: "Pasta térmica prata básica",
      },
	  {
        codigo: "A09",
        nome: "Retífica Portátil Exbom",
        descricao: "Micro Retífica Portátil Exbom PRO-RP2076",
      },
	  {
        codigo: "A10",
        nome: "Placa de Vídeo Geforce G210",
        descricao: "Placa De Vídeo Vxpro Geforce G210 1gb Ddr3 Hdmi Vga Dvi",
      },
	  {
        codigo: "A11",
        nome: "Case para HD Externo Exbom",
        descricao: "Case para HD Externo 3.0, Exbom",
      },
	  {
        codigo: "A12",
        nome: "Case SSD M.2 Nvme",
        descricao: "Case Ssd M.2 Nvme X-drive Usb 3.0 Prata Compatível Até 4tb",
      },
    ];

    var searchInput = document.getElementById('search-tool');

    // Função que desenha os cards na tela
    function renderTools(filter) {
      toolsGrid.innerHTML = '';
      var filteredTools = minhasFerramentas.filter(function(tool) {
        var searchTerm = filter.toLowerCase();
        return tool.nome.toLowerCase().includes(searchTerm) || 
               tool.codigo.toLowerCase().includes(searchTerm);
      });

      if (filteredTools.length === 0) {
        toolsGrid.innerHTML = '<p class="no-results">Nenhuma ferramenta encontrada com esse termo.</p>';
        return;
      }

      filteredTools.forEach(function(tool) {
        var card = document.createElement('div');
        card.className = 'tool-card';
        
        card.innerHTML = `
          <div class="tool-info">
            <span class="tool-code">${tool.codigo}</span>
            <h3 class="tool-name">${tool.nome}</h3>
            <p class="tool-desc">${tool.descricao}</p>
          </div>
        `;

        toolsGrid.appendChild(card);
      });
    }

    // Inicializa a página com todas as ferramentas
    renderTools('');

    // Evento de digitação na barra de busca
    if (searchInput) {
      searchInput.addEventListener('input', function() {
        renderTools(this.value);
      });
    }

    // Lightbox removido — página de ferramentas agora é só texto
  }
  
})();