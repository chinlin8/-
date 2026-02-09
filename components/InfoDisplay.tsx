
import React from 'react';
import { AircraftData } from '../types';
import { VideoGenerator } from './VideoGenerator';

interface InfoDisplayProps {
  data: AircraftData;
}

export const InfoDisplay: React.FC<InfoDisplayProps> = ({ data }) => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl animate-fade-in">
      {/* Media Gallery Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-200 shadow-xl group">
          {data.imageUrl ? (
            <img 
              src={data.imageUrl} 
              alt={data.modelName} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center flex-col text-slate-400">
              <div className="animate-pulse bg-slate-300 w-full h-full absolute inset-0"></div>
              <p className="relative z-10">影像生成中...</p>
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
            <span className="text-white text-xs font-semibold uppercase tracking-wider bg-blue-600 px-2 py-0.5 rounded mr-2">AI 生成示意圖</span>
            <span className="text-slate-200 text-xs">{data.modelName}</span>
          </div>
        </div>

        <VideoGenerator modelName={data.modelName} />
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Column: General Info & Stats */}
        <div className="md:w-1/3 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100">
            <h2 className="text-3xl font-bold text-slate-800">{data.modelName}</h2>
            <p className="text-blue-600 font-semibold mb-4">{data.manufacturer} · {data.type}</p>
            <p className="text-slate-600 leading-relaxed">{data.shortDescription}</p>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11 4a1 1 0 10-2 0v4a1 1 0 102 0V7zm-3 1a1 1 0 10-2 0v3a1 1 0 102 0V8zM8 9a1 1 0 00-2 0v2a1 1 0 102 0V9z" clipRule="evenodd" />
              </svg>
              性能規格
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800 p-3 rounded-lg">
                <span className="text-slate-400 text-xs block">航程</span>
                <span className="font-medium text-sm">{data.specifications.range}</span>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg">
                <span className="text-slate-400 text-xs block">巡航速度</span>
                <span className="font-medium text-sm">{data.specifications.cruiseSpeed}</span>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg">
                <span className="text-slate-400 text-xs block">載客量 / 容量</span>
                <span className="font-medium text-sm">{data.specifications.capacity}</span>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg">
                <span className="text-slate-400 text-xs block">翼展</span>
                <span className="font-medium text-sm">{data.specifications.wingspan}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Features & Recognition */}
        <div className="md:w-2/3 space-y-8">
          {/* Key Features */}
          <section>
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
              <div className="bg-blue-100 p-2 rounded-lg mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              主要特色
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {data.keyFeatures.map((feature, idx) => (
                <div key={idx} className="bg-white border border-slate-200 p-4 rounded-xl flex items-start space-x-3 shadow-sm">
                  <span className="bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center flex-shrink-0 mt-0.5">{idx + 1}</span>
                  <span className="text-slate-700">{feature}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Visual Recognition */}
          <section className="bg-blue-50 p-8 rounded-2xl border border-blue-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 16.5c0 .38-.21.71-.53.88l-7.97 4.13a1.006 1.006 0 01-.94 0l-7.97-4.13c-.32-.17-.53-.5-.53-.88v-9c0-.38.21-.71.53-.88l7.97-4.13a1.006 1.006 0 01.94 0l7.97 4.13c.32.17.53.5.53.88v9z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              外觀辨識技巧
            </h3>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row border-b border-blue-200 pb-4">
                <div className="w-full sm:w-24 font-bold text-blue-700 mb-1 sm:mb-0 shrink-0">機翼</div>
                <div className="flex-1 text-slate-700">{data.identificationTips.wings}</div>
              </div>
              <div className="flex flex-col sm:flex-row border-b border-blue-200 pb-4">
                <div className="w-full sm:w-24 font-bold text-blue-700 mb-1 sm:mb-0 shrink-0">引擎</div>
                <div className="flex-1 text-slate-700">{data.identificationTips.engines}</div>
              </div>
              <div className="flex flex-col sm:flex-row border-b border-blue-200 pb-4">
                <div className="w-full sm:w-24 font-bold text-blue-700 mb-1 sm:mb-0 shrink-0">機尾</div>
                <div className="flex-1 text-slate-700">{data.identificationTips.tail}</div>
              </div>
              <div className="flex flex-col sm:flex-row border-b border-blue-200 pb-4">
                <div className="w-full sm:w-24 font-bold text-blue-700 mb-1 sm:mb-0 shrink-0">機身</div>
                <div className="flex-1 text-slate-700">{data.identificationTips.fuselage}</div>
              </div>
              <div className="flex flex-col sm:flex-row">
                <div className="w-full sm:w-24 font-bold text-blue-700 mb-1 sm:mb-0 shrink-0">其他</div>
                <div className="flex-1 text-slate-700">{data.identificationTips.other}</div>
              </div>
            </div>
          </section>

          {/* Context & Facts */}
          <div className="grid sm:grid-cols-2 gap-8">
            <section>
              <h3 className="text-lg font-bold text-slate-800 mb-3 underline decoration-blue-500 decoration-2 underline-offset-4">歷史背景</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {data.historicalContext}
              </p>
            </section>
            <section>
              <h3 className="text-lg font-bold text-slate-800 mb-3 underline decoration-blue-500 decoration-2 underline-offset-4">有趣小知識</h3>
              <ul className="list-disc list-inside text-slate-600 text-sm space-y-2">
                {data.funFacts.map((fact, idx) => (
                  <li key={idx} className="leading-tight">{fact}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
