import React, { useRef, useState, useMemo } from 'react';
import { toPng } from 'html-to-image';
import {
  Play,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  RefreshCcw,
  BarChart3,
  Award,
  Briefcase,
  BrainCircuit,
  Lightbulb,
  Info,
  Download,
} from 'lucide-react';

const TYPES_INFO = {
  R: {
    id: 'R',
    name: '實作型 (Realistic)',
    color: 'bg-red-500',
    barColor: 'bg-red-400',
    textColor: 'text-red-700',
    bgLight: 'bg-red-50',
    borderColor: 'border-red-200',
    desc: '喜歡動手做、操作機械、工具或動植物。傾向具體、實際的任務。個性通常直率、務實、重視具體成果。',
    careers: ['機械工程師', '電子技工', '建築師', '廚師', '農夫', '飛行員', '土木工程師'],
  },
  I: {
    id: 'I',
    name: '研究型 (Investigative)',
    color: 'bg-orange-500',
    barColor: 'bg-orange-400',
    textColor: 'text-orange-700',
    bgLight: 'bg-orange-50',
    borderColor: 'border-orange-200',
    desc: '喜歡觀察、學習、分析、評估和解決問題。重視科學和邏輯。個性通常獨立、好奇心強、具分析與批判能力。',
    careers: ['科學家', '軟體工程師', '醫師', '藥師', '研究員', '數據分析師', '大學教授'],
  },
  A: {
    id: 'A',
    name: '藝術型 (Artistic)',
    color: 'bg-amber-500',
    barColor: 'bg-amber-400',
    textColor: 'text-amber-700',
    bgLight: 'bg-amber-50',
    borderColor: 'border-amber-200',
    desc: '喜歡發揮想像力與創造力，從事藝術、寫作、表演等非結構化的活動。個性通常直覺、具創造力、情感豐富。',
    careers: ['平面設計師', '作家', '音樂家', '演員', '導演', '攝影師', '室內設計師'],
  },
  S: {
    id: 'S',
    name: '社交型 (Social)',
    color: 'bg-emerald-500',
    barColor: 'bg-emerald-400',
    textColor: 'text-emerald-700',
    bgLight: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    desc: '喜歡與人互動，樂於助人、教導、培訓或治療他人。重視人際關係。個性通常友善、具同理心、善於溝通。',
    careers: ['教師', '社會工作者', '護理師', '心理諮商師', '人資專員', '神職人員', '物理治療師'],
  },
  E: {
    id: 'E',
    name: '企業型 (Enterprising)',
    color: 'bg-blue-500',
    barColor: 'bg-blue-400',
    textColor: 'text-blue-700',
    bgLight: 'bg-blue-50',
    borderColor: 'border-blue-200',
    desc: '喜歡領導、影響、說服他人，以達成組織目標或獲得經濟利益。個性通常自信、外向、具企圖心與冒險精神。',
    careers: ['企業家', '業務經理', '律師', '行銷總監', '政治家', '專案經理', '採購主管'],
  },
  C: {
    id: 'C',
    name: '事務型 (Conventional)',
    color: 'bg-purple-500',
    barColor: 'bg-purple-400',
    textColor: 'text-purple-700',
    bgLight: 'bg-purple-50',
    borderColor: 'border-purple-200',
    desc: '喜歡處理細節、數據，從事有系統、有條理的工作。重視效率與精確。個性通常謹慎、負責、守規矩、重秩序。',
    careers: ['會計師', '行政助理', '圖書管理員', '財務分析師', '秘書', '資料輸入員', '銀行員'],
  },
};

