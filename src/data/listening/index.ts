// 導讀文章「聽力練習」資料（顯示在對應文章底部）：每堂一段由 Gemini Notebook（NotebookLM）讀本站導讀生成的英文語音摘要。
// 只收 AI 生成、來源為本站導讀的音檔與其逐字稿；Stanford 課堂原音的逐字稿不放（著作權）。
// 音檔放在 public/audio/listening/<series-slug>/；轉逐字稿用 node scripts/transcribe.mjs <音檔>。

export interface ListeningItem {
  id: string;
  lecture: string;
  title: string;
  /** 對應導讀文章的 post id（src/content/posts 底下，不含副檔名） */
  post: string;
  audio: string;
  duration: string;
  /** 中文重點，可用 **粗體** */
  points: string[];
  words: { en: string; zh: string; sound: string }[];
  transcript: { time: string; text: string }[];
  /** 轉錄修正，以及 AI 摘要和課堂說法不同的地方 */
  notes: string[];
  qs: { q: string; a: string }[];
  say: string;
  model: string;
}

export const listeningBySeries: Record<string, ListeningItem[]> = {
  "stanford-cs329z": [
    {
      "id": "lecture-01",
      "lecture": "第 1 堂",
      "title": "查證與記憶",
      "post": "ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems",
      "audio": "/audio/listening/stanford-cs329z/lecture-01.mp3",
      "duration": "1:36",
      "points": [
        "前半講查證：只靠想的模型會幻覺（hallucinate），ReAct 邊想邊查，查 Apple Remote → 找到 Front Row → 再查 Front Row software。",
        "後半講三種記憶：episodic 存過去的經驗、semantic 存一般知識、procedural 存技能（Voyager 技能庫）。",
        "**AI 摘要有些地方跟老師說法不一樣**，答案區會列出來；想聽老師原音，從導讀文章的錄影連結進去。"
      ],
      "words": [
        {
          "en": "hallucinate",
          "zh": "幻覺、編造",
          "sound": "huh-LOO-sih-nate"
        },
        {
          "en": "double-check",
          "zh": "再確認",
          "sound": "DUB-ul-check"
        },
        {
          "en": "confidently",
          "zh": "很有把握地",
          "sound": "CON-fih-dent-lee"
        },
        {
          "en": "realize",
          "zh": "發現、意識到",
          "sound": "REE-uh-lize"
        },
        {
          "en": "specific",
          "zh": "具體的",
          "sound": "spuh-SIF-ik"
        },
        {
          "en": "short-term focus",
          "zh": "短期注意力",
          "sound": "short-term FOH-kus"
        },
        {
          "en": "episodic",
          "zh": "經驗的",
          "sound": "ep-ih-SOD-ik"
        },
        {
          "en": "semantic",
          "zh": "知識的",
          "sound": "suh-MAN-tik"
        },
        {
          "en": "procedural",
          "zh": "程序的",
          "sound": "pruh-SEE-jer-ul"
        },
        {
          "en": "recipe",
          "zh": "做法（比喻技能）",
          "sound": "RES-ih-pee"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on AI agents. So AI agents are basically smart computer programs that take actions for us. But to be truly useful, they must double-check real-world facts instead of guessing. And they need a human-like memory."
        },
        {
          "time": "0:14",
          "text": "First, a basic AI can sound incredibly smart but still hallucinate, which just means it confidently makes things up. Really, what good is a beautiful answer if the very first fact is completely wrong? For example, if you ask an AI, what software controlled the original Apple Remote? A thinking-only model might just guess Apple TV. It sounds right, but it's a fake fact."
        },
        {
          "time": "0:35",
          "text": "Second, to stop guessing, agents use a method called **ReAct**. That stands for Reasoning and Acting. Instead of just guessing, the agent acts by searching the internet. It searches Apple Remote and learns the software was actually called Front Row. When it gets mixed results, it realizes it needs to be specific and searches Front Row Software to find the exact truth."
        },
        {
          "time": "0:55",
          "text": "But once an agent finds a fact, where does it go? Finally, agents need memory because they can't hold everything in their short-term focus. They use three main types. One is episodic memory, which saves past experiences like remembering a search failed yesterday. Two is semantic memory, which stores general knowledge, like knowing your favorite topic. Three is procedural memory, which stores actual skills. Think of this like the Voyager skill library. Once the AI writes good code, it saves that recipe to easily reuse next time."
        },
        {
          "time": "1:26",
          "text": "To be truly helpful, an AI agent can't just think. It absolutely must check facts in the real world and use different types of memory to store what it learns."
        }
      ],
      "notes": [
        "Whisper 把 ReAct 寫成 REACT，已改正（粗體）。這段 AI 語音發音很清楚，其他地方沒有改。",
        "AI 摘要跟課堂不同的地方：①「Apple TV」是 AI 自己舉的錯誤答案，老師沒講；② 老師說 semantic memory 是「把發生過的事歸納成小摘要」，AI 講成「一般知識」；③ 老師沒說「短期注意力」，他講的是 context window。"
      ],
      "qs": [
        {
          "q": "What does \"hallucinate\" mean in this audio?",
          "a": "It means the AI confidently makes things up."
        },
        {
          "q": "What did the agent search after \"Front Row\" gave mixed results?",
          "a": "Front Row Software."
        },
        {
          "q": "Which type of memory stores skills, and what is the example?",
          "a": "Procedural memory. The example is the Voyager skill library."
        }
      ],
      "say": "講出：為什麼 agent 要查證事實，以及三種記憶。最後加一句：AI 摘要跟老師的說法哪裡不一樣。",
      "model": "AI agents can hallucinate, which means they confidently make things up. ReAct fixes this by searching. It searched Apple Remote, found Front Row, then searched Front Row software to be specific. Agents also need memory: episodic for past experiences, semantic for knowledge, and procedural for skills, like Voyager. One difference: the lecturer described semantic memory as summaries of what happened, not general knowledge."
    },
    {
      "id": "lecture-02",
      "lecture": "第 2 堂",
      "title": "控制 AI 讀什麼、寫什麼",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-02-llms-for-builders",
      "audio": "/audio/listening/stanford-cs329z/lecture-02.mp3",
      "duration": "1:24",
      "points": [
        "前半講 **context engineering**：context 是有限的預算，不是水桶。不要一次塞整份文件，先給目錄、URL 這類輕量索引，真的需要做決定時才讀全文。",
        "後半講 **structured output 結構化輸出**：強迫模型照固定格式回答，格式就像一份契約。",
        "重點句：格式對不等於內容對。例子是信裡寫「週四可以談」，模型把會議表單填得很漂亮，卻漏了時區、日期和收件人。"
      ],
      "words": [
        {
          "en": "context",
          "zh": "前文、給模型讀的資訊",
          "sound": "CON-text"
        },
        {
          "en": "budget",
          "zh": "預算",
          "sound": "BUD-jit"
        },
        {
          "en": "overwhelming",
          "zh": "讓人招架不住的",
          "sound": "oh-ver-WEL-ming"
        },
        {
          "en": "table of contents",
          "zh": "目錄",
          "sound": "TAY-bul uv CON-tents"
        },
        {
          "en": "lightweight index",
          "zh": "輕量索引",
          "sound": "LITE-wate IN-dex"
        },
        {
          "en": "structured output",
          "zh": "結構化輸出",
          "sound": "STRUK-cherd OUT-put"
        },
        {
          "en": "contract",
          "zh": "契約",
          "sound": "CON-tract"
        },
        {
          "en": "time zone",
          "zh": "時區",
          "sound": "TIME zone"
        },
        {
          "en": "reliable",
          "zh": "可靠的",
          "sound": "rih-LIE-uh-bul"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on Stanford **CS329Z** lecture 2. This guide reveals how AI models actually read text and choose words, which is the secret to building smart AI assistants. So building a good AI starts with how we feed it information. First, let's look at context engineering. Now context just means the information you give the AI to read at one time. It's a limited budget, not a big bucket. You really shouldn't give the AI everything at once. Imagine dropping a heavy textbook on a student's desk. Overwhelming, right?"
        },
        {
          "time": "0:28",
          "text": "It's much better to hand them a table of contents. AI works the exact same way. Instead of a whole long document, just give it a short URL or a lightweight index. Only make the AI read the full text later when it actually needs it to make a decision. Now once we control what the AI reads, we have to strictly manage what it writes back to us. Second, we use structured outputs. This basically means forcing the AI to organize its answer into a specific form or chart. Think of this format as a contract."
        },
        {
          "time": "0:56",
          "text": "So why isn't a correct format enough? Well, just because the format looks right doesn't mean the facts are right. For instance, if an email says we can meet Thursday, the AI might correctly fill out the meeting form, but it might completely miss the time zone, the exact date, and who is receiving the email. You have to check the real meaning, not just the shape of the answer. Ultimately, building a reliable AI means carefully controlling the information it reads and strictly checking the details it writes."
        }
      ],
      "notes": [
        "Whisper 把 CS329Z 寫成 CS3290，已改正（粗體）。",
        "跟來源對照：①「context 是預算不是水桶」和「先給索引、需要時才讀全文」出自導讀裡的 Anthropic 讀物，不是老師的投影片；②「週四可以談」是導讀自己舉的例子，不是課堂內容；③ 課堂主軸的解碼、注意力、KV cache，這段 AI 摘要都沒講。"
      ],
      "qs": [
        {
          "q": "What does the audio compare context to?",
          "a": "A limited budget, not a big bucket."
        },
        {
          "q": "Instead of a whole long document, what should you give the AI first?",
          "a": "A short URL or a lightweight index, like a table of contents."
        },
        {
          "q": "In the Thursday email example, what did the AI miss?",
          "a": "The time zone, the exact date, and who is receiving the email."
        }
      ],
      "say": "講出：為什麼不要一次給模型所有資料，以及為什麼格式對還不夠。",
      "model": "Context is a limited budget, so you shouldn't give the model everything at once. Give it a short index first, and let it read the full text only when it needs to decide something. For outputs, a structured format works like a contract. But a correct format doesn't mean correct facts. In the Thursday email example, the form looks fine but misses the time zone, the date, and the receiver."
    }
  ],
};

/** 依導讀文章的 post id 查聽力練習；文章頁用這個決定要不要顯示。 */
export const listeningByPost: ReadonlyMap<string, ListeningItem> = new Map(
  Object.values(listeningBySeries).flat().map((item) => [item.post, item]),
);
