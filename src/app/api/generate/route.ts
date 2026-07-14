import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type GenerateRequest = {
  productName?: string;
  introduction?: string;
  targetUser?: string;
  sellingPoints?: string[];
  channels?: string[];
};

type GenerateOutput = {
  mainTitle: string;
  subtitle: string;
  cta: string;
  shortCopies: string[];
  longCopy: string;
};

const DEEPSEEK_API_URL = "https://api.deepseek.com/chat/completions";

function asCleanString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function asCleanStringArray(value: unknown) {
  if (!Array.isArray(value)) return [];

  return value
    .map((item) => asCleanString(item))
    .filter((item) => item.length > 0);
}

function validatePayload(payload: GenerateRequest) {
  const productName = asCleanString(payload.productName);
  const introduction = asCleanString(payload.introduction);
  const targetUser = asCleanString(payload.targetUser);
  const sellingPoints = asCleanStringArray(payload.sellingPoints);
  const channels = asCleanStringArray(payload.channels);

  if (!productName) throw new Error("请填写产品名。");
  if (!introduction) throw new Error("请填写产品介绍。");
  if (!targetUser) throw new Error("请填写目标用户。");
  if (sellingPoints.length === 0) throw new Error("请至少填写一个卖点。");
  if (channels.length === 0) throw new Error("请至少选择一个投放渠道。");

  return {
    productName,
    introduction,
    targetUser,
    sellingPoints,
    channels,
  };
}

function buildPrompt(input: ReturnType<typeof validatePayload>) {
  return [
    "你是一名资深增长营销文案专家。请根据下面的产品信息生成中文营销文案。",
    "",
    "要求：",
    "1. 文案要具体、有转化导向，不要空泛口号。",
    "2. 输出必须是合法 JSON，不要输出 Markdown 代码块。",
    "3. JSON 字段必须包含：mainTitle, subtitle, cta, shortCopies, longCopy。",
    "4. shortCopies 必须是 3 条字符串数组。",
    "5. longCopy 可以使用 Markdown，包含痛点、解决方案、信任背书和行动号召。",
    "",
    "产品信息：",
    `产品名：${input.productName}`,
    `一句话介绍：${input.introduction}`,
    `目标用户：${input.targetUser}`,
    `核心卖点：${input.sellingPoints.join("；")}`,
    `投放渠道：${input.channels.join("、")}`,
  ].join("\n");
}

function extractChatCompletionText(data: unknown) {
  if (!data || typeof data !== "object" || !("choices" in data)) return "";
  const choices = data.choices;
  if (!Array.isArray(choices)) return "";

  const firstChoice = choices[0];
  if (!firstChoice || typeof firstChoice !== "object" || !("message" in firstChoice)) {
    return "";
  }

  const message = firstChoice.message;
  if (!message || typeof message !== "object" || !("content" in message)) {
    return "";
  }

  return typeof message.content === "string" ? message.content : "";
}

function parseOutput(text: string): GenerateOutput {
  try {
    const parsed = JSON.parse(text) as Partial<GenerateOutput>;
    return {
      mainTitle: asCleanString(parsed.mainTitle) || "生成的营销主标题",
      subtitle: asCleanString(parsed.subtitle) || "这里是生成的副标题",
      cta: asCleanString(parsed.cta) || "立即开始",
      shortCopies: asCleanStringArray(parsed.shortCopies).slice(0, 3),
      longCopy: asCleanString(parsed.longCopy) || text,
    };
  } catch {
    return {
      mainTitle: "生成的营销文案",
      subtitle: "模型已返回一版可用文案",
      cta: "立即开始",
      shortCopies: [],
      longCopy: text,
    };
  }
}

async function callModel(input: ReturnType<typeof validatePayload>) {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  const model = process.env.DEEPSEEK_MODEL || "deepseek-v4-flash";

  if (!apiKey) {
    throw new Error("缺少 DEEPSEEK_API_KEY，请先在 .env.local 中配置模型密钥。");
  }

  const response = await fetch(DEEPSEEK_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: "system",
          content: "你只输出合法 JSON，不要输出 Markdown 代码块或额外解释。",
        },
        {
          role: "user",
          content: buildPrompt(input),
        },
      ],
      response_format: {
        type: "json_object",
      },
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    const message =
      data?.error?.message ||
      data?.message ||
      "模型生成失败，请稍后重试。";
    throw new Error(message);
  }

  const text = extractChatCompletionText(data);
  if (!text) {
    throw new Error("模型没有返回可展示的文案。");
  }

  return parseOutput(text);
}

function toOutputText(output: GenerateOutput) {
  return [
    `# ${output.mainTitle}`,
    "",
    output.subtitle,
    "",
    `CTA: ${output.cta}`,
    "",
    "## 短文案",
    ...output.shortCopies.map((copy, index) => `${index + 1}. ${copy}`),
    "",
    "## 长文案",
    output.longCopy,
  ].join("\n");
}

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "请先登录。" }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("generations")
    .select(
      "id, product_name, introduction, target_user, selling_points, channels, input_payload, output_payload, output_text, status, error_message, created_at",
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ items: data ?? [] });
}

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "请先登录。" }, { status: 401 });
  }

  let input: ReturnType<typeof validatePayload>;

  try {
    input = validatePayload((await request.json()) as GenerateRequest);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "请求参数不正确。" },
      { status: 400 },
    );
  }

  try {
    const output = await callModel(input);
    const outputText = toOutputText(output);

    const { data, error } = await supabase
      .from("generations")
      .insert({
        user_id: user.id,
        product_name: input.productName,
        introduction: input.introduction,
        target_user: input.targetUser,
        selling_points: input.sellingPoints,
        channels: input.channels,
        input_payload: input,
        output_payload: output,
        output_text: outputText,
        status: "success",
      })
      .select("id, created_at")
      .single();

    if (error) throw error;

    return NextResponse.json({
      id: data.id,
      createdAt: data.created_at,
      input,
      output,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "生成失败，请稍后重试。";

    await supabase.from("generations").insert({
      user_id: user.id,
      product_name: input.productName,
      introduction: input.introduction,
      target_user: input.targetUser,
      selling_points: input.sellingPoints,
      channels: input.channels,
      input_payload: input,
      status: "failed",
      error_message: message,
    });

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
