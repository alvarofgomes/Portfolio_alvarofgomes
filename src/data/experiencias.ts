import type { Experiencia } from "@/types/models";

// Ordem da lista = ordem que aparece na timeline: mais recente primeiro.
export const experiencias: Experiencia[] = [
  {
    empresa: "MV",
    cargo: {
      pt: "Desenvolvedor Júnior — Framework e Tecnologia",
      en: "Junior Developer — Framework and Technology"
    },
    periodo: { pt: "11/2026 — Atual", en: "11/2026 — Present" },
    atual: true,
    bullets: {
      pt: [
        "Responsável por dois projetos do sistema de gestão hospitalar, incluindo o módulo de Saúde Pública, que utiliza submódulos Git",
        "Leitura e análise de código Java durante os merges entre linhas de versão, validando conflitos e integridade antes do build",
        "Versionamento com Git e GitFlow: criação de linhas de versão, upmerge entre releases e execução de pipelines de CI no GitLab",
        "Geração e entrega de pacotes para a base de clientes em produção, aplicando o merge entre branches e as regras de build da empresa"
      ],
      en: [
        "Responsible for two projects of the hospital management system, including the Public Health module, which uses Git submodules",
        "Reading and reviewing Java code during merges between version lines, validating conflicts and integrity before the build",
        "Versioning with Git and GitFlow: creating version lines, upmerging between releases and running CI pipelines on GitLab",
        "Package generation and delivery to the production client base, applying branch merges and the company's build rules"
      ]
    }
  },
  {
    empresa: "GW Sistemas",
    cargo: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    periodo: { pt: "11/2025 — 09/2026", en: "11/2025 — 09/2026" },
    atual: false,
    bullets: {
      pt: [
        "Desenvolvimento e manutenção de sistema TMS (gestão de transporte) em produção, atuando em múltiplos módulos — logística, frotas e transporte — com Java 8/17, JSP e JavaScript",
        "Implementação de regras de negócio no banco PostgreSQL: criação e manutenção de views, triggers e functions em PL/pgSQL, incluindo controle de estoque reservado versus disponível em fluxos de expedição",
        "Criação e correção de relatórios JasperReports personalizados por cliente, resolvendo incompatibilidades de versão de JVM entre Java 8 e Java 17 na compilação",
        "Investigação de bugs até a causa raiz, levantamento de requisitos e participação em code review via Pull Request com padrão estruturado de documentação"
      ],
      en: [
        "Development and maintenance of a TMS (Transportation Management System) in production, working across multiple modules — logistics, fleet and transportation — with Java 8/17, JSP and JavaScript",
        "Business rules implemented in the PostgreSQL database: creation and maintenance of views, triggers and functions in PL/pgSQL, including reserved vs. available stock control in shipping flows",
        "Creation and fixing of per-client JasperReports reports, resolving JVM version incompatibilities between Java 8 and Java 17 at compile time",
        "Root-cause bug investigation, requirements gathering and participation in code review via Pull Request with a structured documentation standard"
      ]
    }
  }
];
