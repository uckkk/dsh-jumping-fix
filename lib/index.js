import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "扑人纠正";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "jumping_fix",
    description: "扑人纠正：按参数返回行为纠正建议。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  return { output: { tips: ["扑人时不理（转身，别推/叫）", "四脚着地才奖励（忽略扑）", "进门先冷静再互动（不兴奋）", "口令'坐'替代扑（替代行为）", "全家一致（别一人纵容）"] , note: "扑人纠正：'忽略扑、奖励四脚着地'（不推不打——推也是注意）、进门冷静、用'坐'替代。" } };
})(args),
  }));
}

export { apply, inject, name };
