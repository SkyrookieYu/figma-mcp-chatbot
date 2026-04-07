import { useState } from "react";
import robotImg from "../assets/chatbot/robot.png";
import logoImg from "../assets/chatbot/logo.png";
import sendButtonSvg from "../assets/chatbot/send-button.svg";
import clickSvg from "../assets/chatbot/click.svg";

interface Message {
  type: "ai" | "user";
  text: string;
  source?: { label: string; url: string };
}

const initialMessages: Message[] = [
  { type: "ai", text: "您好！我是智能客服\n有什麼可以幫你的？" },
  { type: "user", text: "請問你們的退貨政策？" },
  {
    type: "ai",
    text: "根據我們的規定，購買\n7天內可以退貨",
    source: { label: "查看來源", url: "www.test.com/product/return" },
  },
];

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-[21px] pb-[19px]">
      <span className="font-semibold text-[17px] leading-[22px] text-black">
        9:41
      </span>
      <div className="flex items-center gap-[7px]">
        {/* Cellular */}
        <svg width="19" height="12" viewBox="0 0 19 12" fill="none">
          <rect x="0" y="7" width="3" height="5" rx="0.5" fill="black" />
          <rect x="4.5" y="4.5" width="3" height="7.5" rx="0.5" fill="black" />
          <rect x="9" y="2" width="3" height="10" rx="0.5" fill="black" />
          <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="black" />
        </svg>
        {/* WiFi */}
        <svg width="17" height="13" viewBox="0 0 17 13" fill="none">
          <path d="M8.5 2.4C10.7 2.4 12.7 3.3 14.1 4.8L15.5 3.4C13.7 1.5 11.2 0.4 8.5 0.4C5.8 0.4 3.3 1.5 1.5 3.4L2.9 4.8C4.3 3.3 6.3 2.4 8.5 2.4ZM8.5 6.4C9.9 6.4 11.1 7 12 7.9L13.4 6.5C12.1 5.2 10.4 4.4 8.5 4.4C6.6 4.4 4.9 5.2 3.6 6.5L5 7.9C5.9 7 7.1 6.4 8.5 6.4ZM8.5 10.4C9.1 10.4 9.7 10.6 10.1 11L8.5 12.6L6.9 11C7.3 10.6 7.9 10.4 8.5 10.4Z" fill="black" />
        </svg>
        {/* Battery */}
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
          <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="black" strokeOpacity="0.35" />
          <rect x="2" y="2" width="19" height="9" rx="2" fill="black" />
          <path d="M24 5V9C25.1 8.5 25.1 5.5 24 5Z" fill="black" fillOpacity="0.4" />
        </svg>
      </div>
    </div>
  );
}

function AiChatBubble({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="flex items-start gap-2">
      <img src={robotImg} alt="AI" className="w-[52px] h-[52px] shrink-0" />
      <div className="bg-white rounded-tl-[30px] rounded-tr-[30px] rounded-br-[30px] px-[25px] py-3 max-w-[210px]">
        {lines.map((line, i) => (
          <p key={i} className="text-[#333] text-base leading-[26px]">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

function UserChatBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <div className="bg-[#738EDE] rounded-tl-[30px] rounded-tr-[30px] rounded-bl-[30px] px-6 py-[13px] max-w-[230px]">
        <p className="text-white text-base leading-[26px]">{text}</p>
      </div>
    </div>
  );
}

function SourceCard({ label, url }: { label: string; url: string }) {
  return (
    <div className="ml-[60px] bg-white border border-[#4765BF] rounded-[30px] shadow-[0px_4px_10px_0px_rgba(53,57,250,0.2)] px-6 py-[10px] max-w-[260px] flex flex-col items-center gap-[15px]">
      <div className="flex items-center gap-[10px]">
        <span className="text-[#4765BF] text-base leading-[26px] text-center">
          {label}
        </span>
        <img src={clickSvg} alt="" className="w-4 h-3 rotate-180" />
      </div>
      <div className="w-full h-px bg-[#4765BF]/20" />
      <a
        href={`https://${url}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#4765BF] text-base underline text-center"
      >
        {url}
      </a>
    </div>
  );
}

export default function ChatBot() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { type: "user", text }]);
    setInput("");
  };

  return (
    <div className="relative w-[375px] h-[812px] mx-auto overflow-hidden font-['Inter','Noto_Sans_JP','Noto_Sans_SC',sans-serif]">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#E1F1FF] to-[#DFDCFF]" />

      {/* Content */}
      <div className="relative flex flex-col h-full">
        <StatusBar />

        {/* Title */}
        <div className="flex items-center justify-center gap-[15px] px-[68px] py-[21px]">
          <img src={logoImg} alt="Logo" className="w-[60px] h-[48px] object-cover" />
          <span className="text-[#4765BF] text-[22px]">智能客服</span>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-[33px] flex flex-col gap-5">
          {messages.map((msg, i) => (
            <div key={i} className="flex flex-col gap-5">
              {msg.type === "ai" ? (
                <AiChatBubble text={msg.text} />
              ) : (
                <UserChatBubble text={msg.text} />
              )}
              {msg.source && (
                <SourceCard label={msg.source.label} url={msg.source.url} />
              )}
            </div>
          ))}
        </div>

        {/* Input Bar */}
        <div className="flex items-center gap-[15px] px-[33px] py-4">
          <div className="flex-1 bg-white rounded-[30px] h-[52px] flex items-center px-6 has-[:focus]:border-[6px] has-[:focus]:border-green-500 box-border">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="請輸入問題"
              className="w-full bg-transparent outline-none text-base text-[#333] placeholder:text-[#A5A5A5]"
            />
          </div>
          <button onClick={handleSend} className="w-[52px] h-[52px] shrink-0 cursor-pointer bg-transparent border-none p-0">
            <img src={sendButtonSvg} alt="Send" className="w-full h-full" />
          </button>
        </div>
      </div>
    </div>
  );
}
