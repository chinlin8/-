
import React, { useState, useEffect } from 'react';
import { startVideoGeneration, pollVideoStatus, fetchVideoContent } from '../services/geminiService';

interface VideoGeneratorProps {
  modelName: string;
}

export const VideoGenerator: React.FC<VideoGeneratorProps> = ({ modelName }) => {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<'IDLE' | 'NEED_KEY' | 'GENERATING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [progress, setProgress] = useState('');

  const handleGenerate = async () => {
    // Check for API key selection
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      setStatus('NEED_KEY');
      return;
    }

    startGeneration();
  };

  const handleOpenKeyDialog = async () => {
    await (window as any).aistudio.openSelectKey();
    // Proceed assuming success as per rules
    startGeneration();
  };

  const startGeneration = async () => {
    setStatus('GENERATING');
    setProgress('正在初始化影片生成引擎...');
    try {
      let operation = await startVideoGeneration(modelName);
      
      while (!operation.done) {
        setProgress('AI 正在渲染飛行畫面 (約需 1-2 分鐘)...');
        await new Promise(resolve => setTimeout(resolve, 8000));
        operation = await pollVideoStatus(operation);
      }

      const downloadUri = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadUri) {
        setProgress('正在下載影片檔...');
        const url = await fetchVideoContent(downloadUri);
        setVideoUrl(url);
        setStatus('SUCCESS');
      }
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setStatus('NEED_KEY');
      } else {
        setStatus('ERROR');
      }
    }
  };

  if (status === 'IDLE') {
    return (
      <div className="bg-slate-800 rounded-xl aspect-video flex flex-col items-center justify-center p-6 text-center border-2 border-dashed border-slate-700">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <p className="text-slate-400 mb-4">想要看看它飛行的姿態嗎？</p>
        <button 
          onClick={handleGenerate}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors font-semibold"
        >
          生成 AI 飛行影片
        </button>
      </div>
    );
  }

  if (status === 'NEED_KEY') {
    return (
      <div className="bg-slate-800 rounded-xl aspect-video flex flex-col items-center justify-center p-6 text-center">
        <p className="text-white mb-4">影片生成功能需要付費專案 API Key</p>
        <p className="text-slate-400 text-sm mb-6 max-w-xs">
          請選擇一個已啟用計費的 GCP 專案金鑰。詳細說明請參考 
          <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-blue-400 underline ml-1">計費文件</a>。
        </p>
        <button 
          onClick={handleOpenKeyDialog}
          className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-6 py-2 rounded-lg transition-colors font-bold"
        >
          選擇 API 金鑰並生成
        </button>
      </div>
    );
  }

  if (status === 'GENERATING') {
    return (
      <div className="bg-slate-800 rounded-xl aspect-video flex flex-col items-center justify-center p-6 text-center">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-blue-400 font-medium">{progress}</p>
        <p className="text-slate-500 text-xs mt-2 italic">影片製作中，這可能需要一點時間...</p>
      </div>
    );
  }

  if (status === 'ERROR') {
    return (
      <div className="bg-slate-800 rounded-xl aspect-video flex flex-col items-center justify-center p-6 text-center">
        <p className="text-red-400 mb-4">影片生成失敗</p>
        <button onClick={handleGenerate} className="text-blue-400 underline">重試</button>
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden aspect-video bg-black shadow-2xl ring-1 ring-slate-700">
      <video src={videoUrl!} controls autoPlay loop className="w-full h-full object-cover" />
    </div>
  );
};
