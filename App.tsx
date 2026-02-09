
import React, { useState, useCallback, useEffect } from 'react';
import { Layout } from './components/Layout';
import { SearchSection } from './components/SearchSection';
import { InfoDisplay } from './components/InfoDisplay';
import { AircraftData, LoadingStatus } from './types';
import { fetchAircraftInfo, generateAircraftImage } from './services/geminiService';

const App: React.FC = () => {
  const [data, setData] = useState<AircraftData | null>(null);
  const [status, setStatus] = useState<LoadingStatus>(LoadingStatus.IDLE);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [needKey, setNeedKey] = useState(false);

  const checkAndHandleKey = async () => {
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      setNeedKey(true);
      return false;
    }
    setNeedKey(false);
    return true;
  };

  const handleOpenKeyDialog = async () => {
    await (window as any).aistudio.openSelectKey();
    setNeedKey(false);
    // After selection, the user needs to trigger search again or we can retry
  };

  const handleSearch = useCallback(async (model: string) => {
    setStatus(LoadingStatus.LOADING);
    setErrorMsg(null);
    setData(null);
    
    try {
      // 1. Fetch Text Info
      const aircraftData = await fetchAircraftInfo(model);
      setData(aircraftData);
      setStatus(LoadingStatus.SUCCESS);
      
      // Scroll to result immediately
      window.scrollTo({ top: 300, behavior: 'smooth' });

      // 2. Fetch Image in background
      try {
        const imageUrl = await generateAircraftImage(model);
        setData(prev => prev ? ({ ...prev, imageUrl }) : null);
      } catch (imgError: any) {
        console.warn("Failed to generate image:", imgError);
        // If image fails with 403, we might want to flag it, but let's keep the text
        if (imgError.message?.includes("403") || imgError.message?.includes("permission")) {
          setNeedKey(true);
        }
      }
      
    } catch (error: any) {
      console.error(error);
      const isPermissionError = error.message?.includes("403") || error.message?.includes("permission") || JSON.stringify(error).includes("PERMISSION_DENIED");
      
      if (isPermissionError) {
        setNeedKey(true);
        setErrorMsg('目前的 API Key 權限不足，請選擇具備權限的計費專案金鑰。');
      } else {
        setErrorMsg('抱歉，無法獲取該型號的資料。請確認型號是否正確並重試。');
      }
      setStatus(LoadingStatus.ERROR);
    }
  }, []);

  return (
    <Layout>
      <SearchSection onSearch={handleSearch} isLoading={status === LoadingStatus.LOADING} />
      
      {needKey && (
        <div className="container mx-auto px-4 py-8">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 max-w-2xl mx-auto text-center shadow-sm">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v2m0-2h2m-2 0H10m4-11a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-amber-900 mb-2">需要授權 API 金鑰</h3>
            <p className="text-amber-800 mb-4">
              要使用完整的功能（包含高精度模型與影片生成），系統需要您選擇一個已啟用計費的 Google Cloud 專案金鑰。
            </p>
            <div className="text-sm text-amber-700 mb-6 space-y-2">
              <p>1. 確保您的專案已開啟計費功能</p>
              <p>2. 點擊下方按鈕選擇金鑰</p>
              <a 
                href="https://ai.google.dev/gemini-api/docs/billing" 
                target="_blank" 
                rel="noreferrer"
                className="text-blue-600 underline font-medium block"
              >
                查看計費說明文件
              </a>
            </div>
            <button 
              onClick={handleOpenKeyDialog}
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-md"
            >
              選擇金鑰並繼續
            </button>
          </div>
        </div>
      )}

      {status === LoadingStatus.IDLE && !data && !needKey && (
        <div className="container mx-auto px-4 py-24 text-center">
          <div className="max-w-md mx-auto opacity-50">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto mb-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
            </svg>
            <p className="text-xl">請在上方搜尋框輸入飛機型號開始探索</p>
            <p className="text-sm mt-4">現在支援 AI 影像與飛行影片生成！</p>
          </div>
        </div>
      )}

      {status === LoadingStatus.ERROR && !needKey && (
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl max-w-lg mx-auto shadow-sm">
            <p className="font-bold mb-1">發生錯誤</p>
            <p className="text-sm">{errorMsg}</p>
          </div>
        </div>
      )}

      {status === LoadingStatus.LOADING && (
        <div className="container mx-auto px-4 py-24 flex flex-col items-center">
          <div className="relative">
             <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-100 border-t-blue-600"></div>
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <svg className="h-6 w-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                   <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
             </div>
          </div>
          <p className="mt-6 text-slate-500 font-medium animate-pulse">
            AI 正在從航太資料庫檢索資訊...
          </p>
        </div>
      )}

      {data && !needKey && (
        <InfoDisplay data={data} />
      )}
    </Layout>
  );
};

export default App;
