var __module = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/module.ts
  var module_exports = {};
  __export(module_exports, {
    catalog: () => catalog,
    refresh: () => refresh
  });

  // node_modules/haku-sdk/lib/chunk-M73TU4LD.js
  var sandboxUnavailableModules = [
    "assert",
    "async_hooks",
    "buffer",
    "child_process",
    "cluster",
    "crypto",
    "dgram",
    "diagnostics_channel",
    "dns",
    "domain",
    "events",
    "fs",
    "fs/promises",
    "http",
    "http2",
    "https",
    "inspector",
    "module",
    "net",
    "os",
    "path",
    "perf_hooks",
    "process",
    "querystring",
    "readline",
    "repl",
    "stream",
    "string_decoder",
    "sys",
    "timers",
    "tls",
    "trace_events",
    "tty",
    "url",
    "util",
    "v8",
    "vm",
    "wasi",
    "worker_threads",
    "zlib"
  ];
  var builtins = new RegExp(`^(node:.*|${sandboxUnavailableModules.map((name) => name.replace("/", "\\/")).join("|")})(\\/.*)?$`);
  function defineRuntimeModule(module) {
    return module;
  }

  // src/module.ts
  var GiB = 1024 ** 3;
  async function volumes(ctx) {
    const response = await ctx.fetch(ctx.settings.address, { headers: { authorization: `Bearer ${ctx.secret("token")}` } });
    if (!response.ok) throw new Error(`The metrics endpoint answered ${response.status}.`);
    const body = await response.json();
    if (!Array.isArray(body?.volumes)) throw new Error("The answer has no volumes list.");
    return body.volumes.filter((volume) => typeof volume?.id === "string" && volume.id).slice(0, 100);
  }
  var { catalog, refresh } = defineRuntimeModule({
    async catalog(ctx) {
      return (await volumes(ctx)).map(({ id, label }, order) => ({
        key: id,
        label: String(label || id).slice(0, 120),
        icon: "hard_drive",
        capabilities: ["sensor.number.v1"],
        order
      }));
    },
    // A failed read throws, so the last values stay and go stale. A volume that's gone reads as unavailable.
    async refresh(ctx, keys) {
      const listed = new Map((await volumes(ctx)).map((volume) => [volume.id, volume]));
      return keys.map((key) => {
        const bytes = listed.get(key)?.availableBytes;
        return { key, capability: "sensor.number.v1", value: typeof bytes === "number" ? { value: bytes / GiB, unit: "GiB" } : null };
      });
    }
  });
  return __toCommonJS(module_exports);
})();