const RAW_QUESTIONS = [
  { type: 'R', text: '我喜歡操作機器或設備。' },
  { type: 'R', text: '我喜歡親自動手修理壞掉的物品。' },
  { type: 'R', text: '我喜歡在戶外工作或活動。' },
  { type: 'R', text: '我擅長使用各種手工具（如螺絲起子、鉗子）。' },
  { type: 'R', text: '我喜歡組裝模型或家具。' },
  { type: 'R', text: '我對汽車、引擎或機械的運作原理感興趣。' },
  { type: 'R', text: '我喜歡照顧動物或種植植物。' },
  { type: 'R', text: '我喜歡進行體力勞動或運動。' },
  { type: 'R', text: '我擅長解決具體、實務上的問題。' },
  { type: 'R', text: '我喜歡閱讀機械、科技或戶外相關的雜誌。' },
  { type: 'R', text: '我對建築或木工有興趣。' },
  { type: 'R', text: '我喜歡親手製作手工藝品。' },
  { type: 'R', text: '我更喜歡看到自己努力的實體成果。' },
  { type: 'R', text: '我擅長操作各種類型的電子設備。' },
  { type: 'R', text: '我不介意工作時會弄髒雙手。' },
  { type: 'R', text: '我喜歡駕駛交通工具。' },
  { type: 'R', text: '我傾向透過實作來學習，而不是只聽別人說。' },
  { type: 'I', text: '我喜歡解決複雜的數學或邏輯問題。' },
  { type: 'I', text: '我喜歡進行科學實驗或研究。' },
  { type: 'I', text: '我對探索自然界或宇宙的奧秘感興趣。' },
  { type: 'I', text: '我喜歡閱讀科學、學術或技術文章。' },
  { type: 'I', text: '我擅長分析數據並找出其中的規律。' },
  { type: 'I', text: '我喜歡探究事物背後的原理和原因。' },
  { type: 'I', text: '我享受思考抽象概念或理論。' },
  { type: 'I', text: '遇到問題時，我會先查資料並進行客觀分析。' },
  { type: 'I', text: '我喜歡參加智力挑戰或腦力激盪。' },
  { type: 'I', text: '我擅長使用顯微鏡、量杯或其他實驗器材。' },
  { type: 'I', text: '我對程式設計或軟體開發感興趣。' },
  { type: 'I', text: '我喜歡研究歷史、社會或心理學現象。' },
  { type: 'I', text: '我能長時間專注於閱讀或鑽研某一專業領域。' },
  { type: 'I', text: '比起與人交際，我更喜歡獨立思考和研究。' },
  { type: 'I', text: '我喜歡批判性地思考，不會輕易相信未經驗證的說法。' },
  { type: 'I', text: '我喜歡設計實驗來驗證自己的假設。' },
  { type: 'I', text: '我對新科技與未來的發展趨勢充滿好奇。' },
  { type: 'A', text: '我喜歡畫畫、素描或進行視覺設計。' },
  { type: 'A', text: '我喜歡寫作，如寫詩、小說或散文。' },
  { type: 'A', text: '我喜歡演奏樂器或唱歌。' },
  { type: 'A', text: '我喜歡參加戲劇表演或舞台劇。' },
  { type: 'A', text: '我對攝影或影像製作有濃厚的興趣。' },
  { type: 'A', text: '我重視生活環境的佈置與美感。' },
  { type: 'A', text: '我喜歡表達自己的創意和獨特的想法。' },
  { type: 'A', text: '我經常參觀美術館、展覽或聽音樂會。' },
  { type: 'A', text: '我不喜歡受傳統規則的束縛，喜歡自由發揮。' },
  { type: 'A', text: '我擅長設計服裝、飾品或室內空間。' },
  { type: 'A', text: '我對舞蹈或肢體表達感興趣。' },
  { type: 'A', text: '我喜歡從大自然或生活中尋找創作靈感。' },
  { type: 'A', text: '我認為工作必須要有讓我發揮想像力的空間。' },
  { type: 'A', text: '我經常被別人評價為富有創意或藝術氣息。' },
  { type: 'A', text: '我會透過藝術創作來表達自己的情緒。' },
  { type: 'A', text: '我喜歡欣賞不同文化與風格的藝術作品。' },
  { type: 'A', text: '我喜歡即興創作，不喜歡按部就班。' },
  { type: 'S', text: '我喜歡幫助別人解決困難或煩惱。' },
  { type: 'S', text: '我喜歡教導別人新知識或技能。' },
  { type: 'S', text: '我經常參與志願服務或公益活動。' },
  { type: 'S', text: '我善於傾聽他人的心事，並給予安慰。' },
  { type: 'S', text: '我喜歡與團隊成員合作完成任務。' },
  { type: 'S', text: '我關心社會弱勢群體並希望能提供幫助。' },
  { type: 'S', text: '我很容易結交新朋友並與人建立良好關係。' },
  { type: 'S', text: '我擅長調解人際衝突或化解糾紛。' },
  { type: 'S', text: '我對心理學或人類行為感興趣。' },
  { type: 'S', text: '我喜歡照顧老人、小孩或病人。' },
  { type: 'S', text: '我能夠體察他人的情緒並展現同理心。' },
  { type: 'S', text: '我喜歡在團體中擔任協調者或照顧者的角色。' },
  { type: 'S', text: '我覺得與人交流比與機器或數據工作更有趣。' },
  { type: 'S', text: '我熱衷於帶領康樂活動或團康遊戲。' },
  { type: 'S', text: '別人經常會來找我尋求建議或支持。' },
  { type: 'S', text: '我相信透過教育或輔導可以改變一個人。' },
  { type: 'S', text: '我非常重視團隊的和諧與氣氛。' },
  { type: 'E', text: '我喜歡領導團隊或負責專案。' },
  { type: 'E', text: '我擅長說服他人接受我的觀點或提議。' },
  { type: 'E', text: '我對推銷產品或服務很有一套。' },
  { type: 'E', text: '我對創業、企劃或經營生意充滿熱情。' },
  { type: 'E', text: '我喜歡在團體中擔任主席或主持會議。' },
  { type: 'E', text: '我不害怕在眾人面前發表演說。' },
  { type: 'E', text: '我喜歡競爭，並渴望獲得成功與地位。' },
  { type: 'E', text: '我擅長規劃策略以達成組織的目標。' },
  { type: 'E', text: '我願意承擔風險以獲取更大的利益。' },
  { type: 'E', text: '我對商業、經濟或政治趨勢感興趣。' },
  { type: 'E', text: '我擅長與人談判和交涉。' },
  { type: 'E', text: '我渴望在職業生涯中擁有決策權和影響力。' },
  { type: 'E', text: '我喜歡結交有影響力的人士並建立人脈。' },
  { type: 'E', text: '我能夠快速做出決策並承擔責任。' },
  { type: 'E', text: '我會主動尋找並把握各種賺錢的機會。' },
  { type: 'E', text: '我喜歡設定具體的目標並積極去實現它們。' },
  { type: 'C', text: '我喜歡將檔案、資料或物品整理得井然有序。' },
  { type: 'C', text: '我擅長處理會計、簿記或財務報表。' },
  { type: 'C', text: '我做事仔細，會反覆檢查以確保沒有錯誤。' },
  { type: 'C', text: '我喜歡遵循明確的標準作業流程(SOP)來做事。' },
  { type: 'C', text: '我熟練於操作各種辦公室軟體與文書處理。' },
  { type: 'C', text: '我對資料輸入或記錄保持等工作很有耐心。' },
  { type: 'C', text: '我喜歡在結構化、規律且穩定的環境中工作。' },
  { type: 'C', text: '我能夠長時間處理大量的行政細節。' },
  { type: 'C', text: '我重視效率，喜歡按部就班地完成任務。' },
  { type: 'C', text: '我對數字很敏感，喜歡處理數據統計。' },
  { type: 'C', text: '我不喜歡太多不確定性，偏好有明確指示的任務。' },
  { type: 'C', text: '我會把計畫或行程安排得清清楚楚。' },
  { type: 'C', text: '我覺得分類、編排目錄是一件有趣的事。' },
  { type: 'C', text: '我傾向於遵守規則與制度，不喜歡打破常規。' },
  { type: 'C', text: '我具備良好的時間管理能力，總能準時完成工作。' },
  { type: 'C', text: '我的辦公桌或書桌通常都保持得很乾淨整齊。' },
];

