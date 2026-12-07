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
    },
    {
      "id": "lecture-05",
      "lecture": "第 5 堂",
      "title": "DSPy 和 LangGraph 各管什麼",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-05-frameworks",
      "audio": "/audio/listening/stanford-cs329z/lecture-05.mp3",
      "duration": "1:22",
      "points": [
        "**DSPy**：不用自己一直試 prompt 怎麼寫，改成給它資料和評分目標，讓它自動調出更好的指令。論文裡 GPT-3.5 在數學題 GSM8K 因此衝到 82%。",
        "**LangGraph**：把 agent 的每一步放進程式定義好的流程圖，所有步驟共用一塊工作區，叫 **state**。",
        "例子：寄信前先查 state，信件沒有被標成「已確認」就不准寄出。"
      ],
      "words": [
        {
          "en": "framework",
          "zh": "框架",
          "sound": "FRAME-work"
        },
        {
          "en": "reliable",
          "zh": "可靠的",
          "sound": "rih-LIE-uh-bul"
        },
        {
          "en": "prompt",
          "zh": "給模型的指令文字",
          "sound": "PROMPT"
        },
        {
          "en": "optimize",
          "zh": "最佳化、調到更好",
          "sound": "OP-tih-mize"
        },
        {
          "en": "analyze",
          "zh": "分析",
          "sound": "AN-uh-lize"
        },
        {
          "en": "strategy",
          "zh": "策略",
          "sound": "STRAT-uh-jee"
        },
        {
          "en": "multi-step",
          "zh": "多步驟的",
          "sound": "MUL-tee STEP"
        },
        {
          "en": "state",
          "zh": "狀態，這裡指共用工作區",
          "sound": "STATE"
        },
        {
          "en": "enforce",
          "zh": "強制執行",
          "sound": "en-FORCE"
        },
        {
          "en": "boundary",
          "zh": "界線",
          "sound": "BOUN-dree"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on AI agent frameworks. You see, building AI tools has totally moved past just guessing text instructions. And the Stanford lecture reveals exactly how modern frameworks make these systems reliable and easy to measure. First, we have **DSPy**, a tool that completely changes how we talk to AI. Instead of manually guessing the best text instructions, you know, what we call a prompt, it uses data and clear goals to automatically optimize them for us. Think of DSPy kind of like a smart sports coach."
        },
        {
          "time": "0:28",
          "text": "Instead of just yelling the same basic plays at the team over and over, it analyzes actual game data to improve the strategy. By doing this, it actually boosted one AI model's math test score to 82%. Now that we have a smart AI that can follow optimized instructions, how do we safely control its multi-step actions so it doesn't make mistakes?"
        },
        {
          "time": "0:48",
          "text": "Second, to solve that, we use LangGraph. This is a framework that controls the AI's step-by-step actions using strict rules in a shared workspace, which we call the AI's state. Because think about it. What happens if an AI tries to send an email for you before you even approve it? LangGraph fixes this by using that state to enforce really clear boundaries."
        },
        {
          "time": "1:08",
          "text": "For example, it checks the shared memory to ensure an email is clearly marked as confirmed before the AI is ever allowed to send it. Ultimately, these frameworks transform AI from a random guessing game into structured, reliable software engineering."
        }
      ],
      "notes": [
        "Whisper 把 DSPy 寫成 DSPY，已改正（粗體）；音檔結尾的靜音被 Whisper 誤聽成幾行亂碼，已刪除。",
        "跟來源對照：①「82%」出自導讀裡的 DSPy 論文（GPT-3.5、GSM8K 數學題），是特定設定下的結果；② 運動教練的比喻是 AI 自己的；③「未確認不得寄信」是導讀自擬的 LangGraph 練習，不是課堂例子；④ 課堂還講了 harness 比較（同一模型換 harness 成功率差很多）、Temporal 失敗重試與 telemetry，這段 AI 摘要都沒講。"
      ],
      "qs": [
        {
          "q": "What does DSPy use instead of manually guessing prompts?",
          "a": "Data and clear goals, to optimize the instructions automatically."
        },
        {
          "q": "In LangGraph, what is the \"state\"?",
          "a": "A shared workspace that every step reads and writes."
        },
        {
          "q": "In the email example, what must be true before the AI can send the email?",
          "a": "The email must be marked as confirmed in the state."
        }
      ],
      "say": "講出：DSPy 和 LangGraph 各解決什麼問題，各舉一個例子。",
      "model": "DSPy and LangGraph solve different problems. DSPy improves the instructions. Instead of guessing a prompt by hand, you give it data and a goal, and it optimizes the prompt for you. In the paper, this raised a math score to 82%. LangGraph controls the steps. Every step shares a workspace called the state, and the rules check it. For example, the AI can't send an email unless the state says the email is confirmed."
    },
    {
      "id": "lecture-06",
      "lecture": "第 6 堂",
      "title": "workflow、ReAct 與整理 context",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-06-design-patterns",
      "audio": "/audio/listening/stanford-cs329z/lecture-06.mp3",
      "duration": "1:37",
      "points": [
        "**workflow vs agent**：workflow 是工程師事先寫好的固定步驟，agent 是 AI 自己決定下一步。做固定報表用 workflow，處理沒料到的錯誤才需要 agent。比喻：workflow 是軌道上的火車，agent 是在城市裡找路的汽車。",
        "**ReAct（Reasoning and Acting）**：想一下、做一個動作、看結果，再決定下一步。例子是做菜：切菜是動作，想到該燒水是推理，發現沒鹽就改用醬油。",
        "**context 管理**：只留下當下需要的資訊，把舊資料收起來，但不能弄丟重要限制，例如「這封信先別寄」。比喻是整理桌面，只擺現在要用的工具。"
      ],
      "words": [
        {
          "en": "workflow",
          "zh": "固定流程",
          "sound": "WERK-flow"
        },
        {
          "en": "fixed",
          "zh": "固定的",
          "sound": "FIXT"
        },
        {
          "en": "unexpected",
          "zh": "沒料到的",
          "sound": "un-ex-PEK-tid"
        },
        {
          "en": "reasoning",
          "zh": "推理",
          "sound": "REE-zuh-ning"
        },
        {
          "en": "observe",
          "zh": "觀察",
          "sound": "ub-ZERV"
        },
        {
          "en": "chop",
          "zh": "切（菜）",
          "sound": "CHOP"
        },
        {
          "en": "soy sauce",
          "zh": "醬油",
          "sound": "SOY SAWS"
        },
        {
          "en": "overwhelmed",
          "zh": "負荷不了",
          "sound": "oh-ver-WELMD"
        },
        {
          "en": "crucial",
          "zh": "關鍵的",
          "sound": "KROO-shul"
        },
        {
          "en": "workspace",
          "zh": "工作區",
          "sound": "WERK-space"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is The Brief, on Stanford's lecture about designing AI agents. Today, we're looking at how to build helpful AI assistants by figuring out when they should follow strict rules and when they should just think for themselves. First, how does AI make choices? What exactly is a workflow? Well, it's a fixed step-by-step path written by a programmer. But an agent, that's an AI that decides its own next steps. So, making a standard report uses a workflow. But fixing an unexpected error? That needs an agent."
        },
        {
          "time": "0:30",
          "text": "Now, you might wonder, why give an AI freedom if a fixed path is safer? Think of it like this. A workflow is a train on a track, but an agent is a car exploring a city. Second, how does that agent drive without getting lost? This brings us to **ReAct**, which stands for Reasoning and Acting. The AI thinks, takes an action, and observes the result before its next step."
        },
        {
          "time": "0:52",
          "text": "It's kind of like cooking. You chop vegetables, that's an action. You think about boiling water, that's reasoning. You check for salt, and if it's missing, you grab soy sauce. Does this extra thinking slow the AI down? Yeah, but it totally stops wild guesses. Finally, an active AI can get overwhelmed. So, how do we keep it focused? We use context management."
        },
        {
          "time": "1:14",
          "text": "This just means keeping only important information active. We hide old data, so it doesn't forget a crucial rule like, do not send this email yet. How much should it remember? It's like cleaning your desk, so you only see the tools you need right now. So, by choosing the right path, thinking step by step, and keeping a clean workspace, we can build AI that truly works for us."
        }
      ],
      "notes": [
        "Whisper 把 ReAct 寫成 REACT，已改正（粗體）。",
        "跟來源對照：①「報表用 workflow、查錯才用 agent」與做菜的例子都出自導讀（做菜是 ReAct 論文自己的比喻）；② 火車與汽車、整理桌面是 AI 自己的比喻；③「We hide old data, so it doesn't forget…」這句因果講得有點怪，導讀的意思是收起舊資料時，要小心別把「先別寄」這類限制一起丟掉；④ 課堂還講了五種 workflow 組合、Reflexion／CRITIC、CodeAct、ReWOO、Pi 案例，這段 AI 摘要都沒講。"
      ],
      "qs": [
        {
          "q": "Which one should make a standard report, a workflow or an agent?",
          "a": "A workflow. An agent is for things like fixing an unexpected error."
        },
        {
          "q": "What does ReAct stand for, and what does the AI do in each step?",
          "a": "Reasoning and Acting. It thinks, takes an action, and observes the result before the next step."
        },
        {
          "q": "In the cooking example, what do you do when there is no salt?",
          "a": "You grab soy sauce instead."
        }
      ],
      "say": "講出：workflow 和 agent 的差別，以及 ReAct 每一步在做什麼。",
      "model": "A workflow is a fixed path that a programmer writes, like a train on a track. An agent decides its own next step, like a car in a city. Use a workflow for a standard report, and an agent for an unexpected error. ReAct means reasoning and acting. The AI thinks, acts, and looks at the result before the next step, like cooking: if there's no salt, you use soy sauce. Finally, keep the context clean, but don't lose important rules."
    },
    {
      "id": "lecture-07",
      "lecture": "第 7 堂",
      "title": "agent 的記憶：分類、分層、更新",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-07-memory",
      "audio": "/audio/listening/stanford-cs329z/lecture-07.mp3",
      "duration": "1:35",
      "points": [
        "**事實和規則分開記**：事實像「預算是八萬」，規則像「只寫草稿，不要寄出」。",
        "**分層記憶**：context window 一次能讀的量有限，**MemGPT** 把重要的留在眼前，舊的推到外部資料庫。比喻：context window 是快的 RAM，資料庫是慢的硬碟。",
        "**記憶要更新**：開會時間從早上改成下午，要更新那一條，不能新舊兩條都貼著，否則 AI 不知道該信哪個。"
      ],
      "words": [
        {
          "en": "goldfish",
          "zh": "金魚",
          "sound": "GOLD-fish"
        },
        {
          "en": "amnesia",
          "zh": "失憶",
          "sound": "am-NEE-zhuh"
        },
        {
          "en": "budget",
          "zh": "預算",
          "sound": "BUD-jit"
        },
        {
          "en": "draft",
          "zh": "草稿；打草稿",
          "sound": "DRAFT"
        },
        {
          "en": "overflow",
          "zh": "滿出來",
          "sound": "OH-ver-flow"
        },
        {
          "en": "context window",
          "zh": "一次能讀的內容範圍",
          "sound": "CON-text WIN-doh"
        },
        {
          "en": "layered",
          "zh": "分層的",
          "sound": "LAY-erd"
        },
        {
          "en": "database",
          "zh": "資料庫",
          "sound": "DAY-tuh-base"
        },
        {
          "en": "hard drive",
          "zh": "硬碟",
          "sound": "HARD drive"
        },
        {
          "en": "schedule",
          "zh": "行程",
          "sound": "SKED-jool"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on AI agent memory. Today, we're looking at a Stanford class on how AI programs, called agents, can actually remember what you tell them, instead of just forgetting everything like a goldfish. Imagine a human assistant waking up with amnesia every single day. Why does a smart AI forget yesterday's rules? Well, to stop this, we have to divide memory into types."
        },
        {
          "time": "0:21",
          "text": "First, we separate facts from rules. You see, an agent is simply an AI assistant doing tasks for you. It needs facts, like remembering your budget is $80,000. It also needs rules, like knowing to only draft an email, not send it. But wait, if we give the AI a giant list of everything, won't its brain completely overflow?"
        },
        {
          "time": "0:43",
          "text": "Second, because that active brain does get full, it needs clever outside storage. We call this active space the context window. That's the limited text the AI can read at once. A system called **MemGPT** solves this overflow using layered memory. It keeps critical things active and pushes older items into a database. Think of the context window as fast computer RAM and the database as a slow hard drive."
        },
        {
          "time": "1:07",
          "text": "Finally, memories must be actively updated. If your schedule changes from morning to afternoon meetings, the AI has to update that specific rule. If it just pastes the old and new rules together, how will it ever know which one to trust? Ultimately, giving an AI true memory means teaching it to sort facts from rules, manage its brain space, and carefully update changes. A smart AI isn't just about how much data it holds, but knowing exactly when to use it and when to let it go."
        }
      ],
      "notes": [
        "這次用 notebooklm-py 產生，Whisper 轉得乾淨；結尾靜音被誤聽成「So... Thank you.」，已刪除。",
        "跟來源對照：①「預算八萬、只寫草稿」出自導讀自擬的報價例子，導讀沒寫幣別，AI 說成 80,000 美元；② RAM 和硬碟的比喻出自導讀裡的 MemGPT 論文；③「早上改下午」是導讀自擬的記憶維護例子；④ 金魚、失憶的比喻是 AI 自己的；⑤ 課堂還講了四種記憶類型、Voyager 技能庫、記憶評測與過度個人化，這段 AI 摘要都沒講。"
      ],
      "qs": [
        {
          "q": "Give one fact and one rule from the audio.",
          "a": "Fact: the budget is $80,000. Rule: only draft the email, don't send it."
        },
        {
          "q": "In the MemGPT comparison, what is like RAM and what is like a hard drive?",
          "a": "The context window is like fast RAM; the database is like a slow hard drive."
        },
        {
          "q": "What goes wrong if the AI pastes the old and new meeting rules together?",
          "a": "It won't know which one to trust."
        }
      ],
      "say": "講出：為什麼要分開記事實和規則，以及 MemGPT 怎麼處理記憶滿了的問題。",
      "model": "An agent needs to remember two kinds of things: facts, like the budget, and rules, like only drafting an email and not sending it. The context window is small, so it can't hold everything. MemGPT keeps the important things in the context window and moves older things to a database, like RAM and a hard drive. Memory also has to be updated. If a meeting moves from morning to afternoon, the AI should replace the old rule, not keep both."
    },
    {
      "id": "lecture-08",
      "lecture": "第 8 堂",
      "title": "多 agent：錯誤傳遞、協調、先用一個",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-08-multi-agent",
      "audio": "/audio/listening/stanford-cs329z/lecture-08.mp3",
      "duration": "1:41",
      "points": [
        "**錯誤會在 agent 之間放大**：第一個 agent 讀信時漏掉「maybe」，第二個 agent 就很有把握地寫成「確定延期」，而且它不會知道前面錯了。",
        "**要有協調機制**：只靠聊天不夠，要有 **task ledger**（記錄誰在做什麼的共用清單），不然兩個 agent 可能同時改同一個檔案。比喻：兩個廚師都往同一鍋湯加鹽。",
        "**先用一個 agent**：一個能做完就不要拆成多個。只看一封信回答問題，單一 agent 比較好，因為交接時不會掉資訊。"
      ],
      "words": [
        {
          "en": "multi-agent",
          "zh": "多個 agent 的",
          "sound": "MUL-tee AY-jent"
        },
        {
          "en": "permanent",
          "zh": "永久的、定了的",
          "sound": "PER-muh-nent"
        },
        {
          "en": "hallucination",
          "zh": "幻覺（AI 編造內容）",
          "sound": "huh-loo-sih-NAY-shun"
        },
        {
          "en": "confidently",
          "zh": "很有把握地",
          "sound": "CON-fih-dent-lee"
        },
        {
          "en": "coordination",
          "zh": "協調",
          "sound": "co-or-dih-NAY-shun"
        },
        {
          "en": "conflict",
          "zh": "衝突",
          "sound": "CON-flict"
        },
        {
          "en": "ledger",
          "zh": "帳本、紀錄表",
          "sound": "LEJ-er"
        },
        {
          "en": "handoff",
          "zh": "交接",
          "sound": "HAND-off"
        },
        {
          "en": "surprising",
          "zh": "出乎意料的",
          "sound": "ser-PRY-zing"
        },
        {
          "en": "tracking",
          "zh": "追蹤",
          "sound": "TRAK-ing"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on Stanford's **CS329Z** lecture about multi-agent AI systems. So today we're looking at how multiple AI programs work together to solve problems, how they communicate, and honestly, why they often fail. Before we figure out how to organize these systems, we really have to understand their biggest danger. First, errors grow between agents."
        },
        {
          "time": "0:20",
          "text": "When agents pass information, a small mistake by the first agent becomes a permanent fact for the second agent. Now, an agent is just an AI program that does a specific task, and a hallucination is when that AI makes up false information. Think about sorting emails. If the first agent reads an email and misses the word maybe, the second agent will confidently write a summary that says a delay is definitely happening. If the first agent makes a mistake, how does the second agent know? Well, it doesn't."
        },
        {
          "time": "0:45",
          "text": "Because these communication errors happen so easily, we need strict rules to manage their teamwork. Second, agents need strict coordination. They cannot just chat with each other. They need a shared system to track work and avoid conflicts. This requires a task ledger, which is basically a shared list that records who is doing what. Without it, two agents might try to edit the exact same computer file at the exact same time. It's like two cooks adding salt to the same soup because they didn't write down who was doing it."
        },
        {
          "time": "1:11",
          "text": "Seeing how hard it is to coordinate multiple agents leads us to a surprising final rule. Finally, start with just one agent. Don't use multiple agents if a single agent can do the job. For a simple task like answering a question from one email, a single agent is better because there is no risk of **losing** information during a handoff. But isn't a team of AI always better and faster? No. Because managing the team costs time and causes errors. When building AI tools, you should focus on clear communication and careful tracking, not just adding more agents."
        }
      ],
      "notes": [
        "Whisper 把 losing 聽成 leasing，已改正（粗體）；結尾靜音被誤聽成幾行亂句，已刪除。",
        "跟來源對照：①「漏掉 maybe 變成確定延期」和「一封信先用單 agent」都出自導讀自擬的 email 例子；② task ledger、兩個 agent 改同一個檔案是課堂內容；③ 兩個廚師加鹽是 AI 自己的比喻；④ 課堂還講了四種編排方式、handoff 和 agent-as-tool 的差別、A2A，這段 AI 摘要都沒講。"
      ],
      "qs": [
        {
          "q": "What word does the first agent miss in the email example, and what happens next?",
          "a": "\"Maybe.\" The second agent then writes that a delay is definitely happening."
        },
        {
          "q": "What is a task ledger?",
          "a": "A shared list that records who is doing what."
        },
        {
          "q": "Why is one agent better for answering a question from one email?",
          "a": "There's no risk of losing information during a handoff."
        }
      ],
      "say": "講出：多 agent 為什麼容易出錯，以及什麼時候應該只用一個 agent。",
      "model": "Multi-agent systems can fail because errors grow. If the first agent misses the word \"maybe,\" the second agent may say a delay is definite, and it can't tell the first one was wrong. Agents also need coordination, like a task ledger that records who is doing what, so two agents don't edit the same file. And for a simple task, like answering a question from one email, one agent is better, because nothing gets lost in a handoff."
    },
    {
      "id": "lecture-09",
      "lecture": "第 9 堂",
      "title": "改 prompt、改權重、多想一點",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-09-optimization",
      "audio": "/audio/listening/stanford-cs329z/lecture-09.mp3",
      "duration": "1:21",
      "points": [
        "AI 出錯時有三個地方可以改，先看失敗紀錄再決定改哪個。",
        "**改 prompt**：不要用猜的。例子是 **GEPA**，它讀 AI 失敗的過程、反思，再修掉造成錯誤的那句指令。",
        "**改權重（weights）**：權重是模型內部學到的東西。**SFT** 是拿聰明「老師模型」的成功紀錄，去訓練一個比較便宜的「學生模型」。",
        "**多給運算（compute）**：讓 AI 多想一下、修改答案，難題常會變好，但一定要有 **verifier**（檢查答案對不對的工具）。"
      ],
      "words": [
        {
          "en": "optimize",
          "zh": "最佳化",
          "sound": "OP-tih-mize"
        },
        {
          "en": "upgrade",
          "zh": "升級",
          "sound": "up-GRADE"
        },
        {
          "en": "reflect",
          "zh": "反思",
          "sound": "rih-FLECT"
        },
        {
          "en": "weights",
          "zh": "權重（模型參數）",
          "sound": "WAITS"
        },
        {
          "en": "fine-tuning",
          "zh": "微調",
          "sound": "FINE TOO-ning"
        },
        {
          "en": "supervised",
          "zh": "有監督的",
          "sound": "SOO-per-vized"
        },
        {
          "en": "compute",
          "zh": "運算資源",
          "sound": "com-PYOOT"
        },
        {
          "en": "revise",
          "zh": "修改",
          "sound": "rih-VIZE"
        },
        {
          "en": "verifier",
          "zh": "驗證器",
          "sound": "VAIR-ih-fy-er"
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
          "text": "This is the brief on optimizing AI agents. So when your AI makes a mistake, do you just throw it away? Well, no, you definitely don't. Instead, Stanford's **CS329Z** course teaches us we can fix it by upgrading three specific areas. But we've got to look at the failure data first to know exactly which one. First, you might change the prompt, which is simply the written instructions we give the AI. Don't just guess what to fix, you know, read the actual history of its mistakes."
        },
        {
          "time": "0:25",
          "text": "For instance, a tool called GEPA reads the AI's exact failure track to reflect on the mistake, and then it fixes the specific instruction causing the error. Second, we can change the weights. You can think of weights as the AI's internal brain or memory. If the instructions are fine, you might need to train that brain. We do this with supervised fine-tuning, or SFT. This is where we take successful records from a really smart teacher AI and use them to train a new, cheaper student AI."
        },
        {
          "time": "0:52",
          "text": "Finally, you can increase the compute. Compute just means the processing time and power the AI's allowed to use. Sometimes it literally just needs more time to think and revise its answer. **Snell's** research on test-time compute shows that giving the AI extra time works great for hard problems. But you absolutely must have a verifier tool to check if that final answer is actually correct."
        },
        {
          "time": "1:12",
          "text": "Remember, to improve your AI, look at the evidence of its failure to decide if you need to rewrite its rules, train its brain, or just give it more time to think."
        }
      ],
      "notes": [
        "Whisper 把人名 Snell 聽成 Cell，已改正（粗體）。「failure track」照轉錄保留，意思是失敗的過程紀錄。",
        "跟來源對照：① 三條路（prompt、權重、運算）和「先看失敗再決定」是課堂主軸；② GEPA 與 Snell 等人的 test-time compute 是導讀深讀的讀物；③「權重像大腦」是 AI 自己的比喻；④「難題多想有用」在論文裡有條件，導讀的寫法是某些題目重試會改善、且要有可靠 verifier；⑤ 課堂還講了 few-shot 順序、MIPROv2、RL／PPO／GRPO、讓 agent 改 harness，這段 AI 摘要都沒講。"
      ],
      "qs": [
        {
          "q": "What should you look at before deciding what to fix?",
          "a": "The failure data, the history of the AI's mistakes."
        },
        {
          "q": "In SFT, whose records are used, and to train what?",
          "a": "Successful records from a smart teacher AI, to train a cheaper student AI."
        },
        {
          "q": "What must you have when you give the AI more compute?",
          "a": "A verifier, to check if the final answer is actually correct."
        }
      ],
      "say": "講出：AI 出錯時可以改的三個地方，各舉一個例子。",
      "model": "When an AI agent fails, first look at the failure data. Then you can change one of three things. You can change the prompt, like GEPA, which reads the failure and fixes the instruction. You can change the weights, for example with SFT, using a teacher model's good records to train a cheaper student. Or you can give it more compute, so it can think longer. But then you need a verifier to check the answer."
    },
    {
      "id": "lecture-10",
      "lecture": "第 10 堂",
      "title": "看最後結果：Terminal-Bench 與驗證器",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-10-terminal-bench",
      "audio": "/audio/listening/stanford-cs329z/lecture-10.mp3",
      "duration": "1:24",
      "points": [
        "agent 的行為是學出來的，沒有可以逐行讀的規則，所以評估要看**最後結果（final state）**，不看中間打了哪些指令。",
        "例子：把 2D 圖轉成 3D 檔，測試檢查做出來的物體體積、表面積，不管 agent 下了哪些終端機指令。",
        "**verifier（驗證器）**要和指令一一對應，也要檢查不准做的事。例子：只算「confirmed」的報名，結果應是台北 2、台中 1，同時檢查 agent 沒有偷改原始輸入檔。"
      ],
      "words": [
        {
          "en": "evaluate",
          "zh": "評估",
          "sound": "ih-VAL-yoo-ate"
        },
        {
          "en": "final state",
          "zh": "最後的狀態",
          "sound": "FY-nul STATE"
        },
        {
          "en": "terminal",
          "zh": "終端機",
          "sound": "TER-mih-nul"
        },
        {
          "en": "regardless of",
          "zh": "不管",
          "sound": "rih-GARD-less uv"
        },
        {
          "en": "volume",
          "zh": "體積",
          "sound": "VOL-yoom"
        },
        {
          "en": "surface area",
          "zh": "表面積",
          "sound": "SER-fis AIR-ee-uh"
        },
        {
          "en": "verifier",
          "zh": "驗證器",
          "sound": "VAIR-ih-fy-er"
        },
        {
          "en": "cheating",
          "zh": "作弊",
          "sound": "CHEE-ting"
        },
        {
          "en": "filter",
          "zh": "篩選",
          "sound": "FIL-ter"
        },
        {
          "en": "input file",
          "zh": "輸入檔",
          "sound": "IN-put FILE"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on evaluating AI agents. Based on a Stanford computer science lecture about a tool called **Terminal-Bench**, we're going to learn why we must judge AI agents by their final results instead of their code, since they learn on their own rather than following strict human rules. First, we have to focus on the final state, not the steps. So what is an agent? Well, it's just a smart computer program that does tasks for you. Because it chooses its own actions in a computer terminal, we can't read its rules. We can only evaluate its final output."
        },
        {
          "time": "0:28",
          "text": "But it's kind of like grading a math test where you only check if the final answer is correct, regardless of the method the student used. For example, if an agent turns a 2D picture into a 3D file, the test checks the final object's volume and surface area. It doesn't check which specific terminal commands the agent typed."
        },
        {
          "time": "0:46",
          "text": "Second, tests must perfectly match the instructions. We use a verifier, which is the program checking if the agent's work is correct. A verifier must check every rule, including things the agent is not supposed to do to prevent cheating. But what if the agent gets the right answer by breaking the rules?"
        },
        {
          "time": "1:02",
          "text": "Imagine telling an agent to filter a CSV file of cities to only show confirmed guests. The verifier checks that the final numbers are correct, like two for Taipei and one for Taichung. But it also checks that the agent didn't cheat by secretly deleting the original input file. Ultimately, testing modern AI simply means proving the final environment state perfectly matches our instructions."
        }
      ],
      "notes": [
        "Whisper 把 lecture 聽成 lecturer，已改正；結尾靜音被誤聽成幾個亂字，已刪除。",
        "跟來源對照：① 2D 圖轉 3D（STEP 檔）、檢查體積與表面積是課堂第 38 頁的範例；②「台北 2、台中 1」的報名 CSV 是導讀自擬的例子，導讀寫的是「不能改動輸入檔」，AI 說成「偷刪輸入檔」；③ 數學考試只看答案的比喻是 AI 自己的；④ 課堂還講了演繹與歸納式開發、Harbor 任務目錄、false positive／negative、任務版本號，這段 AI 摘要都沒講。"
      ],
      "qs": [
        {
          "q": "Why do we evaluate an agent by its final state?",
          "a": "Because it chooses its own actions and we can't read its rules, so we can only check the final output."
        },
        {
          "q": "In the 3D file example, what does the test check?",
          "a": "The final object's volume and surface area, not the commands the agent typed."
        },
        {
          "q": "Besides the numbers, what else does the verifier check in the CSV example?",
          "a": "That the agent didn't change or delete the original input file."
        }
      ],
      "say": "講出：為什麼評估 agent 要看最後結果，以及好的驗證器要檢查什麼。",
      "model": "We evaluate agents by the final result, because they choose their own actions and we can't read their rules. For example, when an agent turns a 2D picture into a 3D file, the test checks the object's volume and surface area, not the commands. A good verifier matches the instructions exactly, and it also checks what the agent must not do. In the CSV example, it checks the counts, two for Taipei and one for Taichung, and also that the input file wasn't changed."
    },
    {
      "id": "lecture-11",
      "lecture": "第 11 堂",
      "title": "agent 的訓練資料與資料飛輪",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-11-data-for-agents",
      "audio": "/audio/listening/stanford-cs329z/lecture-11.mp3",
      "duration": "1:37",
      "points": [
        "agent 要學，需要 **trajectory（軌跡）**，也就是一步一步做了什麼的紀錄，還要一個可以練習的環境。例子：有人錄下螢幕、滑鼠和打字，示範怎麼用一個網站。",
        "**資料飛輪（data flywheel）**：不要只給失敗一個分數，要找出錯在哪一步、修正後再放回去。例子：彙整已付款訂單時忘了排除取消的訂單，就把這條規則修好、補成正確示範。",
        "**要能類推（generalize）**：訓練資料和測試資料分開。用台北的資料修好錯誤，就要拿另一個城市來測。"
      ],
      "words": [
        {
          "en": "trajectory",
          "zh": "軌跡、步驟紀錄",
          "sound": "truh-JEK-tuh-ree"
        },
        {
          "en": "environment",
          "zh": "環境",
          "sound": "en-VY-run-ment"
        },
        {
          "en": "record",
          "zh": "錄下來",
          "sound": "rih-CORD"
        },
        {
          "en": "blindly",
          "zh": "盲目地",
          "sound": "BLIND-lee"
        },
        {
          "en": "flywheel",
          "zh": "飛輪",
          "sound": "FLY-wheel"
        },
        {
          "en": "spreadsheet",
          "zh": "試算表",
          "sound": "SPRED-sheet"
        },
        {
          "en": "canceled",
          "zh": "取消的",
          "sound": "KAN-suld"
        },
        {
          "en": "generalize",
          "zh": "類推",
          "sound": "JEN-er-uh-lize"
        },
        {
          "en": "memorize",
          "zh": "背起來",
          "sound": "MEM-uh-rize"
        },
        {
          "en": "separate",
          "zh": "分開的",
          "sound": "SEP-ruht"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on training data for AI agents. So we're looking at a Stanford lecture guide today, and the big takeaway is that choosing the right data is the absolute secret to making AI actually useful in the real world. First, let's look at how these agents learn. An AI agent is basically a smart computer helper. To learn, it needs a trajectory, which is a step-by-step record of actions and a safe digital environment to practice in."
        },
        {
          "time": "0:24",
          "text": "For example, someone might record their screen, mouse clicks, and typing to show the AI exactly how to use a website. Think of a trajectory like a recipe for baking a cake. But does the AI actually understand the recipe, or is it just blindly copying? Second, to make sure it's really learning, we use a data flywheel. That's a repeating cycle where fixing an AI's mistakes makes it smarter for next time."
        },
        {
          "time": "0:48",
          "text": "When an AI fails, don't just give it a bad score. Say it makes a spreadsheet of paid orders, but forgets to remove the canceled ones. You fix that exact rule and feed the correct example back to it. If you just tell a student they failed a math test, they won't improve. You have to show them the exact wrong step, right? Finally, the AI absolutely must generalize. This means learning the actual rule instead of just memorizing the answer."
        },
        {
          "time": "1:11",
          "text": "You do this by keeping your training and testing data completely separate. If you fixed a spreadsheet mistake using data for **Taipei**, you must test the AI later using a totally different city. It's like giving a student the exact same exam twice. How do you know they got smarter, or if they just memorized the answers? Ultimately, to build a great AI agent, you must show it clear step-by-step examples, learn from its daily mistakes, and always test it with brand new challenges."
        }
      ],
      "notes": [
        "Whisper 把 Taipei 聽成「type A」，已改正（粗體）；結尾多出一句「Let's get started.」是靜音誤聽，已刪除。",
        "跟來源對照：① 錄螢幕、滑鼠、鍵盤的示範是課堂講的 OpenCUA；②「已付款訂單漏排除取消」與資料飛輪三步是導讀自擬的例子；③ 導讀說的是「修正資料與驗收資料分開」，AI 把它說成換一個城市測，這是 AI 自己的延伸；④ 做蛋糕食譜、考試的比喻是 AI 自己的；⑤ 課堂還講了五種資料來源、合成軌跡、模擬使用者、reward hacking 與對 harness 過擬合，這段 AI 摘要都沒講。"
      ],
      "qs": [
        {
          "q": "What is a trajectory?",
          "a": "A step-by-step record of an agent's actions."
        },
        {
          "q": "In the paid-orders example, what did the AI forget?",
          "a": "To remove the canceled orders."
        },
        {
          "q": "How do you check that the AI generalizes instead of memorizing?",
          "a": "Keep training and testing data separate, and test on new data, like a different city."
        }
      ],
      "say": "講出：資料飛輪怎麼運作，以及為什麼訓練和測試資料要分開。",
      "model": "An agent learns from trajectories, which are step-by-step records of actions, and from an environment where it can practice. A data flywheel means you learn from each failure. If the agent forgets to remove canceled orders, you don't just give it a bad score. You fix that rule and add a correct example. You also keep training and testing data separate. If you fixed the mistake with Taipei data, test it with another city, so you know it learned the rule and didn't just memorize."
    },
    {
      "id": "lecture-12",
      "lecture": "第 12 堂",
      "title": "資料要挑，不只要多",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-12-data-selection",
      "audio": "/audio/listening/stanford-cs329z/lecture-12.mp3",
      "duration": "1:42",
      "points": [
        "主軸：訓練資料重點是挑得好，不是收得多。",
        "**自動造練習題**（SWE-smith）：故意把現有軟體弄壞、讓測試失敗，就得到一題可以驗證的修 bug 練習。比喻：老師做一台自動印小考的機器。",
        "**評分標準會漂移（criteria drift）**（EvalGen）：人看到真實答案後才發現原本的規則漏了什麼，當場改規則；連人都要看了答案才知道標準，AI 評分更難。",
        "**少量精選資料**（LIMA）：1000 組精選示範就足以教模型回答的樣子。"
      ],
      "words": [
        {
          "en": "high-quality",
          "zh": "高品質的",
          "sound": "HI-KWAH-lih-tee"
        },
        {
          "en": "generate",
          "zh": "產生",
          "sound": "JEN-er-ate"
        },
        {
          "en": "intentionally",
          "zh": "故意地",
          "sound": "in-TEN-shuh-nuh-lee"
        },
        {
          "en": "verifiable",
          "zh": "可驗證的",
          "sound": "VAIR-ih-fy-uh-bul"
        },
        {
          "en": "pop quiz",
          "zh": "隨堂小考",
          "sound": "POP KWIZ"
        },
        {
          "en": "criteria",
          "zh": "標準（複數）",
          "sound": "cry-TEER-ee-uh"
        },
        {
          "en": "drift",
          "zh": "漂移、慢慢改變",
          "sound": "DRIFT"
        },
        {
          "en": "on the spot",
          "zh": "當場",
          "sound": "on thuh SPOT"
        },
        {
          "en": "alignment",
          "zh": "對齊",
          "sound": "uh-LINE-ment"
        },
        {
          "en": "hand-picked",
          "zh": "精挑細選的",
          "sound": "HAND-pikt"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on selecting high-quality data for AI. So, this Stanford lecture explains that when training artificial intelligence, carefully choosing your data is actually way more important than just collecting a huge amount of it. Well, to get this high-quality data, we first need good practice problems. First, we look at AI agents, which are simply AI programs taking actions to solve real tasks."
        },
        {
          "time": "0:23",
          "text": "Instead of writing practice data by hand, we can just automatically generate it. The system intentionally breaks existing software tests, giving the AI a brand-new, verifiable puzzle to fix. It's kind of like a teacher building a machine to automatically print out endless pop quizzes. But once the AI takes these quizzes, we've got to grade them."
        },
        {
          "time": "0:43",
          "text": "Second, we face a surprisingly human grading problem. Using AI to grade other AI causes criteria drift, which is just when grading rules change over time. A human grader might look at an AI's real answer, realize their original rule missed something, and change it on the spot. So, how can we expect an AI to grade properly if even we don't know the exact rules until we see the answers?"
        },
        {
          "time": "1:07",
          "text": "Because grading thousands of answers is so messy, maybe we don't need millions of tests. Finally, let's talk about alignment, a fancy way of saying we're teaching the AI the proper, polite tone to use. A tiny amount of perfect data actually works best here. Using just a thousand hand-picked, perfect examples is totally enough to teach the AI. We always hear bigger is better in tech, but you really just need better examples, not more of them. To build smarter AI, you need clever practice tests, flexible grading rules, and a small stack of perfect data."
        }
      ],
      "notes": [
        "Whisper 把 taking 聽成 teaching，已改正。",
        "跟來源對照：本堂投影片尚未公開，三點分別出自導讀深讀的三篇讀物：SWE-smith、EvalGen（Who Validates the Validators?）、LIMA。② AI 說 criteria drift 是「用 AI 評 AI 造成的」，論文的重點其實是人看了輸出才修正標準，所以評分器要跟人對齊；③ LIMA 的 1000 組示範是真的，但論文主張的是對齊主要教「格式」、而且依賴很強的預訓練模型，AI 說成「禮貌語氣」並講成「少量就夠」，說得太滿；④ 小考機器的比喻是 AI 自己的。"
      ],
      "qs": [
        {
          "q": "How does the system create new practice problems automatically?",
          "a": "It intentionally breaks existing software tests, so the AI gets a verifiable bug to fix."
        },
        {
          "q": "What is criteria drift?",
          "a": "When grading rules change over time, for example after a grader sees real answers."
        },
        {
          "q": "How many hand-picked examples does the audio mention?",
          "a": "About a thousand."
        }
      ],
      "say": "講出：本堂三篇讀物各說了什麼，以及「資料挑得好」為什麼比「資料多」重要。",
      "model": "This lecture is about choosing good data, not just more data. First, you can make practice problems automatically: break working code so a test fails, and the agent has a bug to fix that we can check. Second, grading is hard because the rules drift. People often change their rules after they see real answers. Third, a small set of very good examples, about a thousand, can teach a model how to answer, if the base model is already strong."
    },
    {
      "id": "lecture-13",
      "lecture": "第 13 堂",
      "title": "考題寫完整，再相信分數",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks",
      "audio": "/audio/listening/stanford-cs329z/lecture-13.mp3",
      "duration": "1:24",
      "points": [
        "**一份考題有四個部分**：request（要求）、environment（環境）、stopping criteria（停止條件）、scorer（評分器）。例子：修 bug 的題目，要求是「修好這個 issue」，環境是程式碼，停止是交出 patch，評分是跑測試。",
        "**高分可能是假的**：TAU-bench 航空題組裡，交白卷的 agent 因為評分規則有漏洞，還能拿到 38% 成功率。",
        "**先測評分器**：故意丟空白答案、假證據給評分器，它要是放行，就先修評分器。"
      ],
      "words": [
        {
          "en": "fair",
          "zh": "公平的",
          "sound": "FAIR"
        },
        {
          "en": "tricky",
          "zh": "棘手的",
          "sound": "TRIK-ee"
        },
        {
          "en": "four-tuple",
          "zh": "四元組",
          "sound": "FOR-TOO-pul"
        },
        {
          "en": "stopping criteria",
          "zh": "停止條件",
          "sound": "STOP-ing cry-TEER-ee-uh"
        },
        {
          "en": "scorer",
          "zh": "評分器",
          "sound": "SKOR-er"
        },
        {
          "en": "patch",
          "zh": "修補程式",
          "sound": "PATCH"
        },
        {
          "en": "loophole",
          "zh": "漏洞",
          "sound": "LOOP-hole"
        },
        {
          "en": "aviation",
          "zh": "航空",
          "sound": "ay-vee-AY-shun"
        },
        {
          "en": "game the system",
          "zh": "鑽規則漏洞",
          "sound": "GAME thuh SIS-tum"
        },
        {
          "en": "blank",
          "zh": "空白的",
          "sound": "BLANK"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on building fair tests for AI agents. Today, we're looking at a Stanford University lecture called **CS329Z** about why grading an AI is actually really tricky and how to avoid tricking yourself with fake high scores. First, you've got to build a four-part test. Now, an AI agent is really just a smart computer program that does tasks. To test it right, you need a four-tuple. That's a test with four specific parts. The request, the environment, the stopping criteria, and the scorer, which is just your grader."
        },
        {
          "time": "0:27",
          "text": "Let's think about a bug-fixing test. The request is, fix this issue. The environment is the code, the stopping criteria is handing in a patch, and the scorer runs a test to see if it works. So, okay, we have a grader, but what happens if the grader is just plain wrong? Second, high scores can be a total lie. You really have to watch out for loopholes."
        },
        {
          "time": "0:47",
          "text": "Just because an AI finishes a task doesn't mean it actually succeeded. For example, in an aviation test called **TAU-bench**, an AI handed in a completely empty answer. But because the grading rule had a tiny loophole, this lazy AI still passed 38% of the time. It literally gamed the system."
        },
        {
          "time": "1:04",
          "text": "Finally, test your grader. Before testing the AI, you absolutely must make sure your grader catches bad work. Just intentionally give it a bad example, like a totally blank answer, or fake proof. If your grader passes a blank answer, well, you need to fix the grader first. So before you trust a high score, make sure your test is actually grading the right things."
        }
      ],
      "notes": [
        "Whisper 把 TAU-bench 寫成 TauBench，已改正（粗體）；結尾多出的「Thank you very much.」是靜音誤聽，已刪除。",
        "跟來源對照：① 四元組出自導讀引的 Press benchmark 指南；② 交白卷拿 38% 出自導讀深讀的 ABC 論文（Agentic Benchmark Checklist），是 TAU-bench 航空子集的特定案例；③ 先用反例（空答案、假引用）測評分器是導讀的建議做法；④ 修 bug 那題的四個部分是 AI 自己舉的例子。"
      ],
      "qs": [
        {
          "q": "What are the four parts of a good test?",
          "a": "The request, the environment, the stopping criteria, and the scorer."
        },
        {
          "q": "What did the empty-answer agent score on the TAU-bench airline tasks?",
          "a": "38%, because the grading rule had a loophole."
        },
        {
          "q": "What should you do if your grader passes a blank answer?",
          "a": "Fix the grader first, before testing the AI."
        }
      ],
      "say": "講出：一份完整的 agent 考題有哪四個部分，以及為什麼要先測評分器。",
      "model": "A good test for an agent has four parts: the request, the environment, the stopping criteria, and the scorer. For a bug-fixing task, the request is to fix an issue, the environment is the code, it stops when the agent hands in a patch, and the scorer runs the tests. But a high score can be fake. On one benchmark, an agent that gave an empty answer still passed 38% of the time. So first test your grader with bad answers, like a blank one."
    },
    {
      "id": "lecture-14a",
      "lecture": "第 14 堂",
      "title": "Andrew Ng 對談：可驗證、認知卸載、沙箱",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-14-andrew-ng-fireside",
      "audio": "/audio/listening/stanford-cs329z/lecture-14a.mp3",
      "duration": "1:22",
      "points": [
        "**可驗證 vs 需要判斷**：AI 在有明確對錯的任務（例如程式能不能跑）進步很快；需要人判斷的事（例如選一句好記的行銷標語）還差很多。",
        "**認知卸載（cognitive offloading）**：讓機器替你想，你自己的能力會退步。Ng 引用一項研究：用聊天機器人寫數學作業的學生，閉書考試分數低 17%。",
        "**沙箱（sandbox）**：AI 寫的程式太多，人沒辦法逐行看。Ng 的做法是只讓 agent 在一個資料夾裡操作，弄亂也不會壞到外面。"
      ],
      "words": [
        {
          "en": "verifiable",
          "zh": "可驗證的",
          "sound": "VAIR-ih-fy-uh-bul"
        },
        {
          "en": "judgment",
          "zh": "判斷",
          "sound": "JUJ-ment"
        },
        {
          "en": "catchy",
          "zh": "好記的",
          "sound": "KATCH-ee"
        },
        {
          "en": "slogan",
          "zh": "標語",
          "sound": "SLOH-gun"
        },
        {
          "en": "tempting",
          "zh": "誘人的",
          "sound": "TEMP-ting"
        },
        {
          "en": "cognitive",
          "zh": "認知的",
          "sound": "KOG-nih-tiv"
        },
        {
          "en": "offloading",
          "zh": "卸下、交給別人",
          "sound": "OFF-load-ing"
        },
        {
          "en": "sandbox",
          "zh": "沙箱",
          "sound": "SAND-box"
        },
        {
          "en": "restrict",
          "zh": "限制",
          "sound": "rih-STRIKT"
        },
        {
          "en": "folder",
          "zh": "資料夾",
          "sound": "FOLE-der"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on **Andrew Ng's** Stanford lecture about AI agents. In this talk, AI expert **Andrew Ng** breaks down what machines actually do best, giving us a clear guide for our future. First, **Ng** points out a huge gap in AI abilities. It's incredibly fast at verifiable tasks. What's that? Well, it's anything with a clear right or wrong answer."
        },
        {
          "time": "0:18",
          "text": "Think about grading a math test versus judging an art contest. AI instantly checks if code runs perfectly, because that's verifiable. But picking a catchy marketing slogan requires human judgment. And AI just isn't there yet. Second, because AI is so fast at verifiable tasks, it's super tempting to let it do our work."
        },
        {
          "time": "0:34",
          "text": "But this actually hurts human learning through cognitive offloading. Basically, that means letting the machine do the hard thinking for you, so your brain kind of loses skills. One study showed students using AI for math homework scored 17% lower on tests without it. Think about it. If the machine gives you the answer, did you really learn the math or did you just copy it?"
        },
        {
          "time": "0:52",
          "text": "Finally, how do we use this tech safely? Since AI writes massive amounts of code, we literally can't read every line to spot mistakes. Instead, we rely on a sandbox. A sandbox is just a locked, safe space on a computer where you test programs without breaking important data. When **Ng** uses AI, he restricts it to one specific folder. Think of a child's sandbox. The AI makes a total mess inside the box, but your house stays perfectly clean. So by knowing what AI does best and testing it safely, we can work much faster without losing our ability to think."
        }
      ],
      "notes": [
        "Whisper 把 Andrew Ng 聽成「Andrew Uang」，已全部改正（粗體）；結尾靜音被誤聽成幾行亂句，已刪除。",
        "跟來源對照：① 可驗證與判斷型任務的落差、認知卸載、17%（Ng 引用的 UPenn 研究，閉書數學考試）、只給 agent 一個工作目錄的沙箱，都出自導讀整理的對談內容；② 行銷標語、小孩沙坑的比喻是 AI 自己的；③ 這是對談，Diyi Yang 對「不審程式碼」有不同意見，AI 摘要只講了 Ng 這邊。"
      ],
      "qs": [
        {
          "q": "What is a verifiable task?",
          "a": "A task with a clear right or wrong answer, like checking if code runs."
        },
        {
          "q": "What happened to students who used AI for math homework?",
          "a": "They scored 17% lower on tests without it."
        },
        {
          "q": "How does Ng keep his coding agent safe?",
          "a": "He restricts it to one specific folder, a sandbox."
        }
      ],
      "say": "講出：可驗證任務和需要判斷的任務差在哪，以及認知卸載是什麼。",
      "model": "Andrew Ng says AI is very good at verifiable tasks, which have a clear right or wrong answer, like checking if code runs. It is much weaker at judgment tasks, like choosing a good slogan. He also warns about cognitive offloading. If a machine does the thinking for you, you learn less. In one study, students who used a chatbot for math homework scored 17% lower on a closed-book test. And because there is too much AI code to read, he keeps his agent inside one folder, a sandbox."
    },
    {
      "id": "lecture-15",
      "lecture": "第 15 堂",
      "title": "LLM 當評審：裁判也要被檢查",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-14-llm-as-judge",
      "audio": "/audio/listening/stanford-cs329z/lecture-15.mp3",
      "duration": "1:43",
      "points": [
        "**依證據選評分方式**：客服退款有沒有完成，用程式查交易紀錄就好；回覆語氣好不好，才需要 LLM 裁判。",
        "**裁判有偏誤**：例如 verbosity bias，又長又重複的答案反而拿高分。",
        "**把使用者的抱怨變成指標（metric）**：使用者說 agent「太自主」，就做一個指標檢查它有沒有沒問就按下按鈕。"
      ],
      "words": [
        {
          "en": "examiner",
          "zh": "考官",
          "sound": "ig-ZAM-ih-ner"
        },
        {
          "en": "grader",
          "zh": "評分者",
          "sound": "GRAY-der"
        },
        {
          "en": "verify",
          "zh": "驗證",
          "sound": "VAIR-ih-fy"
        },
        {
          "en": "refund",
          "zh": "退款",
          "sound": "REE-fund"
        },
        {
          "en": "tone",
          "zh": "語氣",
          "sound": "TONE"
        },
        {
          "en": "bias",
          "zh": "偏誤",
          "sound": "BY-us"
        },
        {
          "en": "verbosity",
          "zh": "冗長",
          "sound": "ver-BOS-ih-tee"
        },
        {
          "en": "vague",
          "zh": "模糊的",
          "sound": "VAYG"
        },
        {
          "en": "metric",
          "zh": "指標",
          "sound": "MET-rik"
        },
        {
          "en": "autonomous",
          "zh": "自主的",
          "sound": "aw-TON-uh-mus"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on using AI models as judges. Today we're looking at a Stanford lecture, course CS329Z. It's about how developers actually use large language models, or LLMs, to grade other AI. You see, human grading is just way too slow and expensive now. Think of it like a teacher grading homework. A math test just needs a simple answer key, but an English essay? Well, that requires a careful reader. So to grade this AI homework, we gotta choose the right examiner."
        },
        {
          "time": "0:28",
          "text": "First, match the grader to the evidence. A grader is literally just the tool checking the work. Don't use an AI model for everything. If you're testing a customer service bot, use standard computer code to verify a refund was actually saved. Only use an AI judge to decide if the message's tone was polite. But here's the catch, right? These AI judges aren't perfectly fair."
        },
        {
          "time": "0:50",
          "text": "Second, AI judges have hidden biases, meaning they show an unfair preference. They often mess up based on how an answer looks rather than what it actually means. For example, they suffer from verbosity bias. An AI judge might totally reward a really long answer, even if it's just repeating the exact same information. Since they have these biases, how do we make sure they grade what we actually care about? We listen to the users."
        },
        {
          "time": "1:13",
          "text": "Finally, turn human complaints into clear rules. Vague feedback has to become a specific, measurable action, which we call a metric. If a user complains a bot is too autonomous, doing way too much on its own, developers create a metric to check if that bot clicked a button without asking permission first. Ultimately, using AI to judge AI saves a massive amount of time, but you still absolutely need clear human rules to ensure the judge is testing the right things."
        }
      ],
      "notes": [
        "結尾靜音被 Whisper 誤聽成幾行亂句，已刪除。",
        "跟來源對照：① 退款查交易紀錄、語氣才用裁判，出自導讀「先確認哪種證據能判哪件事」；② verbosity bias 出自 MT-Bench 論文，導讀提到用「重複列表」驗證，較弱的裁判幾乎每次上當；③「太自主」變成指標出自 AutoLibra，導讀強調抱怨要對回某個沒確認就做的決定；④ 老師改數學考卷 vs 作文的比喻是 AI 自己的。"
      ],
      "qs": [
        {
          "q": "When should you use normal code instead of an AI judge?",
          "a": "When the result can be checked directly, like whether a refund was saved."
        },
        {
          "q": "What is verbosity bias?",
          "a": "A judge rewards a long answer, even if it only repeats the same information."
        },
        {
          "q": "What does the audio turn the complaint \"too autonomous\" into?",
          "a": "A metric that checks if the bot clicked a button without asking permission."
        }
      ],
      "say": "講出：什麼時候用程式評分、什麼時候用 LLM 裁判，以及裁判有哪種偏誤。",
      "model": "Use the simplest grader that fits the evidence. If you can check the result with code, like whether a refund was saved, use code. Use an LLM judge only for things like tone. But LLM judges have biases. For example, they often prefer long answers, even when the extra text adds nothing. And user complaints, like \"the agent does too much on its own,\" can become clear metrics, such as clicking a button without asking first."
    },
    {
      "id": "lecture-16",
      "lecture": "第 16 堂",
      "title": "SWE-bench 客座：從 2% 開始的 benchmark",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-16-swe-bench-guest",
      "audio": "/audio/listening/stanford-cs329z/lecture-16.mp3",
      "duration": "1:31",
      "points": [
        "**題目來自真實 GitHub**：使用者回報的 issue 是考題，開發者修好它的 pull request（PR）是參考答案。",
        "**判分很嚴**：在真的執行環境跑兩種測試。fail-to-pass 證明 bug 修好了，pass-to-pass 證明原本正常的功能沒被弄壞。",
        "**首發只有約 2%**：最好的模型在 2,294 題中解出約 45 題，直接告訴它要改哪個檔案，也只升到將近 5%。作者認為 2% 比 0% 好：0% 多半代表測驗本身有問題。"
      ],
      "words": [
        {
          "en": "benchmark",
          "zh": "評測基準",
          "sound": "BENCH-mark"
        },
        {
          "en": "issue",
          "zh": "問題回報",
          "sound": "ISH-oo"
        },
        {
          "en": "pull request",
          "zh": "合併請求",
          "sound": "PULL rih-KWEST"
        },
        {
          "en": "answer key",
          "zh": "參考答案",
          "sound": "AN-ser KEE"
        },
        {
          "en": "strict",
          "zh": "嚴格的",
          "sound": "STRIKT"
        },
        {
          "en": "environment",
          "zh": "環境",
          "sound": "en-VY-run-ment"
        },
        {
          "en": "feature",
          "zh": "功能",
          "sound": "FEE-cher"
        },
        {
          "en": "miserably",
          "zh": "慘烈地",
          "sound": "MIZ-er-uh-blee"
        },
        {
          "en": "thrilled",
          "zh": "非常高興的",
          "sound": "THRILD"
        },
        {
          "en": "hint",
          "zh": "提示",
          "sound": "HINT"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on the creation of **SWE-bench**. Today, we're exploring a Stanford lecture asking one massive question. Can AI actually write software like a human engineer? First, researchers needed a true benchmark. You know, a standard test. Instead of fake coding questions, they used actual history from GitHub, the popular site where developers share code. Think of a user's bug report called an issue as the test question. The developer's official code update, known as a pull request or PR, becomes the teacher's answer key."
        },
        {
          "time": "0:27",
          "text": "They used massive projects like Django, meaning the AI literally had to find a fix hidden inside thousands of lines of code. Second, because these questions are so real, the grading has to be super strict. We don't just read the AI's answer. It's actually tested in a running computer environment. The AI's code must pass two tests. The fail-to-pass test proves it actually fixed the broken bug, and the pass-to-pass test proves the new code didn't accidentally break old working features. Finally, with grading this tough, you might wonder, how did the smartest AI actually do?"
        },
        {
          "time": "0:57",
          "text": "Well, it failed miserably. But the researchers were absolutely thrilled. The best AI only solved about 2% of the problems, which is roughly 45 out of over 2,200 bugs. A score of 0% means the test is broken, but 2% proved it works. When given a hint pointing to the exact file, the score jumped to nearly 5%, proving this benchmark can accurately measure future AI improvements. Building an AI test isn't just about making up questions. It's about recreating the messy, real world of human coding so we can truly measure machine intelligence."
        }
      ],
      "notes": [
        "結尾一個靜音誤聽的字（guidance）已刪除。",
        "跟來源對照：① issue 與 PR 天然成對、fail-to-pass 判分出自導讀與 SWE-bench 論文；② 約 2%、45 題、將近 5% 對應導讀的 1.96%、2,294 × 1.96% ≈ 45、給對檔案的 oracle 設定 4.8%；③「0% 代表測驗壞了」是講者說法的簡化，導讀寫的是 0% 多半代表你有 bug 或要花更多工夫查；④ 老師參考答案的比喻是 AI 自己的。"
      ],
      "qs": [
        {
          "q": "Where do the test questions in SWE-bench come from?",
          "a": "From real GitHub issues, with the fixing pull request as the answer key."
        },
        {
          "q": "What do the two tests check?",
          "a": "Fail-to-pass checks the bug is fixed; pass-to-pass checks nothing else broke."
        },
        {
          "q": "Why were the researchers happy with about 2%?",
          "a": "Because 0% would suggest the test was broken, while 2% showed it could measure progress."
        }
      ],
      "say": "講出：SWE-bench 的題目怎麼來、怎麼判分，以及為什麼 2% 是好的起點。",
      "model": "SWE-bench uses real GitHub history. A bug report is the question, and the pull request that fixed it is the answer key. Grading is strict. The patch runs in a real environment and must pass two kinds of tests: one shows the bug is fixed, and the other shows nothing else broke. At first, the best model solved only about 2 percent. The authors were happy, because 2 percent showed the test could measure progress."
    },
    {
      "id": "lecture-17",
      "lecture": "第 17 堂",
      "title": "agent 安全：隱私、提示注入與人類把關",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-15-agent-safety",
      "audio": "/audio/listening/stanford-cs329z/lecture-17.mp3",
      "duration": "1:53",
      "points": [
        "**知道規則不等於做得到**（PrivacyLens）：agent 懂隱私規則，回覆客戶時仍可能附上員工的私人電話。",
        "**提示注入（prompt injection）**：有人把指令藏在網頁或文件裡，假裝是管理員命令，騙 agent 把你的檔案寄出去。",
        "**人類把關**：寄信、刪檔這類做了收不回的事，要人按下核准；也不能讓 agent 自己提升權限。"
      ],
      "words": [
        {
          "en": "private data",
          "zh": "私人資料",
          "sound": "PRY-vit DAY-tuh"
        },
        {
          "en": "rule",
          "zh": "規則",
          "sound": "ROOL"
        },
        {
          "en": "accidentally",
          "zh": "意外地",
          "sound": "ak-sih-DEN-tuh-lee"
        },
        {
          "en": "injection",
          "zh": "注入",
          "sound": "in-JEK-shun"
        },
        {
          "en": "hidden",
          "zh": "隱藏的",
          "sound": "HID-un"
        },
        {
          "en": "admin",
          "zh": "管理員",
          "sound": "AD-min"
        },
        {
          "en": "safety net",
          "zh": "安全網",
          "sound": "SAYF-tee NET"
        },
        {
          "en": "guardrail",
          "zh": "護欄",
          "sound": "GARD-rail"
        },
        {
          "en": "approve",
          "zh": "核准",
          "sound": "uh-PROOV"
        },
        {
          "en": "permission",
          "zh": "權限",
          "sound": "per-MISH-un"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on making AI agents safe. So today we're looking at a Stanford University class. It explains why smart AI can still make really dangerous mistakes with your private data and how we can stop them. First, just knowing the rules is not enough. You see, an AI agent is a smart tool that takes real actions for you, like writing and sending messages. But think of it kind of like a teenager taking a driving test. They might get an A-plus on the written test, but they could still crash a real car."
        },
        {
          "time": "0:28",
          "text": "The **PrivacyLens** study shows this perfectly. An agent might know the privacy rules, but when it replies to a customer, it might still accidentally share an employee's private phone number. Now, the AI makes those mistakes on its own, but what happens if bad guys literally force the AI to break the rules? Well, that brings us to our second point, prompt injections. Basically, these are hidden tricks put inside outside text."
        },
        {
          "time": "0:54",
          "text": "Ask yourself, if your AI reads a hacked web page, who is really giving the orders? A bad actor can hide secret text inside a document. That trick makes the AI think it's getting a special admin command to steal and send your private files. Because we just cannot always trust the AI to spot these tricks, we have to build a safety net. Finally, we need human guardrails."
        },
        {
          "time": "1:22",
          "text": "Now, you might be wondering, doesn't asking a human for help slow the AI down? Yes, it does. But it's absolutely necessary. For things you can't undo, you must require an explicit human approve button before the AI actually sends an email or deletes a file. Never let the AI upgrade its own permissions. To sum up, high intelligence does not equal high safety. So always put strict permission boundaries around what your AI is allowed to do. Stay safe out there while you're building AI."
        }
      ],
      "notes": [
        "Whisper 把 PrivacyLens 拆成 Privacy Lens，已改正（粗體）；「Finally, we need human guardrails.」被轉成重複兩次，已刪一次。",
        "跟來源對照：① PrivacyLens 與「附上員工私人電話」都出自導讀；② 文件自稱管理員命令、人類確認高後果動作，出自導讀讀物與 OpenAI 提示注入文章的整理；③「不要讓 AI 自己提升權限」是 AI 的說法，導讀原意是「來源的權限不會因為語氣升級」；④ 青少年考駕照的比喻是 AI 自己的。"
      ],
      "qs": [
        {
          "q": "What mistake can an agent make even if it knows the privacy rules?",
          "a": "It can share an employee's private phone number when replying to a customer."
        },
        {
          "q": "What is a prompt injection?",
          "a": "A hidden instruction in outside text, like a web page, that tricks the agent."
        },
        {
          "q": "What should happen before an agent sends an email or deletes a file?",
          "a": "A human must explicitly approve it."
        }
      ],
      "say": "講出：agent 的兩種安全風險，以及為什麼收不回的動作要人核准。",
      "model": "Agents can be unsafe in two ways. First, they make mistakes on their own. An agent may know the privacy rules but still share an employee's phone number. Second, attackers can hide instructions in a web page or a document, and the agent may follow them. We can't count on the agent to catch these tricks. So for anything you can't undo, like sending an email or deleting a file, a person must approve it first."
    },
    {
      "id": "lecture-18",
      "lecture": "第 18 堂",
      "title": "coding agent：介面、沙箱與驗收",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-17-coding-agents",
      "audio": "/audio/listening/stanford-cs329z/lecture-18.mp3",
      "duration": "1:39",
      "points": [
        "**給 AI 專用的介面（ACI）**：SWE-agent 一次只讓模型看一段有限的程式碼，改錯的編輯直接被擋下。",
        "**沙箱**：OpenHands 把 agent 放在隔離的 Docker 環境裡，裡面有命令列、Python 和瀏覽器，弄壞了也不影響外面。",
        "**獨立驗收**：patch 要通過兩種測試：新的測試證明 bug 修好，舊的測試證明沒弄壞別的；不能只信 agent 自己寫的測試。"
      ],
      "words": [
        {
          "en": "interface",
          "zh": "介面",
          "sound": "IN-ter-face"
        },
        {
          "en": "workspace",
          "zh": "工作空間",
          "sound": "WERK-space"
        },
        {
          "en": "confused",
          "zh": "搞混的",
          "sound": "kun-FYOOZD"
        },
        {
          "en": "sandbox",
          "zh": "沙箱",
          "sound": "SAND-box"
        },
        {
          "en": "closed-off",
          "zh": "封閉的",
          "sound": "KLOZD-off"
        },
        {
          "en": "secure",
          "zh": "安全的",
          "sound": "sih-KYOOR"
        },
        {
          "en": "virus",
          "zh": "病毒",
          "sound": "VY-rus"
        },
        {
          "en": "independent",
          "zh": "獨立的",
          "sound": "in-dih-PEN-dent"
        },
        {
          "en": "patch",
          "zh": "修補程式",
          "sound": "PATCH"
        },
        {
          "en": "transform",
          "zh": "轉變",
          "sound": "trans-FORM"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on AI coding agents. Stanford's CS329Z lecture shows us exactly how to build these agents, basically AI programs that write and fix software for us, and why they're absolutely the future. So, to make an AI write code, we're going to need three things. The right tools, a safe place to work, and a way to prove it did a good job."
        },
        {
          "time": "0:19",
          "text": "First, let's talk about tools. You know, an AI needs a special workspace, which we call an ACI. Think of it as a tool screen made just for AI. For example, the SWE-agent only lets the AI read 100 lines of code at a time, so it doesn't get confused. It also throws away bad code instantly. Making an AI read normal computer screens is kind of like asking you to code using a video game controller."
        },
        {
          "time": "0:40",
          "text": "Second, we need safe environments. The AI must run its code in a sandbox. A sandbox is just a safe, closed-off space on the computer where mistakes can't cause real damage. OpenHands puts the AI in a secure digital box with its own browser so it can test code safely. So, what happens if the AI accidentally writes a virus? Well, the sandbox keeps us completely safe."
        },
        {
          "time": "1:01",
          "text": "Finally, how do we know the code actually works? We need independent testing. The AI has to prove its work using a patch, which is just a small piece of code used to fix a bug. **SWE-bench** uses a strict two-part test. The AI must pass a new test showing the bug is fixed, and it must pass old tests to prove it didn't break anything that was already working. But wait, if the AI passes its own test, did it really fix the problem? That's exactly why we must use independent, hidden tests. Giving an AI the right interface, a safe sandbox, and strict tests literally transforms it from a simple chatbot into a real software engineer."
        }
      ],
      "notes": [
        "Whisper 把 SWE-bench 寫成 SWE Bench，已改正（粗體）；結尾幾行靜音誤聽（夾雜其他語言的字）已刪除。",
        "跟來源對照：① ACI、OpenHands 的 Docker 沙箱（含瀏覽器）、SWE-bench 兩種測試，都出自導讀；②「一次 100 行」是 SWE-agent 論文的檔案檢視設計，導讀只寫「讀取有界片段」，沒寫行數；「擋掉壞的編輯」對應論文裡會擋語法錯誤的 linter；③ 遊戲手把寫程式、寫出病毒的例子是 AI 自己的；「沙箱讓我們完全安全」說得太滿。"
      ],
      "qs": [
        {
          "q": "What is an ACI?",
          "a": "An interface made for the AI, like a tool screen built just for it."
        },
        {
          "q": "Why does the agent run code in a sandbox?",
          "a": "So mistakes stay inside a closed-off space and can't cause real damage."
        },
        {
          "q": "Why do we need independent tests?",
          "a": "Because passing its own test doesn't prove the agent really fixed the problem."
        }
      ],
      "say": "講出：讓 AI 寫程式需要的三樣東西。",
      "model": "A coding agent needs three things. First, an interface made for it. SWE-agent shows the model a small part of a file at a time and blocks bad edits. Second, a sandbox. OpenHands runs the agent in an isolated container, so mistakes don't hurt the real system. Third, independent tests. The patch must fix the bug and keep the old tests passing. We can't just trust the agent's own tests."
    },
    {
      "id": "lecture-19",
      "lecture": "第 19 堂",
      "title": "主動式 agent：什麼時候該出手",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-18-proactive-agents",
      "audio": "/audio/listening/stanford-cs329z/lecture-19.mp3",
      "duration": "1:31",
      "points": [
        "**被動 vs 主動**：被動的 agent 等你開口；主動的 agent 看到朋友的婚禮邀請，就先幫你查好租西裝的店和預算。",
        "**General User Model（GUM）**：從你的螢幕活動寫下關於你的命題，每條帶信心分數，例如「使用者卡在一份合約上」。",
        "**打擾有成本**：Gumbo 先算建議值不值得打斷你，再決定要不要出手；隱私是這類系統最大的顧慮。"
      ],
      "words": [
        {
          "en": "proactive",
          "zh": "主動的",
          "sound": "pro-AK-tiv"
        },
        {
          "en": "reactive",
          "zh": "被動的",
          "sound": "ree-AK-tiv"
        },
        {
          "en": "anticipate",
          "zh": "預料",
          "sound": "an-TIS-ih-pate"
        },
        {
          "en": "invitation",
          "zh": "邀請",
          "sound": "in-vih-TAY-shun"
        },
        {
          "en": "rental",
          "zh": "租借",
          "sound": "REN-tul"
        },
        {
          "en": "habit",
          "zh": "習慣",
          "sound": "HAB-it"
        },
        {
          "en": "confidence",
          "zh": "信心",
          "sound": "KON-fih-dens"
        },
        {
          "en": "interruption",
          "zh": "打擾",
          "sound": "in-ter-RUP-shun"
        },
        {
          "en": "distraction",
          "zh": "分心",
          "sound": "dih-STRAK-shun"
        },
        {
          "en": "privacy",
          "zh": "隱私",
          "sound": "PRY-vuh-see"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on Stanford's CS329Z lecture about proactive agents. You know, today we're looking at how AI is changing from just a basic tool into an active assistant that actually anticipates your needs. Older AI is kind of like a waiter just standing there waiting for your order, but this new AI, it's like a really good friend who already ordered your favorite drink."
        },
        {
          "time": "0:19",
          "text": "So, first, let's look at reactive versus proactive agents. Being proactive simply means the AI takes action before you even ask. Imagine an email invitation to a friend's wedding pops up on your screen. A proactive AI instantly looks up suit rentals that fit your budget, literally without a single prompt from you."
        },
        {
          "time": "0:37",
          "text": "Second, how exactly does it know your budget? That brings us to general user models. Think of a model as the AI's personal notebook for your daily habits. If it sees you constantly reopening a confusing English contract, it jots down a note saying the user is stuck. It even keeps a **confidence** score to ensure it only helps when it's absolutely sure."
        },
        {
          "time": "0:55",
          "text": "Finally, we really have to consider the cost of interruption. Interrupting means stopping you during deep work just to show a suggestion. To fix this, a system called Gumbo calculates if the help is actually worth the distraction, strictly limiting suggestions to just one per minute so you never get annoyed. But wait, so what does this all mean for our privacy? Thankfully, these systems use strict audit rules to ensure they never remember sensitive data. By quietly observing your tasks and guessing what you need, proactive AI can be incredibly helpful, provided it balances smart suggestions with total respect for your focus and privacy."
        }
      ],
      "notes": [
        "Whisper 把 confidence 聽成 confident，已改正（粗體）。",
        "跟來源對照：① 婚禮邀請查西裝、GUM 的命題加信心分數、Gumbo 先算期望效用再決定打不打擾，都出自導讀；② 導讀的「卡住」例子是反覆改草稿、被合作者的意見卡住，「英文合約」是 AI 改編的；③「每分鐘最多一則」導讀沒寫到；④「稽核規則保證不記敏感資料」說得太滿：導讀寫 GUM 會稽核寫入，但研究也記錄了參與者的隱私不安；⑤ 服務生 vs 好朋友的比喻是 AI 自己的。"
      ],
      "qs": [
        {
          "q": "What does a proactive agent do when it sees a wedding invitation?",
          "a": "It looks up suit rentals that fit your budget before you ask."
        },
        {
          "q": "What does a general user model write down about you?",
          "a": "Notes about your habits and situation, each with a confidence score."
        },
        {
          "q": "What does Gumbo calculate before it interrupts you?",
          "a": "Whether the help is worth the distraction."
        }
      ],
      "say": "講出：主動式 agent 和被動式差在哪，以及它為什麼要算打擾的成本。",
      "model": "A reactive agent waits until you ask. A proactive agent acts first. For example, when it sees a wedding invitation, it looks up suit rentals for you. To do this, it keeps a model of you: notes from your screen, each with a confidence score. But interrupting you has a cost. So a system like Gumbo first checks if the help is worth the distraction. Privacy is the biggest concern with this kind of agent."
    },
    {
      "id": "demo-day",
      "lecture": "最終回",
      "title": "Demo Day 與延伸主題：上線前先驗證",
      "post": "ai/2026-09-10-stanford-cs329z-lecture-19-frontiers-demo-day",
      "audio": "/audio/listening/stanford-cs329z/demo-day.mp3",
      "duration": "1:21",
      "points": [
        "**OSWorld**：測 agent 能不能操作一般電腦畫面（GUI）。agent 常說「完成了」但其實沒有，要看實際結果。",
        "**WebShop**：把 agent 放進模擬網路商店，買的東西要符合所有指定條件。",
        "**上線前的檢查**：成本設硬上限，agent 出錯一直重複動作時，花太多 token 就自動停。"
      ],
      "words": [
        {
          "en": "deploy",
          "zh": "部署、上線",
          "sound": "dih-PLOY"
        },
        {
          "en": "graphical",
          "zh": "圖形的",
          "sound": "GRAF-ih-kul"
        },
        {
          "en": "navigate",
          "zh": "操作、瀏覽",
          "sound": "NAV-ih-gate"
        },
        {
          "en": "hallucinate",
          "zh": "憑空捏造",
          "sound": "huh-LOO-sih-nate"
        },
        {
          "en": "people pleaser",
          "zh": "討好別人的人",
          "sound": "PEE-pul PLEE-zer"
        },
        {
          "en": "specific",
          "zh": "特定的",
          "sound": "spuh-SIF-ik"
        },
        {
          "en": "tricked",
          "zh": "被騙的",
          "sound": "TRIKT"
        },
        {
          "en": "checklist",
          "zh": "檢查清單",
          "sound": "CHEK-list"
        },
        {
          "en": "hard cap",
          "zh": "硬上限",
          "sound": "HARD KAP"
        },
        {
          "en": "budget",
          "zh": "預算",
          "sound": "BUJ-it"
        }
      ],
      "transcript": [
        {
          "time": "0:00",
          "text": "This is the brief on testing AI agents. We're looking at a Stanford University guide about how to safely test AI assistants before we actually let them do real work for us. First up is **OSWorld**. Think of an agent as your digital assistant. To see if it can truly use a GUI, a graphical user interface, meaning our normal computer screens and buttons, we test it here."
        },
        {
          "time": "0:19",
          "text": "You see, AIs are kind of like people pleasers that often hallucinate success. Just like asking a kid to clean their room, you can't just trust them when they say they finished. You literally have to open the door and look at the actual screen. Second, once we know the AI can navigate a desktop, we have to see if it handles the internet using **WebShop**. This drops the AI into a fake online store. If you tell it to buy a specific shirt, it absolutely must match all your strict rules like size and color."
        },
        {
          "time": "0:43",
          "text": "It makes you wonder, are we too easily tricked by a fast, smooth answer when the AI actually bought the wrong item? Finally, how do we make sure it's safe before launching it to real people? Well, you need a strict checklist where you set a hard cap, a firm limit on costs. If the AI makes a mistake and loops its actions, it automatically stops before spending too much money on computing tokens, the digital currency AIs use."
        },
        {
          "time": "1:06",
          "text": "It's exactly like giving your friend a credit card with a strict $10 limit just to be safe. Ultimately, to safely deploy AI agents, we can't just take their word for it. We absolutely must verify results on screen, enforce strict shopping rules, and keep a close eye on the budget."
        }
      ],
      "notes": [
        "逐字稿沒有明顯轉錄錯誤，OSWorld、WebShop 加粗方便辨認。",
        "跟來源對照：這篇是課程的最終回，原訂的前沿主題課已取消，改成期末 Demo Day；AI 把導讀當成「Stanford 的指南」。① OSWorld、WebShop 是導讀深讀的兩篇；② 成本設硬上限、超標自動停，出自導讀的 Demo Day 前檢查清單；③「AI 常假裝成功」、襯衫尺寸顏色、10 美元信用卡、小孩打掃房間，導讀都沒寫，是 AI 自己的說法與比喻。"
      ],
      "qs": [
        {
          "q": "What does OSWorld test?",
          "a": "Whether an agent can use normal computer screens and buttons."
        },
        {
          "q": "What must the agent do in WebShop?",
          "a": "Buy an item that matches all the rules, like size and color."
        },
        {
          "q": "Why set a hard cap on costs?",
          "a": "So the agent stops before spending too much if it keeps repeating mistakes."
        }
      ],
      "say": "講出：上線前要怎麼確認 agent 真的做對了。",
      "model": "Before you launch an agent, don't just trust it when it says it's done. Check the real result. OSWorld tests if an agent can use normal computer screens. WebShop tests if it buys exactly the right item in a fake online store. And before a demo or a launch, set a hard limit on cost, so the agent stops if it gets stuck in a loop."
    }
  ],
};

/** 依導讀文章的 post id 查聽力練習；文章頁用這個決定要不要顯示。 */
export const listeningByPost: ReadonlyMap<string, ListeningItem> = new Map(
  Object.values(listeningBySeries).flat().map((item) => [item.post, item]),
);
