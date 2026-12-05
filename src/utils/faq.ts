export interface FaqItem {
  question: string;
  answer: string;
}

const QUESTION =
  /[?？]|[吗呢吧]$|怎么|如何|为什么|什么|多少|哪些|在哪|能不能|要不要|该不该|行不行|值不值|有没有|是不是$|^\s*(is|are|do|does|can|should|why|how|what|which|when)\b/i;
const MAX_ANSWER = 300;

function cleanInline(s: string): string {
  return s
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/~~([^~]+)~~/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** 跳过不适合作为答案正文的行：列表、表格、代码围栏、引用、图片 */
function isNonProse(line: string): boolean {
  return /^(```|[-*+]\s|\d+\.\s|\||>|!\[)/.test(line);
}

/**
 * 从正文里提取「疑问式小标题 + 紧随其后的说明段落」作为 FAQPage 问答对。
 * 答案合并该标题下最多 3 个正文段落（跳过列表/表格/代码），并限制长度。
 */
export function extractFaqs(body: string, max = 8): FaqItem[] {
  if (!body) return [];
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const out: FaqItem[] = [];

  for (let i = 0; i < lines.length; i++) {
    const m = /^#{2,3}\s+(.+?)\s*$/.exec(lines[i]);
    if (!m) continue;
    let question = cleanInline(m[1]);
    if (!question || !QUESTION.test(question)) continue;
    // 「疑问+结论」钩子式标题：只保留问号前的疑问部分作为问题
    const qMark = question.search(/[?？]/);
    if (qMark > 0) question = question.slice(0, qMark + 1);

    const paragraphs: string[] = [];
    let inFence = false;
    for (let j = i + 1; j < lines.length; j++) {
      const l = lines[j];
      if (/^#{1,3}\s/.test(l)) break;
      if (/^```/.test(l.trim())) { inFence = !inFence; continue; }
      if (inFence) continue;
      const trimmed = l.trim();
      if (!trimmed) continue;
      if (isNonProse(trimmed)) continue;
      paragraphs.push(trimmed);
      if (paragraphs.length >= 3) break;
    }

    let answer = cleanInline(paragraphs.join(" "));
    if (answer.length > MAX_ANSWER) {
      answer = answer.slice(0, MAX_ANSWER).replace(/\s+\S*$/, "") + "…";
    }
    if (answer.length >= 15) out.push({ question, answer });
    if (out.length >= max) break;
  }

  return out;
}