const QUESTIONS = RAW_QUESTIONS.map((q) => ({ sort: Math.random(), value: q }))
  .sort((a, b) => a.sort - b.sort)
  .map((obj, index) => ({ id: index, type: obj.value.type, text: obj.value.text }));

export default function HollandCareerTest() {
  const [step, setStep] = useState('welcome');
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState(new Set());
  const [isDownloading, setIsDownloading] = useState(false);
  const resultCaptureRef = useRef(null);

  const QUESTIONS_PER_PAGE = 10;
  const totalPages = Math.ceil(QUESTIONS.length / QUESTIONS_PER_PAGE);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const toggleAnswer = (id) => {
    setSelectedAnswers((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1);
      scrollToTop();
    } else {
      setStep('result');
      scrollToTop();
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
      scrollToTop();
    }
  };

  const results = useMemo(() => {
    if (step !== 'result') {
      return null;
    }

    const scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    selectedAnswers.forEach((id) => {
      const q = QUESTIONS.find((question) => question.id === id);
      if (q) {
        scores[q.type] += 1;
      }
    });

    const sortedTypes = Object.entries(scores)
      .sort((a, b) => b[1] - a[1])
      .map(([type, score]) => ({ type, score, info: TYPES_INFO[type] }));

    const top3 = sortedTypes.slice(0, 3);
    const code = top3.map((t) => t.type).join('');

    return { scores, sortedTypes, top3, code };
  }, [step, selectedAnswers]);

  const resetTest = () => {
    setStep('welcome');
    setCurrentPage(0);
    setSelectedAnswers(new Set());
    scrollToTop();
  };

  const downloadResultImage = async () => {
    if (!resultCaptureRef.current || isDownloading) {
      return;
    }

    setIsDownloading(true);
    try {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      const dataUrl = await toPng(resultCaptureRef.current, {
        cacheBust: true,
        pixelRatio: Math.max(3, window.devicePixelRatio || 1),
        backgroundColor: '#f8fafc',
      });

      const link = document.createElement('a');
      link.download = `holland-career-test-${results.code}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Failed to generate result screenshot:', error);
      window.alert('截圖下載失敗，請稍後再試。');
    } finally {
      setIsDownloading(false);
    }
  };

  if (step === 'welcome') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-800">
        <div className="max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-indigo-600 p-8 text-center text-white">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full">
                <BrainCircuit size={48} className="text-indigo-100" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-2">霍爾蘭職業代碼測驗</h1>
            <p className="text-indigo-100 text-lg">Holland Code (RIASEC Career Test)</p>
          </div>

          <div className="p-8">
            <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
              <p>
                歡迎進行霍爾蘭職業測試！這個評估將幫助您了解自己的人格特質，並發掘最適合您的潛在職涯方向。
              </p>
              <div className="bg-indigo-50 p-5 rounded-2xl border border-indigo-100">
                <h3 className="font-semibold text-indigo-900 mb-2 flex items-center">
                  <Info size={20} className="mr-2" /> 測驗須知
                </h3>
                <ul className="list-disc list-inside space-y-2 text-indigo-800/80">
                  <li>
                    本測驗共 <strong>100 題</strong>，分為 10 頁進行。
                  </li>
                  <li>
                    請直覺作答，點擊您 <strong>喜歡、擅長或認同</strong> 的描述。
                  </li>
                  <li>如果不喜歡或不擅長，請直接略過不選。</li>
                  <li>大約需要 5-10 分鐘完成。</li>
                </ul>
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <button
                onClick={() => {
                  setStep('test');
                  scrollToTop();
                }}
                className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-300 bg-indigo-600 font-pj rounded-xl hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30 active:scale-95"
              >
                開始測驗
                <Play size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'test') {
    const currentQuestions = QUESTIONS.slice(
      currentPage * QUESTIONS_PER_PAGE,
      (currentPage + 1) * QUESTIONS_PER_PAGE,
    );
    const progress = ((currentPage + 1) / totalPages) * 100;

    return (
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 sticky top-4 z-10 border border-slate-100">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">職涯性向評估</h2>
                <p className="text-slate-500 mt-1">
                  請點選您認為 <span className="font-semibold text-indigo-600">符合自己</span> 的敘述
                </p>
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold text-indigo-600">{currentPage + 1}</span>
                <span className="text-slate-400 font-medium"> / {totalPages}</span>
              </div>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            {currentQuestions.map((q) => {
              const isSelected = selectedAnswers.has(q.id);
              return (
                <div
                  key={q.id}
                  onClick={() => toggleAnswer(q.id)}
                  className={`
                    group relative flex items-center p-5 rounded-2xl cursor-pointer transition-all duration-200 border-2
                    ${
                      isSelected
                        ? 'bg-indigo-50 border-indigo-500 shadow-md shadow-indigo-100'
                        : 'bg-white border-transparent shadow-sm hover:shadow-md hover:border-indigo-200'
                    }
                  `}
                >
                  <div
                    className={`
                    flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center mr-4 transition-colors
                    ${
                      isSelected
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'border-slate-300 text-transparent group-hover:border-indigo-400'
                    }
                  `}
                  >
                    <CheckCircle2 size={18} strokeWidth={isSelected ? 3 : 2} />
                  </div>
                  <span
                    className={`text-lg transition-colors ${
                      isSelected ? 'text-indigo-900 font-medium' : 'text-slate-700'
                    }`}
                  >
                    {q.text}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              className={`flex items-center px-6 py-3 rounded-xl font-medium transition-all
                ${
                  currentPage === 0
                    ? 'text-slate-300 cursor-not-allowed bg-slate-50'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-indigo-600'
                }`}
            >
              <ChevronLeft size={20} className="mr-1" /> 上一頁
            </button>

            <button
              onClick={nextPage}
              className="flex items-center px-8 py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all active:scale-95"
            >
              {currentPage === totalPages - 1 ? '觀看結果' : '下一頁'}
              {currentPage === totalPages - 1 ? (
                <BarChart3 size={20} className="ml-2" />
              ) : (
                <ChevronRight size={20} className="ml-1" />
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 font-sans text-slate-800">
      <div ref={resultCaptureRef} className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4 animate-fade-in-up">
          <h1 className="text-4xl font-extrabold text-slate-900">您的職業代碼分析結果</h1>
          <p className="text-lg text-slate-600">基於您的選擇，以下是您的潛力分析與職涯建議</p>
        </div>

        <div
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 animate-fade-in-up"
          style={{ animationDelay: '0.1s' }}
        >
          <div className="bg-indigo-900 p-8 text-center relative overflow-hidden">
            <div
              className="absolute top-0 left-0 w-full h-full opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 15% 25%, rgba(255,255,255,0.35), transparent 35%), radial-gradient(circle at 80% 30%, rgba(255,255,255,0.22), transparent 28%), linear-gradient(140deg, rgba(255,255,255,0.12), rgba(255,255,255,0))',
              }}
            ></div>
            <h2 className="text-indigo-100 text-lg font-medium tracking-widest mb-2 relative z-10">
              你的核心霍爾蘭代碼
            </h2>
            <div className="flex justify-center items-center gap-4 relative z-10">
              {results.top3.map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center text-4xl sm:text-5xl font-black text-white shadow-lg ${item.info.color} border-4 border-white/20 transform hover:scale-105 transition-transform`}
                  >
                    {item.type}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 inline-flex items-center px-4 py-2 rounded-full bg-white/10 text-white backdrop-blur-sm border border-white/20">
              <Award size={18} className="mr-2 text-yellow-300" />
              <span className="font-semibold tracking-wider">{results.code} 型人格</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            className="md:col-span-1 bg-white rounded-3xl shadow-md p-6 border border-slate-100 flex flex-col animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            <h3 className="text-xl font-bold mb-6 flex items-center text-slate-800">
              <BarChart3 className="mr-2 text-indigo-500" /> 性向得分分佈
            </h3>
            <div className="flex-1 flex flex-col justify-between space-y-4">
              {results.sortedTypes.map((item) => {
                const maxPossible = 17;
                const percentage = Math.max(5, (item.score / maxPossible) * 100);
                return (
                  <div key={item.type} className="w-full">
                    <div className="flex justify-between text-sm font-semibold mb-1">
                      <span className={item.info.textColor}>
                        {item.info.name.split(' ')[0]} ({item.type})
                      </span>
                      <span className="text-slate-500">{item.score} 分</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full ${item.info.barColor} transition-all duration-1000 ease-out`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-2 space-y-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-2xl font-bold flex items-center text-slate-800 px-2">
              <Lightbulb className="mr-2 text-yellow-500" /> 核心優勢與職業推薦
            </h3>

            {results.top3.map((item, index) => (
              <div
                key={item.type}
                className={`bg-white rounded-2xl p-6 shadow-sm border-l-8 ${item.info.borderColor} ${item.info.bgLight} transition-all hover:shadow-md`}
              >
                <div className="flex items-center mb-3">
                  <span
                    className={`w-8 h-8 rounded-full ${item.info.color} text-white flex items-center justify-center font-bold mr-3 shadow-sm`}
                  >
                    {index + 1}
                  </span>
                  <h4 className={`text-xl font-bold ${item.info.textColor}`}>{item.info.name}</h4>
                </div>

                <p className="text-slate-700 leading-relaxed mb-5">{item.info.desc}</p>

                <div className="pt-4 border-t border-slate-200/60">
                  <h5 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center">
                    <Briefcase size={16} className="mr-1" /> 適合職業群
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {item.info.careers.map((career) => (
                      <span
                        key={career}
                        className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 shadow-sm"
                      >
                        {career}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center pb-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={resetTest}
            className="flex items-center px-8 py-4 bg-white border-2 border-slate-200 text-slate-600 rounded-xl font-bold hover:border-indigo-500 hover:text-indigo-600 hover:shadow-lg transition-all active:scale-95"
          >
            <RefreshCcw size={20} className="mr-2" />
            重新進行測驗
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto -mt-4 pb-12 flex justify-center animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
        <button
          onClick={downloadResultImage}
          disabled={isDownloading}
          className={`flex items-center px-8 py-4 rounded-xl font-bold text-white transition-all active:scale-95 ${
            isDownloading
              ? 'bg-indigo-300 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200'
          }`}
        >
          <Download size={20} className="mr-2" />
          {isDownloading ? '產生中...' : '下載測驗結果 PNG'}
        </button>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `,
        }}
      />
    </div>
  );
}
