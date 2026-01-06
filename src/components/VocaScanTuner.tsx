import React, { useState } from "react";
import { usePitchEngine } from "../hooks/usePitchEngine";

const VocaScanTuner: React.FC = () => {
  const [sessionInfo] = useState(() => {
    const query = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
    return {
      userId: query.get("userId") || "guest_user",
      sessionId: query.get("sessionId") || "direct_access",
    };
  });

  const {
    isRunning, isAnalyzing, isCountingDown, countdown,
    pitch, note, confidence, diagnosis, error, start, stop
  } = usePitchEngine();

  const hubUrl = import.meta.env.DEV ? "http://localhost:5173" : "https://app.voca-nical.com";

  return (
    <div className="min-h-screen bg-voca-bg p-6 flex flex-col items-center justify-center font-sans text-voca-text">
      {/* メインカード */}
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-sm p-8 relative overflow-hidden border border-gray-100">

        <header className="text-center mb-8 mt-4">
          <h1 className="voca-logo text-3xl">VocaScan Tuner V7</h1>
          <p className="text-[10px] text-voca-primary font-bold uppercase tracking-[0.2em] mt-2">
            Unwind. Recharge. Sing.
          </p>
        </header>

        {/* ディスプレイエリア */}
        <div className={`rounded-[2rem] p-10 text-center mb-8 transition-all duration-500 min-h-[260px] flex flex-col justify-center
          ${isRunning ? "bg-voca-bg ring-8 ring-voca-bg/50 scale-105" :
            isCountingDown ? "bg-voca-text shadow-[0_0_40px_rgba(217,119,87,0.2)]" : "bg-voca-bg/30"}`}>

          <div className="text-8xl font-mono font-black tracking-tighter flex items-center justify-center">
            {isCountingDown ? (
              <span key={countdown} className="text-voca-primary animate-[ping_0.5s_ease-in-out_1]">
                {countdown}
              </span>
            ) : (
              <span className={isRunning ? "text-voca-text" : "text-voca-text/20"}>
                {isRunning ? (note || "---") : "---"}
              </span>
            )}
          </div>

          <div className={`text-xl font-bold mt-4 ...`}>
            {isCountingDown ? "READY..." : (isRunning && pitch ? `${pitch.toFixed(1)} Hz` : "WAITING")}
          </div>

          {isRunning && (
            <div className="mt-6 w-full animate-in fade-in duration-700">
              <div className="h-2 bg-gray-200/50 rounded-full overflow-hidden">
                <div className="h-full bg-voca-secondary transition-all duration-300"
                  style={{ width: `${(confidence * 100).toFixed(0)}%` }} />
              </div>
              <p className="text-[9px] text-voca-text/40 mt-2 font-bold uppercase tracking-widest">
                Confidence: {(confidence * 100).toFixed(0)}%
              </p>
            </div>
          )}
        </div>

        {/* 操作ボタン */}
        <div className="space-y-4">
          {!isRunning ? (
            <button
              onClick={start}
              disabled={isCountingDown}
              className={`w-full py-5 rounded-full font-bold text-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-3
                ${isCountingDown
                  ? "bg-voca-text/80 cursor-not-allowed text-voca-primary"
                  : "bg-voca-primary text-white hover:opacity-90"}`}
            >
              {isCountingDown ? `START IN ${countdown}...` : "診断スタート"}
            </button>
          ) : (
            <button
              onClick={stop}
              disabled={isAnalyzing}
              className={`w-full py-5 rounded-full font-bold text-xl text-white transition-all shadow-md
                ${isAnalyzing ? "bg-gray-300 cursor-not-allowed" : "bg-voca-text hover:bg-black active:scale-95"}`}
            >
              {isAnalyzing ? "解析中…" : "停止して解析"}
            </button>
          )}
        </div>

        {/* 診断結果表示 */}
        <div className="mt-8 pt-4">
          {error && <div className="p-4 bg-red-50 rounded-2xl border border-red-100 text-center text-red-500 font-bold text-sm">{error}</div>}

          {diagnosis && !error && !isAnalyzing && (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-500 text-center">
              <div className="p-6 bg-gradient-to-br from-voca-secondary to-voca-secondary/80 rounded-[2rem] text-white shadow-sm">
                <p className="text-[10px] font-bold opacity-70 tracking-widest uppercase">Total Score</p>
                <div className="text-6xl font-black tracking-tighter">{diagnosis.score}</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-voca-bg/50 rounded-2xl border border-voca-bg">
                  <p className="text-[9px] text-voca-text/40 font-bold uppercase">Avg Pitch</p>
                  <p className="text-xl font-black text-voca-text">{diagnosis.pitch.toFixed(1)}Hz</p>
                </div>
                <div className="p-4 bg-voca-bg/50 rounded-2xl border border-voca-bg">
                  <p className="text-[9px] text-voca-text/40 font-bold uppercase">Stability</p>
                  <p className="text-xl font-black text-voca-text">{(diagnosis.stability * 100).toFixed(0)}%</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 text-center border-t border-gray-50 pt-6">
          <a href={hubUrl} className="text-[11px] font-bold text-voca-text/30 hover:text-voca-primary transition-all uppercase tracking-widest">
            ← APPS HUB に戻る
          </a>
        </div>
      </div>
      <p className="mt-8 text-[10px] text-voca-text/20 font-bold uppercase tracking-[0.3em]">© 2026 Voca-nical</p>
    </div>
  );
};

export default VocaScanTuner;