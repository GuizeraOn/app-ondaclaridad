# Documentação Estrutural: App PWA - Onda de la Claridad

Este documento detalha a arquitetura, tecnologias e organização do projeto **Onda de la Claridad**, servindo como guia de desenvolvimento e adaptação do infoproduto no formato Web App (PWA).

## 1. Visão Geral
O app é um **PWA (Progressive Web App)** focado na entrega de uma terapia sonora de 12 minutos e materiais de apoio para um público sênior (50+ anos, mercado LATAM). Ele utiliza uma estética "Clínica Premium e Relaxante" (Dark Navy com acentos em Azul Ciano e Branco) e foco absoluto em **acessibilidade, contraste e zero fricção**. Inclui rastreamento de progresso simples e vitrine de upsells bloqueados.

---

## 2. Stack Tecnológica
* **Framework:** React 19
* **Bundler:** Vite
* **Estilização:** Tailwind CSS 4 (via `@tailwindcss/vite`)
* **Animações:** Framer Motion (transições suaves, sem flashes bruscos para os olhos)
* **Ícones:** Lucide React (com *stroke-width* maior para melhor visibilidade)
* **Roteamento:** React Router Dom 7
* **Estado:** React Context API (Auth e PWA)
* **Persistência:** LocalStorage (Progresso diário de 21 dias e Sessão)

---

## 3. Estrutura de Pastas e Arquivos

```text
/
├── public/                 # Assets estáticos
│   ├── manifest.json       # Configuração do PWA (Nome, Ícones, Cores)
│   ├── onda_claridad.mp3   # Arquivo de áudio principal (12 min)
│   └── dr_mendoza_avatar.webp # Foto/Avatar do Expert para boas-vindas
├── src/
│   ├── components/         # Componentes reutilizáveis
│   │   ├── PWAOnboarding.jsx # Modal visual ensinando idosos a instalar o app
│   │   ├── LockedModule.jsx  # Componente de Módulo de Upsell (com cadeado 🔒)
│   │   └── ProgressTracker.jsx # Tracker de 21 dias de escuta
│   ├── lib/                # Funções utilitárias
│   ├── App.jsx             # ARQUIVO PRINCIPAL (Lógica, Rotas, Telas)
│   ├── main.jsx            # Ponto de entrada do React
│   └── index.css           # Variáveis globais e Tailwind
├── index.html              # HTML base
└── vite.config.js          # Configuração do Vite/React/Tailwind
```

---

## 4. Estrutura de Conteúdo (Mapeamento da VSL)

Todo o conteúdo prometido na VSL foi mapeado para a seguinte estrutura de módulos dentro do App:

* **Módulo 0: Empieza Aquí (Onboarding)**
    * Vídeo de boas-vindas do Dr. Carlos Mendoza ensinando a usar o app.
    * Botão gigante para o Suporte (WhatsApp).
* **Módulo 1: El Tratamiento (Core)**
    * Player do áudio principal (12 minutos).
    * Tracker interativo: "Días escuchados (0/21)".
* **Módulo 2: Biblioteca de Bonos**
    * Bono 1: *El Guardián de Memoria de 1 Minuto* (Link embutido via Gamma App).
    * Bono 2: *Guía Inteligente de Compras en el Supermercado* (Link embutido).
    * Bono 3: *El Botón de Energía* (Link embutido).
* **Módulo 3: Protocolos Avanzados (Monetização Pós-Compra)**
    * Módulos visíveis, porém bloqueados (ex: *Protocolo Nutricional*, *Sueño Profundo*), que redirecionam para links de checkout de Upsell ao serem clicados.

---

## 5. Arquitetura do App (`src/App.jsx`)

### A. Contextos (State Management)
* **AuthContext:** Login extremamente simples. Pede apenas o e-mail de compra para liberar o acesso (salvo no `localStorage`). Para usuários seniores, evitar senhas complexas.
* **PwaContext:** Gerencia o evento `beforeinstallprompt`. Se o usuário estiver no Android/Chrome, mostra um botão flutuante "Instalar Aplicación". Se estiver no iOS/Safari, exibe o tutorial em imagens (Compartilhar > Adicionar à Tela de Início).

### B. Telas (Screens)
1.  **SplashScreen:** Logo "Onda de la Claridad" pulsando suavemente (sinalizando respiração/ondas cerebrais).
2.  **LoginScreen:** Captura o e-mail. Aviso em letras grandes se detectar visualização interna do Facebook/Instagram (WebView), instruindo a abrir no Safari/Chrome.
3.  **HomeScreen (Dashboard):** 
    * Topo: Saudação e Rastreador de Dias.
    * Corpo: Lista de Módulos com botões grandes.
4.  **AudioPlayerScreen:** Tela dedicada apenas ao áudio, sem distrações, focada em reprodução e relaxamento.

### C. Componentes Internos Específicos
* **CustomAudioPlayer:** Player de áudio robusto. Botão de Play/Pause ocupando 30% da tela (acessibilidade). Fundo escuro para não cansar a vista à noite (já que o ritual é antes de dormir).
* **UpsellCard (LockedModule):** Um card levemente desbotado com um ícone de cadeado. Ao clicar, exibe um modal ou redireciona para a página de vendas do Upsell.

---

## 6. Design System e UX (Acessibilidade Sênior)

O público tem 50 a 85+ anos. A interface não pode ser apenas bonita, precisa ser funcional para a demografia.

* **Paleta de Cores (Clínico & Calmo):**
    * **Fundo Principal:** `#0A192F` (Deep Navy Blue - Calmo para a noite, alto contraste).
    * **Cor de Acento/Botões Primários:** `#06B6D4` (Cyan Vibrante - remete à eletricidade neural/cura) ou `#10B981` (Verde Esmeralda - Saúde e Sucesso).
    * **Texto Principal:** `#FFFFFF` (Branco Puro).
    * **Texto Secundário:** `#94A3B8` (Cinza claro, mas legível).
* **Tipografia:**
    * Família: `Inter`, `Roboto` ou `Helvetica Neue` (Fontes *Sans-Serif* robustas). Nada de fontes cursivas ou finas.
    * Tamanho Base (Body): Mínimo de `18px`.
    * Tamanho Títulos: Mínimo de `24px`.
* **Micro-interações:**
    * Sem menus escondidos (*hamburguer menus* complexos). Toda a navegação deve estar disponível na tela inferior (BottomNav) com rótulos de texto abaixo dos ícones.

---

## 7. Como usar como base (Checklist de Replicação)

Para transformar o projeto base neste novo app:

1.  **Limpeza de Identidade Antiga:**
    * Acesse `tailwind.config.js` / `index.css` e altere a cor primária de Dourado (`#C9A84C`) para Ciano (`#06B6D4`).
2.  **Atualização de Assets:**
    * Substitua o `manifest.json` com o nome "Onda Claridad" e as novas cores de tema (`theme_color: #0A192F`).
    * Troque o arquivo `protocolo.mp3` pelo áudio de 12 minutos das Ondas Gamma.
3.  **Refatoração do Tracking (O Pulo do Gato):**
    * Ajuste a lógica do `localStorage` de `completed_modules` para um contador de `days_listened` (0 a 21 dias). O idoso quer ver que está cumprindo o tratamento diariamente.
4.  **Implementação da Vitrine de Upsells:**
    * Crie o novo array de dados de navegação misturando Módulos Livres (Destravados) e Módulos de Upsell (Bloqueados com link de checkout atrelado).
