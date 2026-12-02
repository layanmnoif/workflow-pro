
import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles, Briefcase, GraduationCap, ArrowRight, CheckCircle2,
  Globe, Moon, Sun, ArrowLeft, LayoutDashboard, Kanban,
  Calculator, FileCheck, Award, Bot, Video, Mic, MicOff,
  VideoOff, PhoneOff, MessageSquare, Plus, Clock, Users,
  Send, AlertTriangle, ShieldCheck, Download, Play, Pause,
  Share2, Settings, Search, Check, RefreshCw, LogIn, Lock,
  Mail, KeyRound, Eye, EyeOff, User, Shield, HelpCircle,
  FileText, CheckCircle, Bell, ArrowUpRight, FolderPlus,
  Trash2, ChevronRight, X
} from 'lucide-react';
import { askGemini } from './services/aiService';

export default function App() {
  const [lang, setLang] = useState('ar');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // شاشات المنظومة: 'login' | '2fa' | 'forgot_password' | 'gateway' | 'business' | 'academic' | 'settings'
  const [activeScreen, setActiveScreen] = useState('login');
  
  // حالة تسجيل الدخول
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [emailInput, setEmailInput] = useState('director@workflowpro.ai');
  const [passwordInput, setPasswordInput] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [otpCode, setOtpCode] = useState(['4', '8', '2', '9', '1', '5']);
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  // تبويبات المسارات
  const [businessTab, setBusinessTab] = useState('overview');
  const [academicTab, setAcademicTab] = useState('overview');

  // نافذة إضافة مشروع جديد
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectTrack, setNewProjectTrack] = useState('business');
  const [newProjectBudget, setNewProjectBudget] = useState('18,500');
  const [newProjectDeadline, setNewProjectDeadline] = useState('2025-06-30');

  // قائمة المشاريع
  const [projectsList, setProjectsList] = useState([
    { id: 1, name: 'منظومة التشخيص الطبي الذكي (Vision AI)', track: 'academic', budget: '$12,400', progress: 75, status: 'نشط' },
    { id: 2, name: 'بوابة الدفع والتسوية الرقمية PayTabs', track: 'business', budget: '$24,500', progress: 90, status: 'مكتمل تقريباً' },
    { id: 3, name: 'تطبيق التوصيل اللوجستي السريع', track: 'business', budget: '$16,000', progress: 40, status: 'قيد التنفيذ' }
  ]);

  // اجتماعات Teams
  const [inCall, setInCall] = useState(false);
  const [micMuted, setMicMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'سارة المهندس (Scrum Master)', text: 'مرحباً بالجميع، جاهزون لمراجعة مهام الأسبوع وتحديثات الـ Sprint؟', time: '10:02 ص' },
    { sender: 'د. عبد الرحمن القرني (المشرف الأكاديمي)', text: 'تم الاطلاع على مؤشرات الأداء والجدوى، والتسليمات ممتازة ومطابقة للمعايير.', time: '10:04 ص' }
  ]);
  const [newMsg, setNewMsg] = useState('');

  // لوحة كانبان
  const [kanbanTasks, setKanbanTasks] = useState({
    todo: [
      { id: 1, title: 'مراجعة شروط الامتثال القانوني والسيبراني ISO 27001', tag: 'قانوني / مؤسسي', track: 'business', priority: 'متوسط' },
      { id: 2, title: 'ربط واجهات الدفع الإلكتروني PayTabs API', tag: 'تقني', track: 'business', priority: 'عالي' },
      { id: 3, title: 'صياغة الفصل الرابع: النتائج والمناقشة التجريبية', tag: 'مشروع التخرج', track: 'academic', priority: 'عالي' }
    ],
    inProgress: [
      { id: 4, title: 'تحليل سلوك المستهلك وتكاليف الاستحواذ (CAC)', tag: 'تسويق', track: 'business', priority: 'عالي' },
      { id: 5, title: 'تدريب واختبار نموذج Vision Transformer للتشخيص الطبي', tag: 'ذكاء اصطناعي', track: 'academic', priority: 'عالي' }
    ],
    done: [
      { id: 6, title: 'اعتماد دراسة الجدوى التشغيلية وتوقعات التدفقات النقدية', tag: 'إدارة', track: 'business', priority: 'منجز' },
      { id: 7, title: 'تسليم وثيقة مقترح البحث المبدئي (Capstone Proposal)', tag: 'مشروع التخرج', track: 'academic', priority: 'منجز' }
    ]
  });
  const [taskInput, setTaskInput] = useState('');
  const [taskTrackInput, setTaskTrackInput] = useState('business');

  // حاسبة الميزانية
  const [devHours, setDevHours] = useState(160);
  const [hourlyRate, setHourlyRate] = useState(45);
  const [infraCost, setInfraCost] = useState(1200);
  const [marketingBudget, setMarketingBudget] = useState(3500);

  // مسار التخرج
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditComplete, setAuditComplete] = useState(false);
  const [defenseStep, setDefenseStep] = useState(0);
  const [defenseScore, setDefenseScore] = useState(96);

  const defenseQuestions = [
    {
      qAr: 'ما هي المعايير الإحصائية التي استندت إليها لاختيار عينة البحث وحجمها المقترح؟',
      qEn: 'What statistical criteria determined your research sample selection and size?',
      ansAr: 'تم الاعتماد على معادلة Cochran بنسبة ثقة 95% وهامش خطأ 5% لضمان تمثيل المجتمع بدقة والقدرة على تعميم النتائج.',
      ansEn: 'We applied Cochran’s formula at a 95% confidence level and 5% margin of error to guarantee representative sampling.'
    },
    {
      qAr: 'كيف تم التحقق من خلو الخوارزمية المستخدمة من التحيز (Bias Mitigation) في معالجة البيانات؟',
      qEn: 'How did you validate algorithmic fairness and mitigate bias in training datasets?',
      ansAr: 'تم تطبيق تقنية Re-sampling المتوازنة وفحص مؤشرات Equalized Odds على كافة الفئات الفرعية لضمان حيادية النموذج بنسبة 98.4%.',
      ansEn: 'Balanced resampling and Equalized Odds testing across subgroups were conducted, confirming 98.4% fairness.'
    },
    {
      qAr: 'ما القيمة المضافة الفعلية لهذا المشروع مقارنةً بالحلول التجارية الحالية في السوق؟',
      qEn: 'What is the novel contribution of this project compared to existing market solutions?',
      ansAr: 'تقليص وقت المعالجة بنسبة 34%، وتوفير تكاليف التشغيل السحابية بمقدار الضعف مع دعم كامل للمعالجة الطرفية (Edge Computing).',
      ansEn: 'A 34% reduction in latency and 50% cloud cost savings while supporting on-device edge computing.'
    }
  ];

  // شات الذكاء الاصطناعي لمسار الأعمال
  const [businessAiChat, setBusinessAiChat] = useState([
    {
      role: 'assistant',
      textAr: 'مرحباً د. عمر! أنا المستشار الاستراتيجي لمسار الأعمال (Enterprise AI Advisor). حللت مؤشرات ميزانيتك ومهام الفريق: العائد المتوقع حالياً 3.4x ROI. كيف يمكنني مساعدتك اليوم في دراسات الجدوى أو تحسين التكاليف؟',
      textEn: 'Hello Dr. Omar! I am your Enterprise Strategic AI Advisor. I reviewed your budget and team velocity: current ROI is projected at 3.4x. How can I assist you today?'
    }
  ]);
  const [businessAiInput, setBusinessAiInput] = useState('');
  const [isBusinessAiThinking, setIsBusinessAiThinking] = useState(false);

  // شات الذكاء الاصطناعي لمسار التخرج
  const [academicAiChat, setAcademicAiChat] = useState([
    {
      role: 'assistant',
      textAr: 'أهلاً بك يا باحثنا المتميز! أنا المساعد الأكاديمي الذكي (Academic AI Tutor). أنا مخصص لمساعدتك في صياغة الفرضيات، تنسيق المراجع وفق نمط APA/IEEE، تدقيق الاستلال، وتجهيزك لأسئلة لجنة المناقشة. ماذا تريد أن نراجع معاً الآن؟',
      textEn: 'Welcome, researcher! I am your Academic AI Tutor. I specialize in hypothesis formulation, APA/IEEE citation checks, and defense readiness. What would you like to review?'
    }
  ]);
  const [academicAiInput, setAcademicAiInput] = useState('');
  const [isAcademicAiThinking, setIsAcademicAiThinking] = useState(false);

  const businessAiBottomRef = useRef(null);
  const academicAiBottomRef = useRef(null);

  useEffect(() => {
    businessAiBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [businessAiChat, isBusinessAiThinking]);

  useEffect(() => {
    academicAiBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [academicAiChat, isAcademicAiThinking]);

  const isAr = lang === 'ar';
  const totalLabor = devHours * hourlyRate;
  const totalProjectCost = totalLabor + Number(infraCost) + Number(marketingBudget);
  const projectedRoi = (totalProjectCost * 3.4).toLocaleString();

  // دوال كانبان
  const addTask = () => {
    if (!taskInput.trim()) return;
    setKanbanTasks(prev => ({
      ...prev,
      todo: [...prev.todo, { 
        id: Date.now(), 
        title: taskInput, 
        tag: taskTrackInput === 'academic' ? (isAr ? 'مشروع التخرج' : 'Academic') : (isAr ? 'مسار الأعمال' : 'Business'), 
        track: taskTrackInput, 
        priority: isAr ? 'متوسط' : 'Medium' 
      }]
    }));
    setTaskInput('');
  };

  const moveTask = (from, to, taskId) => {
    const task = kanbanTasks[from].find(t => t.id === taskId);
    if (!task) return;
    setKanbanTasks(prev => ({
      ...prev,
      [from]: prev[from].filter(t => t.id !== taskId),
      [to]: [...prev[to], task]
    }));
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!newMsg.trim()) return;
    setChatMessages(prev => [...prev, { 
      sender: isAr ? 'د. عمر الشريف (أنت)' : 'Dr. Omar (You)', 
      text: newMsg, 
      time: 'الآن' 
    }]);
    setNewMsg('');
  };

  const runAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      setIsAuditing(false);
      setAuditComplete(true);
    }, 1200);
  };

  // إرسال استفسار الذكاء الاصطناعي لمسار الأعمال (مربوط مع aiService)
  const handleBusinessAiSubmit = async (e) => {
    e?.preventDefault();
    const query = businessAiInput.trim();
    if (!query) return;

    setBusinessAiChat(prev => [...prev, { role: 'user', textAr: query, textEn: query }]);
    setBusinessAiInput('');
    setIsBusinessAiThinking(true);

    try {
      const systemInstruction = `أنت المستشار الاستراتيجي لمسار الأعمال في منصة WorkFlow Pro.
الميزانية الإجمالية الحالية: $${totalProjectCost.toLocaleString()}، وساعات العمل: ${devHours}، وسعر الساعة: $${hourlyRate}.`;

      const aiReply = await askGemini(query, systemInstruction, {
        totalProjectCost,
        devHours,
        hourlyRate,
        projectedRoi
      });

      setBusinessAiChat(prev => [...prev, {
        role: 'assistant',
        textAr: aiReply,
        textEn: aiReply
      }]);
    } catch (err) {
      setBusinessAiChat(prev => [...prev, {
        role: 'assistant',
        textAr: 'تعذر الاتصال بالذكاء الاصطناعي حالياً، يرجى المحاولة مرة أخرى.',
        textEn: 'Could not connect to AI service, please try again.'
      }]);
    } finally {
      setIsBusinessAiThinking(false);
    }
  };

  // إرسال استفسار الذكاء الاصطناعي لمسار الطلاب (مربوط مع aiService)
  const handleAcademicAiSubmit = async (e) => {
    e?.preventDefault();
    const query = academicAiInput.trim();
    if (!query) return;

    setAcademicAiChat(prev => [...prev, { role: 'user', textAr: query, textEn: query }]);
    setAcademicAiInput('');
    setIsAcademicAiThinking(true);

    try {
      const systemInstruction = `أنت المساعد الأكاديمي الذكي لمسار مشاريع التخرج والأبحاث في منصة WorkFlow Pro.
تقدم إرشادات دقيقة حول منهجية البحث، مراجع APA/IEEE، وتقليل الاستلال العلمي.`;

      const aiReply = await askGemini(query, systemInstruction, {
        similarity: auditComplete ? '6.4%' : '8.2%',
        citations: '46/46'
      });

      setAcademicAiChat(prev => [...prev, {
        role: 'assistant',
        textAr: aiReply,
        textEn: aiReply
      }]);
    } catch (err) {
      setAcademicAiChat(prev => [...prev, {
        role: 'assistant',
        textAr: 'تعذر الاتصال بالمساعد الأكاديمي حالياً، يرجى المحاولة مرة أخرى.',
        textEn: 'Could not connect to academic AI, please try again.'
      }]);
    } finally {
      setIsAcademicAiThinking(false);
    }
  };

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    const newProj = {
      id: Date.now(),
      name: newProjectName,
      track: newProjectTrack,
      budget: `$${newProjectBudget}`,
      progress: 10,
      status: isAr ? 'جديد نشط' : 'Active New'
    };

    setProjectsList(prev => [newProj, ...prev]);
    setIsProjectModalOpen(false);
    setNewProjectName('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setActiveScreen('2fa');
  };

  const handleVerify2FA = (e) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setActiveScreen('gateway');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveScreen('login');
  };

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className={isDarkMode ? 'min-h-screen bg-slate-950 text-slate-100 font-sans transition-colors duration-200' : 'min-h-screen bg-slate-50 text-slate-900 font-sans transition-colors duration-200'}>
      
      {/* 🧭 Navbar */}
      <header className={isDarkMode ? 'sticky top-0 z-50 bg-slate-900/95 border-b border-slate-800 px-6 py-3.5 backdrop-blur shadow-sm' : 'sticky top-0 z-50 bg-white/95 border-b border-slate-200 px-6 py-3.5 backdrop-blur shadow-sm'}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              onClick={() => setActiveScreen(isAuthenticated ? 'gateway' : 'login')}
              className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md cursor-pointer hover:scale-105 transition-all"
              title={isAr ? 'الرئيسية' : 'Home'}
            >
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-lg flex items-center gap-2">
                WorkFlow Pro
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                  {activeScreen === 'business' ? (isAr ? 'مسار الأعمال' : 'Business Track') 
                    : activeScreen === 'academic' ? (isAr ? 'مسار التخرج' : 'Academic Track')
                    : activeScreen === 'settings' ? (isAr ? 'الإعدادات' : 'Settings')
                    : activeScreen === 'login' || activeScreen === '2fa' || activeScreen === 'forgot_password' ? (isAr ? 'بوابة الدخول' : 'Auth Portal')
                    : 'Dual-Track'}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {isAr ? 'منصة إدارة المشاريع الذكية والمسار المزدوج' : 'Smart Dual-Track Project Platform'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => setIsProjectModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isAr ? '+ مشروع جديد' : '+ New Project'}</span>
              </button>
            )}

            {isAuthenticated && activeScreen !== 'gateway' && (
              <button
                type="button"
                onClick={() => setActiveScreen('gateway')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition-colors"
              >
                <ArrowLeft className={`w-3.5 h-3.5 ${!isAr ? 'rotate-180' : ''}`} />
                <span>{isAr ? 'بوابة المسارات' : 'Gateway'}</span>
              </button>
            )}

            {isAuthenticated && (
              <button
                type="button"
                onClick={() => setActiveScreen('settings')}
                className={`p-2 rounded-lg border transition-colors ${activeScreen === 'settings' ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                title={isAr ? 'إعدادات الحساب' : 'Account Settings'}
              >
                <Settings className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setLang(l => l === 'ar' ? 'en' : 'ar')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Globe className="w-4 h-4 text-indigo-500" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDarkMode(d => !d)}
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 hover:bg-rose-100 transition-colors"
              >
                {isAr ? 'خروج' : 'Logout'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setActiveScreen('login')}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
              >
                {isAr ? 'تسجيل الدخول' : 'Sign In'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ➕ Modal إضافة مشروع جديد */}
      {isProjectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className={`w-full max-w-lg p-6 rounded-3xl border shadow-2xl ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                  <FolderPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base">{isAr ? 'إضافة مشروع جديد للمنظومة' : 'Create New Project'}</h3>
                  <p className="text-xs text-slate-500">{isAr ? 'حدد مسار وبيانات المشروع لربطه بلوحة التحكم فوراً' : 'Specify details to bind with live dashboard'}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsProjectModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">{isAr ? 'عنوان المشروع' : 'Project Title'}</label>
                <input
                  type="text"
                  required
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder={isAr ? 'مثال: منصة التجارة الذكية B2B' : 'e.g. Smart B2B Platform'}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{isAr ? 'المسار التشغيلي' : 'Track Type'}</label>
                  <select
                    value={newProjectTrack}
                    onChange={(e) => setNewProjectTrack(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  >
                    <option value="business">{isAr ? 'مسار الأعمال (Enterprise)' : 'Enterprise Track'}</option>
                    <option value="academic">{isAr ? 'مسار التخرج (Academic)' : 'Academic Track'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">{isAr ? 'الميزانية التقديرية ($)' : 'Budget ($)'}</label>
                  <input
                    type="text"
                    value={newProjectBudget}
                    onChange={(e) => setNewProjectBudget(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">{isAr ? 'تاريخ التسليم المستهدف' : 'Target Deadline'}</label>
                <input
                  type="date"
                  value={newProjectDeadline}
                  onChange={(e) => setNewProjectDeadline(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsProjectModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition-all"
                >
                  {isAr ? 'حفظ وإضافة المشروع' : 'Save & Launch Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 🔐 شاشة تسجيل الدخول الموحد */}
      {activeScreen === 'login' && (
        <main className="max-w-md mx-auto p-6 md:py-16">
          <div className={`p-8 rounded-3xl border shadow-xl ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-indigo-600/30">
                <Lock className="w-7 h-7" />
              </div>
              <h1 className="text-2xl font-bold mb-1">{isAr ? 'تسجيل الدخول الموحد' : 'Unified Secure Login'}</h1>
              <p className="text-xs text-slate-500">{isAr ? 'أدخل بيانات حسابك للوصول إلى مسار الأعمال ومشاريع التخرج' : 'Enter your credentials to access business and academic hubs'}</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">{isAr ? 'البريد الإلكتروني المؤسسي / الجامعي' : 'Corporate / University Email'}</label>
                <div className="relative">
                  <Mail className={`w-4 h-4 text-slate-400 absolute top-3.5 ${isAr ? 'right-3' : 'left-3'}`} />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className={`w-full py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'}`}
                    placeholder="name@university.edu / company.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold">{isAr ? 'كلمة المرور' : 'Password'}</label>
                  <button
                    type="button"
                    onClick={() => setActiveScreen('forgot_password')}
                    className="text-[11px] text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    {isAr ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
                  </button>
                </div>
                <div className="relative">
                  <KeyRound className={`w-4 h-4 text-slate-400 absolute top-3.5 ${isAr ? 'right-3' : 'left-3'}`} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className={`w-full py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isAr ? 'pr-9 pl-9' : 'pl-9 pr-9'}`}
                    placeholder="••••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute top-3 text-slate-400 hover:text-slate-600 ${isAr ? 'left-3' : 'right-3'}`}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded accent-indigo-600 cursor-pointer"
                  />
                  <span className="text-slate-600 dark:text-slate-400">{isAr ? 'تذكر هذا الجهاز' : 'Remember device'}</span>
                </label>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>256-bit SSL</span>
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md shadow-indigo-600/30 transition-all active:scale-[0.98]"
              >
                <span>{isAr ? 'متابعة وتسجيل الدخول' : 'Sign In to Account'}</span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </button>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-center">
                <p className="text-[11px] text-slate-500 mb-2">{isAr ? 'أو الدخول المباشر للتجربة السريعة والعرض:' : 'Or quick direct demo bypass for presentations:'}</p>
                <button
                  type="button"
                  onClick={() => { setIsAuthenticated(true); setActiveScreen('gateway'); }}
                  className="w-full py-2.5 rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-xs font-bold hover:bg-indigo-100 transition-colors shadow-xs"
                >
                  {isAr ? '🚀 الدخول الفوري كمسؤول نظام (Demo Mode)' : '🚀 Immediate Demo Login'}
                </button>
              </div>
            </form>
          </div>
        </main>
      )}

      {/* 🔐 شاشة التحقق الثنائي 2FA */}
      {activeScreen === '2fa' && (
        <main className="max-w-md mx-auto p-6 md:py-16">
          <div className={`p-8 rounded-3xl border shadow-xl ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-600/30">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h1 className="text-xl font-bold mb-1">{isAr ? 'التحقق بخطوتين (2FA Verification)' : 'Two-Factor Authentication'}</h1>
              <p className="text-xs text-slate-500">{isAr ? `أدخل الرمز المكون من 6 أرقام المرسل إلى ${emailInput}` : `Enter the 6-digit code sent to ${emailInput}`}</p>
            </div>

            <form onSubmit={handleVerify2FA} className="space-y-6">
              <div className="flex justify-between gap-2" dir="ltr">
                {otpCode.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => {
                      const newOtp = [...otpCode];
                      newOtp[index] = e.target.value;
                      setOtpCode(newOtp);
                    }}
                    className="w-11 h-12 text-center text-lg font-bold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                ))}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-600/30 transition-all active:scale-[0.98]"
              >
                <span>{isAr ? 'تأكيد الدخول ومتابعة' : 'Verify & Continue'}</span>
                <Check className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <button
                  type="button"
                  onClick={() => alert(isAr ? 'تم إعادة إرسال رمز التحقق بنجاح!' : 'Verification code resent!')}
                  className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>{isAr ? 'إعادة إرسال الرمز' : 'Resend Code'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveScreen('login')}
                  className="hover:underline"
                >
                  {isAr ? 'العودة للخلف' : 'Back to Login'}
                </button>
              </div>
            </form>
          </div>
        </main>
      )}

      {/* 🔐 شاشة استعادة كلمة المرور */}
      {activeScreen === 'forgot_password' && (
        <main className="max-w-md mx-auto p-6 md:py-16">
          <div className={`p-8 rounded-3xl border shadow-xl ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-amber-500 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-amber-500/30">
                <KeyRound className="w-7 h-7" />
              </div>
              <h1 className="text-xl font-bold mb-1">{isAr ? 'استعادة كلمة المرور' : 'Reset Password'}</h1>
              <p className="text-xs text-slate-500">{isAr ? 'سنرسل لك رابطاً مشفراً لإعادة تعيين كلمة المرور الخاصة بحسابك' : 'We will send a secure link to reset your password'}</p>
            </div>

            {resetSent ? (
              <div className="text-center space-y-4">
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-700 dark:text-emerald-300">
                  {isAr ? `تم إرسال رابط التعيين بنجاح إلى ${forgotEmail || emailInput}. يرجى مراجعة بريدك.` : 'Reset link sent successfully. Please check your inbox.'}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveScreen('login')}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
                >
                  {isAr ? 'العودة لتسجيل الدخول' : 'Back to Login'}
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setResetSent(true); }} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{isAr ? 'البريد الإلكتروني المسجل' : 'Registered Email Address'}</label>
                  <input
                    type="email"
                    required
                    value={forgotEmail || emailInput}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="name@university.edu"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors"
                >
                  {isAr ? 'إرسال رابط التعيين' : 'Send Reset Link'}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveScreen('login')}
                    className="text-xs text-slate-500 hover:underline"
                  >
                    {isAr ? 'إلغاء والعودة لتسجيل الدخول' : 'Cancel & Return'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </main>
      )}

      {/* 🚪 بوابة اختيار المسار Gateway */}
      {activeScreen === 'gateway' && (
        <main className="max-w-5xl mx-auto p-6 md:p-12">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
              {isAr ? 'مرحباً بك في منصة WorkFlow Pro' : 'Welcome to WorkFlow Pro Platform'}
            </h1>
            <p className="text-slate-500 max-w-xl mx-auto text-sm">
              {isAr ? 'اختر المسار التشغيلي الذي ترغب بالعمل عليه الآن مع كافة أدواته التفاعلية ومساعد الذكاء الاصطناعي:' : 'Choose your active operational track with interactive tools and dedicated AI advisor:'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className={`p-8 rounded-3xl border transition-all hover:border-indigo-500 flex flex-col justify-between ${isDarkMode ? 'border-slate-800 bg-slate-900 shadow-xl' : 'border-slate-200 bg-white shadow-xl'}`}>
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mb-4 shadow-md">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{isAr ? 'مسار الشركات والأعمال (Enterprise)' : 'Enterprise & Business Track'}</h3>
                <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                  {isAr ? 'مساعد الذكاء الاصطناعي الاستراتيجي التفاعلي، حاسبة الميزانية الفورية، لوحة كانبان المشتركة، واجتماعات Teams المباشرة.' : 'Interactive Strategic AI Advisor, Budget Estimator, Kanban Board, and live Teams workspace.'}
                </p>
                <ul className="space-y-2.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{isAr ? 'مستشار ذكاء اصطناعي تفاعلي (AI Chat) لتحليل الجدوى' : 'Interactive AI Strategic Advisor for business modeling'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{isAr ? 'مساحة اجتماعات Teams تفاعلية بالكامل مع شات حي' : 'Interactive Microsoft Teams Meeting Hub with chat'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{isAr ? 'حاسبة ميزانية مباشرة مع حساب فوري للـ ROI' : 'Live Interactive Budget Calculator & ROI'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{isAr ? 'لوحة كانبان (إضافة ونقل المهام بين القوائم)' : 'Kanban Board with Task Management'}</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => { setActiveScreen('business'); setBusinessTab('overview'); }}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
              >
                <span>{isAr ? 'دخول مسار الأعمال' : 'Enter Business Track'}</span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <div className={`p-8 rounded-3xl border transition-all hover:border-violet-500 flex flex-col justify-between ${isDarkMode ? 'border-slate-800 bg-slate-900 shadow-xl' : 'border-slate-200 bg-white shadow-xl'}`}>
              <div>
                <div className="w-12 h-12 rounded-2xl bg-violet-600 text-white flex items-center justify-center mb-4 shadow-md">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{isAr ? 'مسار مشاريع التخرج والأبحاث (Academic)' : 'Academic & Thesis Track'}</h3>
                <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                  {isAr ? 'المساعد الأكاديمي الذكي الفوري، خط زمني للاعتمادات، فاحص الاستلال العلمي، ومحاكي لجان المناقشة.' : 'Academic AI Tutor, Deliverables Pipeline, Plagiarism Audit, and oral defense simulator.'}
                </p>
                <ul className="space-y-2.5 text-xs font-medium text-violet-600 dark:text-violet-400 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-500" />
                    <span>{isAr ? 'مساعد ذكاء اصطناعي تفاعلي (AI Tutor) للصياغة والمراجع' : 'Interactive Academic AI Tutor for thesis writing'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-500" />
                    <span>{isAr ? 'فحص استلال علمي مباشر بنقرة واحدة (Turnitin)' : 'Live Similarity & Plagiarism Audit'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-500" />
                    <span>{isAr ? 'محاكي لجان الدفاع والتفاعل مع أسئلة المناقشة' : 'Simulated Thesis Oral Defense with Model Answers'}</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => { setActiveScreen('academic'); setAcademicTab('overview'); }}
                className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
              >
                <span>{isAr ? 'دخول مسار الطلاب والأبحاث' : 'Enter Academic Track'}</span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </main>
      )}

      {/* 💼 مسار الشركات والأعمال */}
      {activeScreen === 'business' && (
        <main className="max-w-7xl mx-auto p-6">
          <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-3">
            {[
              { id: 'overview', label: isAr ? 'نظرة عامة والجدوى' : 'Overview & ROI', icon: LayoutDashboard },
              { id: 'ai', label: isAr ? 'المستشار الذكي (AI Chat)' : 'Strategic AI Chat', icon: Bot, badge: isAr ? 'نشط' : 'Active' },
              { id: 'teams', label: isAr ? 'اجتماعات Teams' : 'Teams Hub', icon: Video, badge: inCall ? (isAr ? 'مباشر' : 'Live') : null },
              { id: 'kanban', label: isAr ? 'لوحة كانبان المهام' : 'Kanban Board', icon: Kanban },
              { id: 'budget', label: isAr ? 'حاسبة الميزانية الذكية' : 'Budget Calculator', icon: Calculator },
            ].map(tab => {
              const active = businessTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBusinessTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-emerald-500 text-white font-bold">{tab.badge}</span>
                  )}
                </button>
              );
            })}
          </div>

          {businessTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <div className="text-xs text-slate-500 mb-1">{isAr ? 'الميزانية المعتمدة' : 'Approved Budget'}</div>
                  <div className="text-2xl font-bold text-indigo-600">${totalProjectCost.toLocaleString()}</div>
                  <div className="text-[11px] text-emerald-500 mt-1">{isAr ? 'تحديث فوري من الحاسبة الذكية' : 'Live from Budget Calculator'}</div>
                </div>
                <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <div className="text-xs text-slate-500 mb-1">{isAr ? 'العائد المتوقع ROI' : 'Projected ROI'}</div>
                  <div className="text-2xl font-bold text-emerald-600">3.4x</div>
                  <div className="text-[11px] text-slate-400 mt-1">${projectedRoi} {isAr ? 'تقدير صافي العائد' : 'Net estimate'}</div>
                </div>
                <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <div className="text-xs text-slate-500 mb-1">{isAr ? 'المهام النشطة' : 'Active Tasks'}</div>
                  <div className="text-2xl font-bold text-amber-500">{kanbanTasks.inProgress.length + kanbanTasks.todo.length}</div>
                  <div className="text-[11px] text-slate-400 mt-1">{kanbanTasks.done.length} {isAr ? 'مهام منجزة بنجاح' : 'tasks completed'}</div>
                </div>
                <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <div className="text-xs text-slate-500 mb-1">{isAr ? 'حالة مستشار الذكاء الاصطناعي' : 'AI Advisor Status'}</div>
                  <div className="text-2xl font-bold text-indigo-500">{isAr ? 'نشط ومتصل' : 'Active & Online'}</div>
                  <div className="text-[11px] text-emerald-500 mt-1">{isAr ? 'جاهز للإجابة والتحليل الفوري' : 'Ready for strategic inquiries'}</div>
                </div>
              </div>

              <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-base">{isAr ? 'المشاريع الجارية تحت الإدارة' : 'Active Projects Management'}</h3>
                    <p className="text-xs text-slate-500">{isAr ? 'يمكنك متابعة الإنجاز أو إضافة مشروع جديد في أي وقت' : 'Track milestones or add a new project anytime'}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsProjectModalOpen(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-all shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isAr ? 'مشروع جديد' : 'New Project'}</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {projectsList.map(proj => (
                    <div key={proj.id} className={`p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                      <div>
                        <div className="font-bold text-xs flex items-center gap-2">
                          <span>{proj.name}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-md ${proj.track === 'academic' ? 'bg-violet-100 dark:bg-violet-950 text-violet-600' : 'bg-indigo-100 dark:bg-indigo-950 text-indigo-600'}`}>
                            {proj.track === 'academic' ? (isAr ? 'أكاديمي' : 'Academic') : (isAr ? 'أعمال' : 'Business')}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 mt-1">
                          {isAr ? 'الميزانية:' : 'Budget:'} {proj.budget} | {isAr ? 'الحالة:' : 'Status:'} {proj.status}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-24 bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                          <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${proj.progress}%` }}></div>
                        </div>
                        <span className="text-xs font-bold">{proj.progress}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* تبويب المستشار الذكي */}
          {businessTab === 'ai' && (
            <div className={`p-6 rounded-2xl border flex flex-col h-[600px] ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base flex items-center gap-2">
                      <span>{isAr ? 'المستشار الاستراتيجي الذكي (Strategic AI Advisor)' : 'Strategic Enterprise AI Advisor'}</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isAr ? 'مستشار ذكي تفاعلي متصل مباشرة ببيانات ميزانيتك، لوحة كانبان، ومؤشرات الـ ROI' : 'Interactive AI connected to your live budget, tasks, and financial metrics'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 p-2">
                {businessAiChat.map((msg, idx) => (
                  <div key={idx} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div className={`max-w-[80%] p-4 rounded-2xl text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-xs shadow-md'
                        : isDarkMode
                          ? 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-xs'
                          : 'bg-indigo-50/70 border border-indigo-100 text-slate-800 rounded-bl-xs'
                    }`}>
                      <p className="whitespace-pre-line">{isAr ? msg.textAr : msg.textEn}</p>
                    </div>
                  </div>
                ))}

                {isBusinessAiThinking && (
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className={`p-3 rounded-2xl text-xs flex items-center gap-2 ${isDarkMode ? 'bg-slate-950 border border-slate-800' : 'bg-slate-100'}`}>
                      <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce"></span>
                      <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.4s]"></span>
                      <span className="text-slate-500 text-[11px]">{isAr ? 'جاري تحليل بيانات المشروع وصياغة التوصية...' : 'Analyzing project parameters...'}</span>
                    </div>
                  </div>
                )}
                <div ref={businessAiBottomRef} />
              </div>

              <div className="py-2.5 flex flex-wrap gap-2 border-t border-slate-200 dark:border-slate-800">
                {[
                  isAr ? 'كيف أرفع العائد ROI؟' : 'How to boost ROI?',
                  isAr ? 'حلل تكاليف الميزانية الحالية' : 'Analyze current budget',
                  isAr ? 'ما أولوية مهام كانبان اليوم؟' : 'What is today’s top task?',
                ].map((sugg, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => { setBusinessAiInput(sugg); }}
                    className="text-[11px] px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                  >
                    💡 {sugg}
                  </button>
                ))}
              </div>

              <form onSubmit={handleBusinessAiSubmit} className="pt-2 flex items-center gap-2">
                <input
                  type="text"
                  value={businessAiInput}
                  onChange={(e) => setBusinessAiInput(e.target.value)}
                  placeholder={isAr ? 'اسأل المستشار الذكي عن أي قرار تجاري، الميزانية، أو تسريع المهام...' : 'Ask strategic AI about budget, ROI, or team roadmap...'}
                  className="flex-1 px-4 py-3 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  disabled={!businessAiInput.trim()}
                  className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-1.5 transition-all shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إرسال' : 'Send'}</span>
                </button>
              </form>
            </div>
          )}

          {/* تبويب Teams */}
          {businessTab === 'teams' && (
            <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Video className="w-5 h-5 text-indigo-600" />
                    <span>{isAr ? 'غرفة اجتماعات Microsoft Teams التفاعلية' : 'Microsoft Teams Interactive Space'}</span>
                  </h3>
                  <p className="text-xs text-slate-500">{isAr ? 'مكالمة مرئية، قنوات شات الفريق، وأدوات المشاركة المباشرة' : 'Audio-video conferencing with live team chat'}</p>
                </div>

                {!inCall ? (
                  <button
                    type="button"
                    onClick={() => setInCall(true)}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center gap-2 shadow-md transition-all"
                  >
                    <Video className="w-4 h-4" />
                    <span>{isAr ? 'بدء المكالمة الآن (Join Call)' : 'Join Video Call'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setInCall(false)}
                    className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs flex items-center gap-2 shadow-md transition-all"
                  >
                    <PhoneOff className="w-4 h-4" />
                    <span>{isAr ? 'إنهاء المكالمة (Leave)' : 'End Call'}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div className={`relative aspect-video rounded-2xl overflow-hidden flex flex-col items-center justify-center border ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-900 border-slate-800 text-white'}`}>
                    {inCall ? (
                      videoOff ? (
                        <div className="flex flex-col items-center gap-2 text-slate-400">
                          <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xl text-indigo-400">WP</div>
                          <span className="text-xs">{isAr ? 'الكاميرا مغلقة حالياً' : 'Camera is turned off'}</span>
                        </div>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 text-center">
                          <div className="space-y-2">
                            <div className="w-20 h-20 mx-auto rounded-full bg-indigo-600/30 border-2 border-indigo-500 flex items-center justify-center animate-pulse">
                              <Users className="w-8 h-8 text-indigo-400" />
                            </div>
                            <h4 className="font-bold text-sm text-white">{isAr ? 'المكالمة المرئية نشطة (3 مشاركين)' : 'Meeting in progress (3 participants)'}</h4>
                            <p className="text-xs text-indigo-200">{isAr ? 'مشاركة شاشة لوحة تحكم WorkFlow Pro قيد البث' : 'Streaming WorkFlow Pro dashboard screen'}</p>
                          </div>
                        </div>
                      )
                    ) : (
                      <div className="text-center p-6 space-y-2">
                        <Video className="w-12 h-12 mx-auto text-slate-600" />
                        <p className="text-sm font-medium text-slate-400">{isAr ? 'المكالمة غير مفعلة حالياً. اضغط "بدء المكالمة الآن" لدخول الاجتماع.' : 'No active call. Click Join to launch session.'}</p>
                      </div>
                    )}

                    {inCall && (
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-slate-900/90 backdrop-blur px-4 py-2 rounded-2xl border border-slate-700 shadow-xl">
                        <button
                          type="button"
                          onClick={() => setMicMuted(!micMuted)}
                          className={`p-2.5 rounded-xl text-xs flex items-center gap-1.5 font-medium transition-colors ${
                            micMuted ? 'bg-rose-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-white'
                          }`}
                        >
                          {micMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                          <span className="text-[11px]">{micMuted ? (isAr ? 'مكتوم' : 'Muted') : (isAr ? 'صوت' : 'Mic')}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setVideoOff(!videoOff)}
                          className={`p-2.5 rounded-xl text-xs flex items-center gap-1.5 font-medium transition-colors ${
                            videoOff ? 'bg-rose-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-white'
                          }`}
                        >
                          {videoOff ? <VideoOff className="w-4 h-4" /> : <Video className="w-4 h-4" />}
                          <span className="text-[11px]">{videoOff ? (isAr ? 'إيقاف' : 'Off') : (isAr ? 'كاميرا' : 'Cam')}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setInCall(false)}
                          className="p-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs flex items-center gap-1.5 font-medium transition-colors"
                        >
                          <PhoneOff className="w-4 h-4" />
                          <span className="text-[11px]">{isAr ? 'خروج' : 'Leave'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{isAr ? 'المشاركون في الغرفة:' : 'In Room:'}</span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800">أنت (د. عمر الشريف)</span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800">سارة المهندس</span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800">د. عبد الرحمن القرني</span>
                  </div>
                </div>

                <div className={`p-4 rounded-2xl border flex flex-col h-[380px] ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="font-bold text-xs pb-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-indigo-500" />
                    <span>{isAr ? 'محادثة الاجتماع المباشرة (Teams Chat)' : 'Meeting Chat'}</span>
                  </div>

                  <div className="flex-1 overflow-y-auto py-3 space-y-3">
                    {chatMessages.map((msg, i) => (
                      <div key={i} className="text-xs p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
                        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                          <span className="font-semibold text-indigo-600 dark:text-indigo-400">{msg.sender}</span>
                          <span>{msg.time}</span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300">{msg.text}</p>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={sendMessage} className="pt-2 flex items-center gap-2">
                    <input
                      type="text"
                      value={newMsg}
                      onChange={(e) => setNewMsg(e.target.value)}
                      placeholder={isAr ? 'اكتب رسالة للاجتماع...' : 'Type a message...'}
                      className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="submit"
                      className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* تبويب كانبان */}
          {businessTab === 'kanban' && (
            <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <Kanban className="w-5 h-5 text-indigo-600" />
                    <span>{isAr ? 'لوحة المهام التفاعلية الموحدة (Kanban Board)' : 'Unified Kanban Board'}</span>
                  </h3>
                  <p className="text-xs text-slate-500">{isAr ? 'أضف مهام لمسار الأعمال أو التخرج وانقلها بين المراحل' : 'Add and transition tasks across columns'}</p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={taskTrackInput}
                    onChange={(e) => setTaskTrackInput(e.target.value)}
                    className="px-2.5 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                  >
                    <option value="business">{isAr ? 'مسار الأعمال' : 'Business Track'}</option>
                    <option value="academic">{isAr ? 'مشروع التخرج' : 'Academic Track'}</option>
                  </select>

                  <input
                    type="text"
                    value={taskInput}
                    onChange={(e) => setTaskInput(e.target.value)}
                    placeholder={isAr ? 'عنوان المهمة الجديدة...' : 'New task title...'}
                    className="px-3 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                    onKeyDown={(e) => e.key === 'Enter' && addTask()}
                  />
                  <button
                    type="button"
                    onClick={addTask}
                    className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs flex items-center gap-1 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إضافة' : 'Add'}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-950/70 border border-slate-800' : 'bg-slate-100 border border-slate-200'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-xs text-slate-600 dark:text-slate-400">{isAr ? 'قيد الانتظار (To Do)' : 'To Do'}</span>
                    <span className="w-5 h-5 rounded-full bg-slate-300 dark:bg-slate-800 text-[11px] font-bold flex items-center justify-center">{kanbanTasks.todo.length}</span>
                  </div>
                  <div className="space-y-2.5">
                    {kanbanTasks.todo.map(task => (
                      <div key={task.id} className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
                        <div className="font-medium text-xs mb-2">{task.title}</div>
                        <div className="flex items-center justify-between text-[10px]">
                          <span className={`px-2 py-0.5 rounded ${task.track === 'academic' ? 'bg-violet-100 dark:bg-violet-950 text-violet-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>{task.tag}</span>
                          <button
                            type="button"
                            onClick={() => moveTask('todo', 'inProgress', task.id)}
                            className="px-2 py-1 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 hover:bg-indigo-100 font-semibold"
                          >
                            {isAr ? 'بدء التنفيذ ←' : 'Start →'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-950/70 border border-slate-800' : 'bg-slate-100 border border-slate-200'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-xs text-indigo-600 dark:text-indigo-400">{isAr ? 'جاري التنفيذ (In Progress)' : 'In Progress'}</span>
                    <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 text-[11px] font-bold flex items-center justify-center">{kanbanTasks.inProgress.length}</span>
                  </div>
                  <div className="space-y-2.5">
                    {kanbanTasks.inProgress.map(task => (
                      <div key={task.id} className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-900/50 shadow-2xs">
                        <div className="font-medium text-xs mb-2">{task.title}</div>
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-500">{task.tag}</span>
                          <button
                            type="button"
                            onClick={() => moveTask('inProgress', 'done', task.id)}
                            className="px-2 py-1 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-600 hover:bg-emerald-100 font-semibold"
                          >
                            {isAr ? 'إكمال المهمة ✓' : 'Complete ✓'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-950/70 border border-slate-800' : 'bg-slate-100 border border-slate-200'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-xs text-emerald-600 dark:text-emerald-400">{isAr ? 'مكتمل (Done)' : 'Done'}</span>
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 text-[11px] font-bold flex items-center justify-center">{kanbanTasks.done.length}</span>
                  </div>
                  <div className="space-y-2.5">
                    {kanbanTasks.done.map(task => (
                      <div key={task.id} className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/50 shadow-2xs opacity-90">
                        <div className="font-medium text-xs line-through text-slate-500 mb-2">{task.title}</div>
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-600">منجز بنجاح</span>
                          <Check className="w-4 h-4 text-emerald-500" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* تبويب الميزانية */}
          {businessTab === 'budget' && (
            <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="mb-6">
                <h3 className="font-bold text-base flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-indigo-600" />
                  <span>{isAr ? 'حاسبة الميزانية التقديرية والعائد ROI' : 'AI Financial & ROI Modeling Calculator'}</span>
                </h3>
                <p className="text-xs text-slate-500">{isAr ? 'قم بتغيير المدخلات بالأسفل لتشاهد الحساب الفوري للتكلفة والعائد' : 'Adjust inputs to recalculate budget instantly'}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">{isAr ? 'ساعات التطوير المقدرة:' : 'Estimated Dev Hours:'} ({devHours} ساعة)</label>
                    <input
                      type="range"
                      min="40"
                      max="400"
                      step="10"
                      value={devHours}
                      onChange={(e) => setDevHours(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">{isAr ? 'سعر الساعة للمطور ($):' : 'Hourly Rate ($):'} (${hourlyRate}/hr)</label>
                    <input
                      type="range"
                      min="20"
                      max="120"
                      step="5"
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">{isAr ? 'تكلفة الخوادم والسحابة ($):' : 'Cloud Infrastructure ($):'}</label>
                    <input
                      type="number"
                      value={infraCost}
                      onChange={(e) => setInfraCost(Number(e.target.value))}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">{isAr ? 'ميزانية التسويق والإطلاق ($):' : 'Marketing & Launch ($):'}</label>
                    <input
                      type="number"
                      value={marketingBudget}
                      onChange={(e) => setMarketingBudget(Number(e.target.value))}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    />
                  </div>
                </div>

                <div className={`p-6 rounded-2xl border flex flex-col justify-between ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-indigo-50/50 border-indigo-200'}`}>
                  <div>
                    <span className="text-[11px] font-bold uppercase text-indigo-600 tracking-wider">{isAr ? 'النتائج المالية الفورية' : 'Live Summary'}</span>
                    <div className="mt-3 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isAr ? 'تكلفة الأيدي العاملة:' : 'Labor Cost:'}</span>
                        <span className="font-bold">${totalLabor.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isAr ? 'البنية التحتية والتسويق:' : 'Infra & Marketing:'}</span>
                        <span className="font-bold">${(Number(infraCost) + Number(marketingBudget)).toLocaleString()}</span>
                      </div>
                      <div className="border-t border-slate-300 dark:border-slate-800 pt-2 flex justify-between text-sm">
                        <span className="font-bold text-slate-800 dark:text-slate-200">{isAr ? 'إجمالي الميزانية:' : 'Total Cost:'}</span>
                        <span className="font-extrabold text-indigo-600">${totalProjectCost.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-900/60">
                    <div className="text-xs text-slate-500 mb-1">{isAr ? 'العائد المتوقع الاستثماري (3.4x ROI):' : 'Projected 3.4x Revenue:'}</div>
                    <div className="text-2xl font-black text-emerald-600">${projectedRoi}</div>
                    <p className="text-[10px] text-slate-400 mt-1">{isAr ? 'استرداد رأس المال المقدر خلال 6 إلى 8 أشهر.' : 'Estimated payback within 6 to 8 months.'}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* 🎓 مسار مشاريع التخرج والأبحاث */}
      {activeScreen === 'academic' && (
        <main className="max-w-7xl mx-auto p-6">
          <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-3">
            {[
              { id: 'overview', label: isAr ? 'لوحة تقدم الأطروحة' : 'Thesis Overview', icon: GraduationCap },
              { id: 'ai', label: isAr ? 'مساعد الأبحاث الذكي (AI Chat)' : 'Academic AI Chat', icon: Bot, badge: isAr ? 'نشط' : 'Active' },
              { id: 'audit', label: isAr ? 'فاحص الاستلال (Turnitin)' : 'Plagiarism Audit', icon: FileCheck },
              { id: 'defense', label: isAr ? 'محاكي لجان المناقشة' : 'Oral Defense Simulator', icon: Award },
            ].map(tab => {
              const active = academicTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAcademicTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-emerald-500 text-white font-bold">{tab.badge}</span>
                  )}
                </button>
              );
            })}
          </div>

          {academicTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <div className="text-xs text-slate-500 mb-1">{isAr ? 'نسبة الاستلال' : 'Similarity'}</div>
                  <div className="text-2xl font-bold text-emerald-600">{auditComplete ? '6.4%' : '8.2%'}</div>
                  <div className="text-[11px] text-emerald-500 mt-1">{isAr ? 'ضمن الحدود الآمنة (< 15%)' : 'Within safe limits'}</div>
                </div>
                <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <div className="text-xs text-slate-500 mb-1">{isAr ? 'جاهزية الدفاع الأكاديمي' : 'Defense Readiness'}</div>
                  <div className="text-2xl font-bold text-violet-600">{defenseScore}%</div>
                  <div className="text-[11px] text-slate-400 mt-1">{isAr ? 'اجتياز تدريب أسئلة اللجنة' : 'Simulated questions passed'}</div>
                </div>
                <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <div className="text-xs text-slate-500 mb-1">{isAr ? 'المراجع الموثقة' : 'Verified Citations'}</div>
                  <div className="text-2xl font-bold text-indigo-500">46 / 46</div>
                  <div className="text-[11px] text-emerald-500 mt-1">{isAr ? 'جميع المعرفات DOI مطابقة' : '100% DOI valid'}</div>
                </div>
                <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <div className="text-xs text-slate-500 mb-1">{isAr ? 'فصول البحث المنجزة' : 'Chapters Done'}</div>
                  <div className="text-2xl font-bold text-amber-500">4 / 5</div>
                  <div className="text-[11px] text-slate-400 mt-1">{isAr ? 'المتبقي: الخاتمة' : 'Pending: Conclusion'}</div>
                </div>
              </div>
            </div>
          )}

          {/* تبويب الذكاء الاصطناعي الأكاديمي */}
          {academicTab === 'ai' && (
            <div className={`p-6 rounded-2xl border flex flex-col h-[600px] ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center shadow-md">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base flex items-center gap-2">
                      <span>{isAr ? 'المساعد الأكاديمي الذكي (Academic AI Tutor)' : 'Academic Research AI Tutor'}</span>
                      <span className="w-2 h-2 rounded-full bg-violet-500 animate-ping"></span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isAr ? 'مساعد ذكاء اصطناعي تفاعلي لمراجعة الفرضيات، تدقيق الصياغة، مراجع APA/IEEE، وأسئلة المناقشة' : 'Interactive AI for hypothesis tuning, APA/IEEE citations, and defense preparation'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 p-2">
                {academicAiChat.map((msg, idx) => (
                  <div key={idx} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-lg bg-violet-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div className={`max-w-[80%] p-4 rounded-2xl text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-violet-600 text-white rounded-br-xs shadow-md'
                        : isDarkMode
                          ? 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-xs'
                          : 'bg-violet-50/70 border border-violet-100 text-slate-800 rounded-bl-xs'
                    }`}>
                      <p className="whitespace-pre-line">{isAr ? msg.textAr : msg.textEn}</p>
                    </div>
                  </div>
                ))}

                {isAcademicAiThinking && (
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-violet-600 text-white flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className={`p-3 rounded-2xl text-xs flex items-center gap-2 ${isDarkMode ? 'bg-slate-950 border border-slate-800' : 'bg-slate-100'}`}>
                      <span className="w-2 h-2 rounded-full bg-violet-500 animate-bounce"></span>
                      <span className="w-2 h-2 rounded-full bg-violet-500 animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-2 h-2 rounded-full bg-violet-500 animate-bounce [animation-delay:0.4s]"></span>
                      <span className="text-slate-500 text-[11px]">{isAr ? 'جاري الفحص والتدقيق الأكاديمي للمصادر والفرضيات...' : 'Conducting academic citation & methodology audit...'}</span>
                    </div>
                  </div>
                )}
                <div ref={academicAiBottomRef} />
              </div>

              <div className="py-2.5 flex flex-wrap gap-2 border-t border-slate-200 dark:border-slate-800">
                {[
                  isAr ? 'كيف أخفض نسبة الاستلال؟' : 'How to lower plagiarism?',
                  isAr ? 'أعطني أهم سؤال متوقع في المناقشة' : 'Top defense question',
                  isAr ? 'راجع صحة مراجع APA الموثقة' : 'Check APA citations',
                ].map((sugg, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => { setAcademicAiInput(sugg); }}
                    className="text-[11px] px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                  >
                    🎓 {sugg}
                  </button>
                ))}
              </div>

              <form onSubmit={handleAcademicAiSubmit} className="pt-2 flex items-center gap-2">
                <input
                  type="text"
                  value={academicAiInput}
                  onChange={(e) => setAcademicAiInput(e.target.value)}
                  placeholder={isAr ? 'اسأل المساعد الأكاديمي عن كتابة الرسالة، صياغة الفرضيات، أو تدريب المناقشة...' : 'Ask academic AI about thesis methodology, defense questions, or citations...'}
                  className="flex-1 px-4 py-3 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <button
                  type="submit"
                  disabled={!academicAiInput.trim()}
                  className="px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-1.5 transition-all shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إرسال' : 'Send'}</span>
                </button>
              </form>
            </div>
          )}

          {/* تبويب Turnitin */}
          {academicTab === 'audit' && (
            <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-violet-600" />
                    <span>{isAr ? 'نظام فحص الاستلال والنزاهة الأكاديمية (Turnitin Simulator)' : 'Plagiarism Audit Simulator'}</span>
                  </h3>
                  <p className="text-xs text-slate-500">{isAr ? 'مطابقة نصوص الرسالة مع أكثر من 140 مليون ورقة بحثية ومصدر علمي' : 'Cross-check against academic databases & journals'}</p>
                </div>

                <button
                  type="button"
                  disabled={isAuditing}
                  onClick={runAudit}
                  className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white font-semibold text-xs flex items-center gap-2 shadow-md transition-all active:scale-95"
                >
                  {isAuditing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  <span>{isAuditing ? (isAr ? 'جاري الفحص المباشر...' : 'Auditing...') : (isAr ? 'بدء فحص الاستلال الآن' : 'Run Audit Now')}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-xs text-slate-500 mb-1">{isAr ? 'المؤشر الإجمالي للتشابه' : 'Overall Similarity'}</div>
                  <div className="text-3xl font-extrabold text-emerald-600">{auditComplete ? '6.4%' : '8.2%'}</div>
                  <div className="text-[11px] text-emerald-500 mt-1">{isAr ? 'حالة البحث: مقبول وممتاز' : 'Status: Highly Acceptable'}</div>
                </div>

                <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-xs text-slate-500 mb-1">{isAr ? 'المصادر المستثناة (المراجع المعتمدة)' : 'Excluded Citations'}</div>
                  <div className="text-3xl font-extrabold text-indigo-600">46</div>
                  <div className="text-[11px] text-slate-400 mt-1">{isAr ? 'استثناء قائمة المراجع ونصوص الاقتباس' : 'Quotes & Bibliography excluded'}</div>
                </div>

                <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-xs text-slate-500 mb-1">{isAr ? 'فحص توليد الذكاء الاصطناعي (AI Writing)' : 'AI Writing Detection'}</div>
                  <div className="text-3xl font-extrabold text-amber-500">4.1%</div>
                  <div className="text-[11px] text-slate-400 mt-1">{isAr ? 'ضمن الحد الطبيعي الآمن (< 10%)' : 'Within normal limits (< 10%)'}</div>
                </div>
              </div>

              {auditComplete && (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>{isAr ? 'اكتمل الفحص بنجاح! نسبة الاستلال انخفضت إلى 6.4% وتم التحقق من سلامة كافة الاستشهادات المرجعية.' : 'Audit complete! Similarity verified at 6.4%, 100% compliant with university guidelines.'}</span>
                </div>
              )}
            </div>
          )}

          {/* تبويب محاكي المناقشة */}
          {academicTab === 'defense' && (
            <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <Award className="w-5 h-5 text-violet-600" />
                    <span>{isAr ? 'محاكي لجان المناقشة والدفاع الأكاديمي التفاعلي' : 'Interactive Thesis Oral Defense Simulator'}</span>
                  </h3>
                  <p className="text-xs text-slate-500">{isAr ? 'تدرب على أسئلة لجان التحكيم واستعرض الردود الأكاديمية النموذجية' : 'Practice questions with model academic defenses'}</p>
                </div>

                <div className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-violet-100 dark:bg-violet-950 text-violet-600">
                  {isAr ? `السؤال ${defenseStep + 1} من ${defenseQuestions.length}` : `Question ${defenseStep + 1} of ${defenseQuestions.length}`}
                </div>
              </div>

              <div className={`p-6 rounded-2xl border mb-6 ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-xs font-bold uppercase text-violet-600 mb-2">{isAr ? 'سؤال لجنة التحكيم الموجه إليك:' : 'Committee Examiner Question:'}</div>
                <h4 className="text-sm md:text-base font-bold mb-4 text-slate-900 dark:text-slate-100">
                  {isAr ? defenseQuestions[defenseStep].qAr : defenseQuestions[defenseStep].qEn}
                </h4>

                <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-emerald-950/30 border-emerald-900/50 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-800'}`}>
                  <div className="font-bold text-xs mb-1 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>{isAr ? 'الرد الأكاديمي النموذجي المقترح للدفاع:' : 'Model Academic Defense Response:'}</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    {isAr ? defenseQuestions[defenseStep].ansAr : defenseQuestions[defenseStep].ansEn}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  disabled={defenseStep === 0}
                  onClick={() => setDefenseStep(s => s - 1)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 disabled:opacity-40"
                >
                  {isAr ? '← السؤال السابق' : '← Previous Question'}
                </button>

                <button
                  type="button"
                  disabled={defenseStep === defenseQuestions.length - 1}
                  onClick={() => setDefenseStep(s => s + 1)}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white shadow-md"
                >
                  {isAr ? 'السؤال التالي ←' : 'Next Question →'}
                </button>
              </div>
            </div>
          )}
        </main>
      )}

      {/* ⚙️ شاشة الإعدادات */}
      {activeScreen === 'settings' && (
        <main className="max-w-4xl mx-auto p-6 md:p-12">
          <div className={`p-8 rounded-3xl border shadow-xl ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center gap-3 pb-6 border-b border-slate-200 dark:border-slate-800 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">{isAr ? 'إعدادات الحساب والملف الشخصي' : 'Account & Profile Settings'}</h1>
                <p className="text-xs text-slate-500">{isAr ? 'إدارة الهوية، الأمان، وتفضيلات المسارات' : 'Manage your identity, security, and tracks'}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{isAr ? 'الاسم الكامل' : 'Full Name'}</label>
                  <input
                    type="text"
                    disabled
                    value={isAr ? 'د. عمر الشريف' : 'Dr. Omar Al-Sharif'}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">{isAr ? 'البريد الإلكتروني' : 'Email Address'}</label>
                  <input
                    type="email"
                    disabled
                    value={emailInput}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveScreen('gateway')}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white"
                >
                  {isAr ? 'العودة للبوابة' : 'Back to Gateway'}
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 text-white"
                >
                  {isAr ? 'تسجيل الخروج' : 'Sign Out'}
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

    </div>
  );
}