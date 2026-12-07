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
    },
    {
      "id": "lecture-03",
      "lecture": "第 3 堂",
      "title": "切 chunk、選搜尋、讓 agent 決定",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-03-rag",
      "audio": "/audio/listening/stanford-cs329z/lecture-03.mp3",
      "duration": "1:20",
      "points": [
        "**RAG** 是讓 AI 先查外部資料再回答，不用靠猜。這段講三件事。",
        "第一，**chunk 怎麼切**很重要。切錯位置，關鍵資訊就斷掉：「成長 500 萬美元」這個數字跟公司名 Acme 被切到不同段，那個數字就沒用了。",
        "第二，**不同搜尋法解不同問題**：找錯誤碼這種精確字面用 keyword 搜尋，找換了說法的概念用 dense（依語意）搜尋，通常兩個合併最好。",
        "第三，**agentic RAG**：讓 agent 自己決定何時查、問什麼、何時停。查不到就承認不知道，不要編答案。"
      ],
      "words": [
        {
          "en": "external",
          "zh": "外部的",
          "sound": "ex-TER-nul"
        },
        {
          "en": "chunking",
          "zh": "把文件切成小段",
          "sound": "CHUNK-ing"
        },
        {
          "en": "slice",
          "zh": "切開",
          "sound": "SLICE"
        },
        {
          "en": "isolated",
          "zh": "孤立的、被切開的",
          "sound": "EYE-so-lay-tid"
        },
        {
          "en": "exact",
          "zh": "精確的",
          "sound": "ig-ZACT"
        },
        {
          "en": "error code",
          "zh": "錯誤碼",
          "sound": "AIR-er code"
        },
        {
          "en": "dense",
          "zh": "密集（向量）的，這裡指依語意搜尋",
          "sound": "DENSE"
        },
        {
          "en": "wording",
          "zh": "措辭、用字",
          "sound": "WER-ding"
        },
        {
          "en": "crucially",
          "zh": "最關鍵的是",
          "sound": "KROO-shul-ee"
        },
        {
          "en": "evidence",
          "zh": "證據",
          "sound": "EV-ih-dence"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on building your first **RAG** system from Stanford's **CS329Z** class. This guide shows how to build a RAG system, which gives an AI external facts to read, so it doesn't have to guess. First, how you cut your text matters. This is called chunking, meaning you slice a long document into smaller pieces for the AI. Think of it like cutting up a photograph. Cut off the face, and you lose the most important part."
        },
        {
          "time": "0:20",
          "text": "If you slice a document and separate a $5 million growth number from the Acme company name, that isolated number is totally useless to the AI. So, once you have good chunks, how does the AI actually find the right one? Second, different search methods solve different problems. The system has to search your chunks to find answers, and no single method is perfect. So, do you search for exact words or general meaning?"
        },
        {
          "time": "0:42",
          "text": "Well, use a keyword search to find an exact error code, but use a dense, meaning-based search to find broad ideas that use different wording. Honestly, combining both is usually best. Now, how do we stop the AI from answering when the facts just aren't there? Finally, adding an agent makes the system smarter. **Agentic RAG** means the AI gets to make its own decisions."
        },
        {
          "time": "1:02",
          "text": "It decides when to search, what to ask, and crucially, when to stop. If the facts are missing, the agent stops and admits it doesn't know, rather than making up a fake answer. By cutting text carefully, choosing the right search method, and letting an agent control the flow, you build an AI that relies on real evidence instead of blind guesses."
        }
      ],
      "notes": [
        "Whisper 把 Agentic RAG 寫成「A gentic rag」，已改正（粗體）；音檔結尾的靜音被 Whisper 誤聽成幾行網址，已刪除。",
        "跟來源對照：①「500 萬美元」是 AI 自己加的數字，課堂的 ACME 例子只說片段裡有「成長了多少」卻沒有公司與季度；② 照片切掉臉的比喻是 AI 自己的；③「查不到就停下來交代」是導讀建議的自測方式；④ 課堂還講了 RAPTOR／GraphRAG、HNSW 近似搜尋、reranker 與 ColBERT、評估指標，這段 AI 摘要都沒講。"
      ],
      "qs": [
        {
          "q": "Why is a number like \"$5 million growth\" useless after a bad cut?",
          "a": "Because it was separated from the company name (Acme), so the AI can't tell whose number it is."
        },
        {
          "q": "Which search method should you use to find an exact error code?",
          "a": "Keyword search. Dense, meaning-based search is for ideas written in different words."
        },
        {
          "q": "In agentic RAG, what should the agent do when the facts are missing?",
          "a": "Stop and admit it doesn't know, instead of making up an answer."
        }
      ],
      "say": "講出：chunk 為什麼要切對，以及 keyword 和 dense 搜尋各適合找什麼。",
      "model": "A RAG system lets the AI read real facts before it answers. First, chunking matters. If you cut a document in the wrong place, a number can lose its company name and become useless. Second, keyword search is good for exact words, like an error code, and dense search is good for the same idea in different words. Using both is usually best. Finally, in agentic RAG, the agent decides when to search and when to stop, and it should admit when it can't find the answer."
    },
    {
      "id": "lecture-04",
      "lecture": "第 4 堂",
      "title": "工具、MCP 與用錯工具",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-04-tool-use",
      "audio": "/audio/listening/stanford-cs329z/lecture-04.mp3",
      "duration": "1:30",
      "points": [
        "**工具（tool）** 是模型外面的一段程式，模型自己做不好的事交給它。例子：模型心算乘法可能算錯，就給它一個計算機工具拿精確答案。",
        "**MCP（Model Context Protocol）** 是把 AI 接上工具的一套共通規則，像萬用插頭，開發者不用每接一個工具就重寫一次連線。但安全和權限還是由 **host**（裝著 AI 的那個應用程式）管。",
        "有工具不代表會用對，所以要測。例子：手上只有加法工具時，遇到乘法題不該硬拿加法工具來湊答案。"
      ],
      "words": [
        {
          "en": "real-world task",
          "zh": "真實世界的任務",
          "sound": "REEL-world TASK"
        },
        {
          "en": "live data",
          "zh": "即時資料",
          "sound": "LIVE DAY-tuh"
        },
        {
          "en": "calculator",
          "zh": "計算機",
          "sound": "KAL-kyuh-lay-ter"
        },
        {
          "en": "multiplication",
          "zh": "乘法",
          "sound": "mul-tih-plih-KAY-shun"
        },
        {
          "en": "addition",
          "zh": "加法",
          "sound": "uh-DIH-shun"
        },
        {
          "en": "protocol",
          "zh": "協定、共通規則",
          "sound": "PRO-tuh-kol"
        },
        {
          "en": "universal plug",
          "zh": "萬用插頭",
          "sound": "yoo-nih-VER-sul PLUG"
        },
        {
          "en": "host",
          "zh": "主程式（裝著 AI 的應用）",
          "sound": "HOST"
        },
        {
          "en": "permission",
          "zh": "權限",
          "sound": "per-MIH-shun"
        },
        {
          "en": "rigorously",
          "zh": "嚴格地",
          "sound": "RIG-er-us-lee"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on how AI agents use tools. AI models are super smart, but they absolutely need outside apps to do real-world tasks, and this Stanford lecture explains exactly how we connect them. First, AI models kind of can't do everything on their own, especially math or checking live data. You know, you can think of a tool as just a simple outside program the AI can use."
        },
        {
          "time": "0:24",
          "text": "For example, an AI might guess wrong on a math problem, so we give it a calculator tool specifically for multiplication to get the exact answer. So how does the AI actually plug into these tools? Second, hooking up every new tool used to be really difficult, but now we have a standard way to do it called **MCP**. MCP, or Model Context Protocol, is basically just a standard set of rules for connecting AI to tools."
        },
        {
          "time": "0:49",
          "text": "It's literally like a universal plug, so developers don't have to rewrite the connection every single time. And remember, the host app is still the boss that controls safety and permissions. Finally, just because an AI has a tool, well, that doesn't mean it'll use it correctly. We have to test them to make sure they can actually finish the job."
        },
        {
          "time": "1:10",
          "text": "Like, if an AI only has an addition tool, it definitely shouldn't force that tool to answer a multiplication question just because it's the only one available. Giving AI the right tools and a universal plug like MCP is awesome, but we still have to rigorously test them to make absolutely sure they don't use the wrong tool for the job."
        }
      ],
      "notes": [
        "這段 Whisper 轉得很乾淨，沒有要修的字。",
        "跟來源對照：① 乘法計算機、只有加法工具不能硬用，都是課堂例子；②「萬用插頭」是 AI 自己的比喻，導讀用的類比是 LSP（每個編輯器配每種語言不用再重寫）；③「host 管安全與權限」出自導讀裡的 MCP 規範讀物；④ 課堂還講了 Toolformer、Gorilla／ToolLLM 找 API、inbound／outbound 兩段認證、pass^k 與 τ-bench，這段 AI 摘要都沒講。"
      ],
      "qs": [
        {
          "q": "Why does the AI get a calculator tool in the example?",
          "a": "Because it might guess wrong on a math problem, and the calculator gives the exact answer for multiplication."
        },
        {
          "q": "What does the audio compare MCP to?",
          "a": "A universal plug: a standard set of rules, so developers don't rewrite the connection every time."
        },
        {
          "q": "If an AI only has an addition tool, what should it not do?",
          "a": "It shouldn't force the addition tool to answer a multiplication question."
        }
      ],
      "say": "講出：工具是什麼、MCP 解決什麼問題，以及為什麼有工具還要測。",
      "model": "A tool is an outside program that an AI can use when it can't do something well on its own, like exact multiplication. MCP is a standard set of rules for connecting AI to tools, like a universal plug, so developers don't rebuild the connection every time. The host app still controls safety and permissions. But having a tool doesn't mean the AI uses it correctly. For example, if it only has an addition tool, it shouldn't use it for a multiplication question. So we need to test it."
    }
  ],
};

/** 依導讀文章的 post id 查聽力練習；文章頁用這個決定要不要顯示。 */
export const listeningByPost: ReadonlyMap<string, ListeningItem> = new Map(
  Object.values(listeningBySeries).flat().map((item) => [item.post, item]),
);
