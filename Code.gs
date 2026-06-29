/**
 * BACKEND - PORTAL DE GESTÃO (Google Apps Script)
 * ------------------------------------------------------------------
 * Sistema genérico de fluxo de aprovação e gestão de despesas.
 */

// --- CONFIGURAÇÕES DO USUÁRIO ---
const CONFIG = {
  EMAIL_COMERCIAL: "seu-email@exemplo.com", // Substitua pelo e-mail do gestor técnico
  EMAIL_FINANCEIRO: "financeiro@exemplo.com, financeiro2@exemplo.com", // Substitua pelos e-mails do financeiro
  NOME_ABA_DESPESAS: "Despesas",
  NOME_ABA_COLABORADORES: "Colaboradores"
};

function doGet() {
  return HtmlService.createTemplateFromFile('Index')
      .evaluate()
      .setTitle('Portal de Gestão')
      .setSandboxMode(HtmlService.SandboxMode.IFRAME)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Dica: Nas funções abaixo, substitua as chamadas fixas pelo objeto CONFIG
// Exemplo: var sheet = ss.getSheetByName(CONFIG.NOME_ABA_DESPESAS);
