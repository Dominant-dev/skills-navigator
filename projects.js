/* Dominant — Skills Navigator. Single source of truth for all cards.
   Add a project = add an object here. No build step. */
window.NAV_DATA = {
  owner: "Dominant-dev",
  brand: "DOMINANT",
  tagline: "Crafting systems. Delivering value.",
  intro:
    "Full-stack engineer & IT project lead. I build automation, integrations and " +
    "AI agents — paste a problem, get a shipped tool. Below: my work, grouped by domain.",
  categories: [
    {
      id: "desktop",
      icon: "▣",
      title: "Desktop Tools",
      blurb: "Native cross-platform apps that do one job perfectly.",
      projects: [
        {
          name: "Vidbytok",
          uk: "відбиток",
          tag: "one-click website copier",
          desc:
            "Paste any URL — get a complete offline mirror. Auto-detects static vs " +
            "headless-browser engine (SPA / Cloudflare), auto-picks crawl depth, zips the result.",
          stack: ["Electron", "Node.js", "website-scraper", "CRT UI"],
          repo: "vidbytok",
          live: "",
          status: "shipped",
        },
      ],
    },
    {
      id: "ai-agents",
      icon: "◉",
      title: "AI Agents",
      blurb: "Claude-powered agents that do real work, not demos.",
      projects: [
        {
          name: "Dopys",
          uk: "допис",
          tag: "AI that posts in your voice",
          desc:
            "Learns your writing style from past Telegram posts, turns a one-line idea " +
            "into a finished draft, iterates on voice feedback, ships to a review channel.",
          stack: ["Python", "Anthropic SDK", "Telethon", "prompt caching"],
          repo: "dopys",
          live: "",
          status: "mvp",
        },
        {
          name: "Pidtrymka",
          uk: "підтримка",
          tag: "AI customer-support agent",
          desc:
            "Drop-in support widget. Answers strictly from your knowledge base, cites " +
            "sources, escalates what it can't handle. RAG over your docs.",
          stack: ["Node.js", "Express", "Anthropic SDK", "RAG"],
          repo: "pidtrymka",
          live: "",
          status: "mvp",
        },
        {
          name: "Dzvinar",
          uk: "дзвінар",
          tag: "AI voice call agent",
          desc:
            "Conversational call engine: goal-driven dialogue, objection handling, " +
            "structured outcome. Telephony is pluggable — runs in a CLI simulator out of the box.",
          stack: ["Node.js", "Anthropic SDK", "state machine", "TTS/STT iface"],
          repo: "dzvinar",
          live: "",
          status: "mvp",
        },
        {
          name: "Rozumnyk",
          uk: "розумник",
          tag: "streaming chat assistant",
          desc:
            "Clean self-hosted ChatGPT-style assistant: streaming responses, system-prompt " +
            "presets, conversation memory. Your key, your data, no middleman.",
          stack: ["Node.js", "Express", "Anthropic SDK", "SSE streaming"],
          repo: "rozumnyk",
          live: "",
          status: "mvp",
        },
      ],
    },
    {
      id: "automation",
      icon: "⟳",
      title: "Automation & Integrations",
      blurb: "Glue between systems: bots, APIs, payment flows, data pipelines.",
      projects: [
        {
          name: "Telegram-CRM",
          uk: "CRM у месенджері",
          tag: "CRM logic inside Telegram",
          desc:
            "Clients, deals, activities and a communication funnel — fully inside a " +
            "Telegram bot. Payment integrations and webhooks.",
          stack: ["Node.js", "Python", "Telegram Bot API"],
          repo: "",
          live: "",
          status: "case-study",
        },
      ],
    },
  ],
};
