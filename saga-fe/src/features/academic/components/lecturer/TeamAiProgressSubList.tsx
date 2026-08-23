"use client";

import { useState, useEffect } from "react";
import { useTeamAiProgress, useSendTeamAiPrompt } from "@/features/academic/api/useLecturerAcademic";
import { Button } from "@/components/ui/button";
import { Sparkles, Trash2, Send, Bot, Copy, Check } from "lucide-react";
import { toast } from "sonner";

interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export function TeamAiProgressSubList({ teamId }: { teamId: string }) {
  const [inputPrompt, setInputPrompt] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { data: initialReport, isLoading: isInitialLoading } = useTeamAiProgress(teamId);
  const sendAiPromptMutation = useSendTeamAiPrompt();

  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMessages((prev) => {
      if (prev.length > 0) return prev;
      if (initialReport) {
        return [
          {
            id: "msg-welcome",
            sender: "ai",
            text: initialReport,
            timestamp: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
          },
        ];
      }
      if (!isInitialLoading) {
        return [
          {
            id: "msg-welcome",
            sender: "ai",
            text: "Xin chào Thầy/Cô! Em là **Gemini AI Assistant** hỗ trợ giám sát tiến độ dự án. Thầy/Cô hãy nhập yêu cầu hoặc câu hỏi (ví dụ: *'Tổng hợp rủi ro nhóm'*, *'Phân tích đóng góp của từng thành viên'*) bên dưới nhé!",
            timestamp: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
          },
        ];
      }
      return prev;
    });
  }, [initialReport, isInitialLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const prompt = (textToSend || inputPrompt).trim();
    if (!prompt) return;

    const timeStr = new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
    // eslint-disable-next-line react-hooks/purity
    const userMsgId = `user-${Math.random().toString(36).substring(2, 9)}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      sender: "user",
      text: prompt,
      timestamp: timeStr,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt("");

    try {
      const responseText = await sendAiPromptMutation.mutateAsync({
        teamId,
        promptText: prompt,
      });

      const aiMsg: ChatMessage = {
        // eslint-disable-next-line react-hooks/purity
        id: `ai-${Math.random().toString(36).substring(2, 9)}`,
        sender: "ai",
        text: responseText || "Hệ thống AI không phản hồi dữ liệu.",
        timestamp: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      toast.error(apiErr?.response?.data?.message || "Không thể gửi yêu cầu tới AI.");
      const errorMsg: ChatMessage = {
        // eslint-disable-next-line react-hooks/purity
        id: `ai-err-${Math.random().toString(36).substring(2, 9)}`,
        sender: "ai",
        text: "⚠️ Rất tiếc, đã xảy ra lỗi khi gọi AI. Vui lòng thử lại sau.",
        timestamp: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success("Đã sao chép nội dung báo cáo!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const quickPrompts = [
    "📋 Tổng hợp tiến độ công việc Jira & Git Commits nhóm",
    "🚀 Phân tích các Task bị trễ hạn hoặc gặp rủi ro",
    "📊 Tóm tắt sự tích cực đóng góp của từng thành viên",
    "📝 Gợi ý nhận xét & Đánh giá điểm cho Giảng viên",
  ];

  return (
    <div className="space-y-4 pt-1">
      {/* Header Banner */}
      <div className="p-3.5 rounded-2xl bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-white shadow-md flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-purple-300 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold flex items-center gap-2">
              Trợ Lý AI Chat
              <span className="px-2 py-0.5 text-[9px] font-black tracking-wider uppercase bg-purple-500/30 border border-purple-400/40 text-purple-200 rounded-md">
                Interactive AI
              </span>
            </h4>
            <p className="text-[10px] text-purple-200/80">
              Nhập gợi ý / prompt để yêu cầu AI sinh báo cáo tiến độ theo đúng nhu cầu của Giảng viên.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setMessages([]);
            toast.info("Đã làm mới đoạn chat.");
          }}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-all cursor-pointer text-xs flex items-center gap-1"
          title="Làm mới cuộc trò chuyện"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline text-[11px] font-medium">Xóa chat</span>
        </button>
      </div>

      {/* Quick Prompts Chip Carousel */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Gợi ý câu hỏi nhanh:</span>
        <div className="flex flex-wrap gap-1.5">
          {quickPrompts.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSendMessage(q)}
              disabled={sendAiPromptMutation.isPending}
              className="px-2.5 py-1 rounded-xl bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 dark:hover:bg-purple-900/60 border border-purple-200/60 dark:border-purple-800/40 text-purple-700 dark:text-purple-300 text-[11px] font-medium transition-all cursor-pointer disabled:opacity-50 text-left shadow-2xs"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Stream Container */}
      <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-4 space-y-4 max-h-[420px] overflow-y-auto">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.sender === "ai" && (
              <div className="w-7 h-7 rounded-xl bg-purple-600 dark:bg-purple-500 text-white flex items-center justify-center shrink-0 shadow-sm mt-1">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl p-3.5 space-y-2 shadow-2xs ${msg.sender === "user"
                ? "bg-blue-600 text-white rounded-br-xs"
                : "bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-xs"
                }`}
            >
              <div className="flex items-center justify-between gap-4 border-b border-black/5 dark:border-white/5 pb-1.5 text-[10px] opacity-75 font-semibold">
                <span>{msg.sender === "user" ? "Giảng viên" : "Gemini AI Assistant"}</span>
                <span>{msg.timestamp}</span>
              </div>

              <div className="text-xs leading-relaxed whitespace-pre-wrap font-sans">
                {msg.text}
              </div>

              {msg.sender === "ai" && (
                <div className="pt-1.5 flex justify-end border-t border-slate-100 dark:border-slate-900">
                  <button
                    type="button"
                    onClick={() => handleCopy(msg.id, msg.text)}
                    className="px-2 py-1 rounded-lg text-[10px] font-bold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100 dark:bg-slate-800 flex items-center gap-1 transition-all cursor-pointer"
                  >
                    {copiedId === msg.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400">Đã chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Sao chép</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {sendAiPromptMutation.isPending && (
          <div className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-purple-600 dark:bg-purple-500 text-white flex items-center justify-center shrink-0 shadow-sm mt-1 animate-pulse">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl rounded-bl-xs p-3.5 text-xs text-purple-600 dark:text-purple-400 font-medium flex items-center gap-2 shadow-2xs">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-ping" />
              <span>Gemini AI đang phân tích dữ liệu & tổng hợp báo cáo...</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Text Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={inputPrompt}
          onChange={(e) => setInputPrompt(e.target.value)}
          placeholder="Nhập yêu cầu phân tích tiến độ dự án..."
          disabled={sendAiPromptMutation.isPending}
          className="flex-1 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/50 disabled:opacity-50"
        />
        <Button
          type="submit"
          disabled={sendAiPromptMutation.isPending || !inputPrompt.trim()}
          className="h-10 px-4 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Gửi</span>
        </Button>
      </form>
    </div>
  );
}
