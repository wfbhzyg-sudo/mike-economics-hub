import { now } from './store.mjs';
import { assert, text } from './validation.mjs';

export async function deviceRoutes({
  body, db, encrypt, method, req, respond, route, teacher, user
}) {
  teacher();
  if (method === "GET") {
    const d = await db.get("device"),
      settings = await db.get("model-settings");
    return respond({
      device: d
        ? {
            name: settings.execution === "cloud" ? "DeepSeek 云端批改" : d.name,
            execution: settings.execution || "local",
            lastSeen: d.lastSeen,
            online:
              !d.revoked && (d.execution || "local") === (settings.execution || "local") && Date.now() - Date.parse(d.lastSeen) < 45000,
            modelReady: d.modelReady,
            model: d.model,
            busy: d.busy,
            lastError: d.lastError,
            revoked: d.revoked,
          }
        : null,
      settings: {
        ...settings,
        apiKeyEncrypted: undefined,
        hasApiKey: Boolean(settings.apiKeyEncrypted),
        hasDeepSeekKey: Boolean((await db.get("model-profile:deepseek"))?.apiKeyEncrypted),
      },
    });
  }
  const b = await body(req);
  if (route[1] === "settings" && method === "PUT") {
    const old = await db.get("model-settings");
    const savedDeepSeek = await db.get("model-profile:deepseek");
    const deepseek = b.provider === "deepseek";
    const provider = deepseek || b.provider === "openai" ? "openai" : "ollama";
    const u = new URL(deepseek ? "https://api.deepseek.com" : text(b.baseUrl, 500));
    assert(provider === "ollama"
      ? ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname) && u.protocol === "http:"
      : u.protocol === "https:" && b.cloudConsent === true,
      "本地模型仅使用本机地址；外部 API 需确认传送资料");
    assert(!u.username && !u.password && !u.search && !u.hash, "模型地址不能包含凭据或查询参数");
    const baseUrl = u.toString().replace(/\/$/, "");
    const sameProvider = old.provider === provider && old.baseUrl === baseUrl;
    const apiKeyEncrypted = b.apiKey ? encrypt(text(b.apiKey, 2000)) : sameProvider ? old.apiKeyEncrypted : deepseek ? savedDeepSeek?.apiKeyEncrypted || "" : "";
    assert(provider === "ollama" || apiKeyEncrypted, "请填写此服务商的 API Key");
    const settings = {
      id: "model-settings", provider, baseUrl,
      execution: deepseek ? "cloud" : "local",
      model: deepseek ? "deepseek-flash" : text(b.model, 120),
      apiKeyEncrypted, cloudConsent: provider === "openai", updatedAt: now(),
      autoPublishValidatedFor:b.autoPublishValidated===true?[provider,baseUrl,deepseek?'deepseek-flash':text(b.model,120)].join('|'):'',
    };
    assert(settings.model, "请填写模型名称");
    await db.tx(async c => {
      const running = (await c.query(`SELECT count(*)::int n FROM ${db.jobs} WHERE status='running' AND lease_until>now()`)).rows[0].n;
      assert(!running, "当前批改尚未完成，请稍后切换引擎", 409);
      if (deepseek) await db.put("settings", { id: "model-profile:deepseek", apiKeyEncrypted, updatedAt: now() }, c);
      await db.put("settings", settings, c);
      await db.audit(user.id, "model_settings", "device", c);
    });
    return respond({ ok: true });
  }
  if (route[1] === "test" && method === "POST") {
    const settings = await db.get("model-settings");
    assert(settings.provider !== "openai" || (settings.apiKeyEncrypted && settings.cloudConsent), "请先保存 API Key 并确认传送资料");
    const jobId = await db.enqueue("test", "device-test", {});
    return respond({ jobId });
  }
  if (route[1] === "pause" && method === "POST") {
    await db.tx(async c => {
      const d = await db.get("device", c);
      assert(d, "设备未配对", 404);
      d.revoked = Boolean(b.paused);
      await db.put("device", d, c);
      await db.audit(user.id, "device_pause", d.id, c);
    }, "device");
    return respond({ ok: true });
  }
}
