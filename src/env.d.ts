// Segredos do Worker (cadastrados com `wrangler secret put`, nao ficam no wrangler.jsonc).
// O `wrangler types` nao os conhece, por isso sao declarados aqui.
// Opcionais: se faltarem, o aviso no Telegram simplesmente nao e enviado.
interface Env {
	TELEGRAM_BOT_TOKEN?: string;
	TELEGRAM_CHAT_ID?: string;
}
