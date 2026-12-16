"use client";

import { useEffect, useMemo, useState } from "react";
import { Building2, Cpu, FlaskConical, LayoutDashboard, Monitor, Package, Users, Wallet, TrendingUp, BriefcaseBusiness, Clock3, Sparkles, GraduationCap, Plus, ChevronRight, Smartphone, Music2, Radio, Laptop, Check, ArrowRight, X } from "lucide-react";

import ResearchTree from "./ResearchTree";
import SceneViewport from "./SceneViewport";

type Tab = "overview" | "company" | "design" | "research";
type Employee = { id: number; name: string; role: string; skill: number; salary: number; status: string };
type Candidate = { name: string; role: string; baseSkill: number };
type DeviceId = "pc" | "mp3" | "feature" | "fold";

const componentOptions = [
  { id: "cpu", name: "Процессор", options: [{name:"Intel Pentium II 350 MHz",cost:210},{name:"Intel Pentium III 450 MHz",cost:310},{name:"Intel Pentium III 600 MHz",cost:590}] },
  { id: "screen", name: "Монитор CRT", options: [{name:"15 дюймов · 1024×768",cost:145},{name:"17 дюймов · 1280×1024",cost:245},{name:"19 дюймов · профессиональный",cost:410}] },
  { id: "battery", name: "Оперативная память", options: [{name:"32 MB SDRAM",cost:42},{name:"64 MB SDRAM",cost:82},{name:"128 MB SDRAM",cost:175}] },
  { id: "camera", name: "Накопитель HDD", options: [{name:"4.3 GB IDE",cost:95},{name:"8.4 GB IDE",cost:145},{name:"13 GB IDE",cost:215}] },
  { id: "memory", name: "Видеокарта", options: [{name:"8 MB SGRAM",cost:95},{name:"16 MB SDRAM",cost:165},{name:"32 MB SDRAM",cost:285}] },
];
const deviceCatalog: { id: DeviceId; title: string; subtitle: string; era: string; icon: "pc" | "mp3" | "phone" | "fold" }[] = [
  { id: "pc", title: "Персональный компьютер", subtitle: "Рабочая станция", era: "1999", icon: "pc" },
  { id: "mp3", title: "MP3-плеер", subtitle: "Карманная музыка", era: "1999", icon: "mp3" },
  { id: "feature", title: "Кнопочный телефон", subtitle: "Мобильная связь", era: "1999", icon: "phone" },
  { id: "fold", title: "Складной телефон", subtitle: "Раскладной корпус", era: "1999", icon: "fold" },
];
const productComponents: Record<DeviceId, typeof componentOptions> = {
  pc: componentOptions,
  mp3: [
    { id: "flash", name: "Флеш-память", options: [{name:"16 MB NAND",cost:38},{name:"32 MB NAND",cost:58},{name:"64 MB NAND",cost:98}] },
    { id: "display", name: "Дисплей", options: [{name:"Монохромный LCD",cost:18},{name:"Улучшенный LCD",cost:32},{name:"Графический LCD",cost:54}] },
    { id: "audio", name: "Аудиотракт", options: [{name:"Базовый DAC",cost:14},{name:"Стерео DAC",cost:28},{name:"Hi-Fi DAC",cost:48}] },
    { id: "battery", name: "Питание", options: [{name:"2 часа работы",cost:12},{name:"5 часов работы",cost:21},{name:"8 часов работы",cost:34}] },
    { id: "body", name: "Корпус", options: [{name:"ABS пластик",cost:16},{name:"Усиленный пластик",cost:29},{name:"Алюминиевая вставка",cost:47}] },
  ],
  feature: [
    { id: "screen", name: "Экран", options: [{name:"Монохромный 2 строки",cost:22},{name:"Монохромный графический",cost:38},{name:"Цветной STN",cost:88}] },
    { id: "keypad", name: "Клавиатура", options: [{name:"Резиновая клавиатура",cost:12},{name:"Мембранная с подсветкой",cost:25},{name:"Раздельные клавиши",cost:39}] },
    { id: "radio", name: "Радиомодуль", options: [{name:"GSM 900",cost:72},{name:"GSM 900/1800",cost:112},{name:"GSM dual-band улучшенный",cost:158}] },
    { id: "battery", name: "Аккумулятор", options: [{name:"NiMH базовый",cost:18},{name:"Li-ion стандартный",cost:31},{name:"Li-ion увеличенный",cost:49}] },
    { id: "shell", name: "Корпус", options: [{name:"Компактный ABS",cost:20},{name:"Ударопрочный ABS",cost:36},{name:"Магниевый каркас",cost:68}] },
  ],
  fold: [
    { id: "display", name: "Внутренний дисплей", options: [{name:"Монохромный LCD",cost:34},{name:"Графический LCD",cost:62},{name:"Цветной STN",cost:118}] },
    { id: "hinge", name: "Шарнир", options: [{name:"Пластиковый механизм",cost:28},{name:"Усиленный шарнир",cost:54},{name:"Металлический прецизионный",cost:92}] },
    { id: "radio", name: "Радиомодуль", options: [{name:"GSM 900",cost:76},{name:"GSM 900/1800",cost:118},{name:"Dual-band с улучшенной антенной",cost:166}] },
    { id: "battery", name: "Аккумулятор", options: [{name:"NiMH компактный",cost:20},{name:"Li-ion стандартный",cost:34},{name:"Li-ion повышенной ёмкости",cost:53}] },
    { id: "shell", name: "Корпус", options: [{name:"Поликарбонат",cost:28},{name:"Двухцветный ABS",cost:46},{name:"Магниевый каркас",cost:82}] },
  ],
};
const interviewQuestions = [
  { title: "Расскажите о сложной задаче, с которой вы столкнулись.", hint: "Что вы делаете, когда готового решения нет?", answers: [{label:"Разбиваю задачу на этапы и проверяю гипотезы",score:2},{label:"Сначала ищу похожие решения и советуюсь",score:1},{label:"Пробую несколько быстрых вариантов",score:0}] },
  { title: "Как вы работаете с командой?", hint: "Нам важно понять ваш рабочий стиль.", answers: [{label:"Делюсь знаниями и помогаю коллегам",score:2},{label:"Самостоятельно отвечаю за свой участок",score:1},{label:"Предпочитаю получать точные инструкции",score:0}] },
  { title: "Проект отстаёт от графика. Ваши действия?", hint: "Представьте, что до релиза осталось совсем мало времени.", answers: [{label:"Сообщаю о рисках и предлагаю новый план",score:2},{label:"Сокращаю второстепенные задачи",score:1},{label:"Стараюсь наверстать время самостоятельно",score:0}] },
];
const money = (n: number) => "$" + n.toLocaleString("en-US");

export default function Home() {
  const [company, setCompany] = useState("");
  const [companyInput, setCompanyInput] = useState("");
  const [tab, setTab] = useState<Tab>("overview");
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [cash, setCash] = useState(100000);
  const [moneyFlow, setMoneyFlow] = useState(100000);
  const [date, setDate] = useState(new Date(1999,0,1));
  const [premises, setPremises] = useState(0);
  const [pc, setPc] = useState("IBM Aptiva · базовый");
  const [newRole, setNewRole] = useState("Инженер-разработчик");
  const [qualityTarget, setQualityTarget] = useState(55);
  const [designName, setDesignName] = useState("Домашний ПК");
  const [selected, setSelected] = useState<Record<string, number>>({cpu:1,screen:1,battery:1,camera:1,memory:1});
  const [price, setPrice] = useState(999);
  const [startedResearch, setStartedResearch] = useState<string[]>([]);
  const [researchProgress, setResearchProgress] = useState<Record<string, number>>({});
  const [notice, setNotice] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<number | null>(null);
  const [unlockedTech, setUnlockedTech] = useState<string[]>([]);
  const [activeDevice, setActiveDevice] = useState<DeviceId>("pc");
  const [interviewCandidate, setInterviewCandidate] = useState<Candidate | null>(null);
  const [interviewStep, setInterviewStep] = useState(0);
  const [interviewScore, setInterviewScore] = useState(0);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [applyUpdateRequested, setApplyUpdateRequested] = useState(false);
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    let mounted = true;
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === "APP_UPDATE_AVAILABLE" && mounted) setUpdateAvailable(true);
      if (event.data?.type === "APP_UPDATE_APPLIED") window.location.reload();
    };
    const onControllerChange = () => {
      if (applyUpdateRequested) window.location.reload();
    };
    const onOnline = () => navigator.serviceWorker.controller?.postMessage({ type: "CHECK_FOR_UPDATE" });
    navigator.serviceWorker.addEventListener("message", onMessage);
    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);
    window.addEventListener("online", onOnline);
    navigator.serviceWorker.register(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/sw.js`, {
      scope: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`,
    }).then((registration) => {
      const worker = registration.active ?? registration.waiting ?? registration.installing;
      worker?.postMessage({ type: "CHECK_FOR_UPDATE" });

    }).catch(() => undefined);
    return () => {
      mounted = false;
      navigator.serviceWorker.removeEventListener("message", onMessage);
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
      window.removeEventListener("online", onOnline);
    };
  }, [applyUpdateRequested]);
  function applyAvailableUpdate() {
    setApplyUpdateRequested(true);
    navigator.serviceWorker?.getRegistration().then((registration) => {
      if (registration?.waiting) registration.waiting.postMessage({ type: "SKIP_WAITING" });
      else if (navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({ type: "APPLY_UPDATE" });
      else window.location.reload();
    });
  }
  const activeComponents = productComponents[activeDevice];
  const availableDevices = deviceCatalog.filter(device => device.id === "pc" || unlockedTech.includes(device.id));
  const cost = useMemo(() => activeComponents.reduce((sum, component) => sum + component.options[selected[`${activeDevice}-${component.id}`] ?? 0].cost, 0) + 24, [activeComponents, activeDevice, selected]);
  const activeTab = ({overview:"Обзор",company:"Компания",design:"Дизайн",research:"Древо изучения"} as const)[tab];

  function startInterview() {
    const names = ["Алексей Морозов","Мира Волкова","Даниил Ким","Екатерина Орлова","Марк Соколов","Артём Беляев","София Лебедева","Иван Фёдоров"];
    const candidate = { name: names[employees.length % names.length], role: newRole, baseSkill: 52 + ((employees.length * 7) % 17) };
    setInterviewCandidate(candidate);
    setInterviewStep(0);
    setInterviewScore(0);
  }
  function finishInterview() {
    if (!interviewCandidate) return;
    const skill = Math.min(95, interviewCandidate.baseSkill + interviewScore * 5);
    const base: Record<string,number> = {"Инженер-разработчик":1250,"Учёный-исследователь":1550,"Маркетолог":1050,"Специалист производства":900};
    const salary = Math.round((base[interviewCandidate.role] ?? 1000) * (0.55 + skill / 100));
    setEmployees(prev => [...prev, { id: Date.now(), name: interviewCandidate.name, role: interviewCandidate.role, skill, salary, status: "Ожидает назначения задачи" }]);
    setNotice(`${interviewCandidate.name} принят(а) по итогам собеседования. Квалификация ${skill}/100, зарплата ${money(salary)} в месяц.`);
    setInterviewCandidate(null);
  }
  function train(employeeId:number) {
    const employee = employees.find(e => e.id === employeeId);
    if (!employee || employee.skill >= 100) return;
    const trainingCost = 250;
    if (cash < trainingCost) {
      setNotice(`Недостаточно средств на обучение. Требуется ${money(trainingCost)}, доступно ${money(cash)}.`);
      return;
    }
    const gain = Math.min(5, 100 - employee.skill);
    setCash(v => v - trainingCost);
    setDate(d => new Date(d.getFullYear(), d.getMonth(), d.getDate() + 2));
    setEmployees(prev => prev.map(e => e.id === employeeId
      ? { ...e, skill: e.skill + gain, status: "Прошёл обучение" }
      : e
    ));
    setNotice(`${employee.name} прошёл двухдневное обучение: квалификация +${gain}, расходы ${money(trainingCost)}.`);
  }
  const premisesList = [
    {name:"Гараж",rent:150,move:0,turnover:0,capacity:3,desc:"Стартовое помещение. Дёшево, но тесно."},
    {name:"Небольшой офис",rent:1200,move:6500,turnover:150000,capacity:12,desc:"Первое рабочее пространство для растущей команды."},
    {name:"Бизнес-центр",rent:6500,move:35000,turnover:1500000,capacity:45,desc:"Отдельные зоны и место для нескольких отделов."},
    {name:"Вершина бизнес-центра",rent:22000,move:150000,turnover:10000000,capacity:120,desc:"Престижная штаб-квартира крупной компании."}
  ];
  function advanceMonth() {
    const payroll = employees.reduce((s,e)=>s+e.salary,0);
    const rent = premisesList[premises].rent;
    const due = payroll + rent;
    if(cash < due) { setNotice(`Недостаточно денег для закрытия месяца. Требуется ${money(due)}, доступно ${money(cash)}. Есть риск неплатёжеспособности.`); return; }
    setCash(v=>v-due);
    setMoneyFlow(v=>v+due);
    setDate(d=>new Date(d.getFullYear(),d.getMonth()+1,1));
    setNotice(`Месяц закрыт. Зарплаты: ${money(payroll)}; аренда: ${money(rent)}. Списано ${money(due)}.`);
  }
  function movePremises(next:number) {
    const p=premisesList[next];
    if(next!==premises+1) return;
    if(moneyFlow<p.turnover){setNotice(`Переезд пока недоступен: нужен совокупный денежный поток ${money(p.turnover)}. Текущий — ${money(moneyFlow)}.`);return;}
    if(cash<p.move){setNotice(`Не хватает средств на переезд: требуется ${money(p.move)}.`);return;}
    setCash(v=>v-p.move);setMoneyFlow(v=>v+p.move);setPremises(next);
    setNotice(`Компания переехала: ${p.name}. Аренда теперь ${money(p.rent)} в месяц.`);
  }
  function startResearch(id:string) {
    if(!startedResearch.includes(id)){setStartedResearch(p=>[...p,id]);setResearchProgress(p=>({...p,[id]:0}));}
    else setResearchProgress(p=>({...p,[id]:Math.min(100,(p[id]??0)+10)}));
    setNotice(startedResearch.includes(id)?"Исследование продвинулось на 10%.":"Исследование добавлено в план.");
  }
  if(!company) return <main className="onboard"><div className="onboard-card"><div className="onboard-mark">T</div><div className="eyebrow">TECH BUSINESS SIMULATOR</div><h1>Построй свою<br/>технологическую империю.</h1><p>Начни с малого. Создавай устройства, собирай команду, изучай технологии и меняй рынок. История компании начинается с её имени.</p><label className="field-label" htmlFor="company">Название компании</label><input id="company" className="text-input" placeholder="Например, Nova Technologies" value={companyInput} onChange={e=>setCompanyInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&companyInput.trim())setCompany(companyInput.trim())}}/><button className="primary-btn" onClick={()=>companyInput.trim()&&setCompany(companyInput.trim())}>Создать компанию <ChevronRight size={15} style={{verticalAlign:"middle",marginLeft:5}}/></button><div className="muted" style={{fontSize:10,marginTop:16}}>01.01.1999 · Стартовый капитал $100,000 · Гараж · Без сотрудников</div></div></main>;

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">T</div><div><div className="brand-name">TECH BUSINESS</div><div className="brand-sub">Corporate simulator</div></div></div>
      <div className="nav-label">Управление</div><div className="nav-wrap">
        <button className={`nav-button ${tab==="overview"?"active":""}`} onClick={()=>setTab("overview")}><LayoutDashboard size={16}/>Обзор</button>
        <button className={`nav-button ${tab==="company"?"active":""}`} onClick={()=>setTab("company")}><Building2 size={16}/>Компания</button>
        <button className={`nav-button ${tab==="design"?"active":""}`} onClick={()=>setTab("design")}><Package size={16}/>Дизайн</button>
        <button className={`nav-button ${tab==="research"?"active":""}`} onClick={()=>setTab("research")}><FlaskConical size={16}/>Древо изучения</button>
      </div>
      <div className="sidebar-bottom"><div style={{display:"flex",alignItems:"center",gap:7,color:"#c4d0dc",marginBottom:5}}><span className="legend-dot"/>Симуляция активна</div>Кампания 1999 · Старт в гараже</div>
    </aside>
    <main className="main">
      <header className="topbar"><div><div className="eyebrow">Корпоративный центр / {company}</div><h1 className="page-title">{activeTab}</h1></div><div className="top-meta"><div className="pill"><Clock3 size={12} style={{verticalAlign:"middle",marginRight:6}}/>{date.toLocaleDateString("ru-RU",{day:"2-digit",month:"2-digit",year:"numeric"})}</div><div className="pill">{money(cash)}</div><button className="secondary-btn" onClick={advanceMonth}>Закрыть месяц +1</button><div className="avatar">{company.slice(0,1).toUpperCase()}</div></div></header>
      {updateAvailable && <div className="update-banner" role="status"><div><strong>Доступна новая версия</strong><span>Обновление готово. Приложение перезапустится после установки.</span></div><button className="primary-btn" onClick={applyAvailableUpdate}>Обновить</button></div>}
      {notice&&<div className="pill" style={{marginBottom:14,borderColor:"#386c59",color:"#a9e8cf"}} role="status">{notice}<button aria-label="Закрыть уведомление" onClick={()=>setNotice("")} style={{marginLeft:12,color:"#a9e8cf",background:"none",border:0}}>×</button></div>}
      {tab==="overview"&&<>
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-label">Денежные средства</div><div className="stat-value">{money(cash)}</div><div className="stat-foot">Доступные денежные средства</div></div>
          <div className="stat-card"><div className="stat-label">Сотрудники</div><div className="stat-value">{employees.length}</div><div className="stat-foot">Найм по решению владельца</div></div>
          <div className="stat-card"><div className="stat-label">Устройства в разработке</div><div className="stat-value">0</div><div className="stat-foot">Активных проектов</div></div>
          <div className="stat-card"><div className="stat-label">Денежный поток</div><div className="stat-value">{money(moneyFlow)}</div><div className="stat-foot">Денежный поток накопительно</div></div>
        </div>
        <div className="dashboard-grid">
          <section className="panel office-panel"><div className="panel-head"><div><h2 className="panel-title">Рабочее пространство</h2><div className="panel-sub">Текущая проекция рабочего пространства</div></div><span className="tag">LIVE OFFICE</span></div>
            <SceneViewport className="office-viewport"><div className={premises===0?"office-scene garage-scene":"office-scene"}><div className="window"/><div className="shelf"/><div className="office-label">{premisesList[premises].name.toUpperCase()}</div>
              {employees.map((e,i)=><button type="button" key={e.id} className={`worker ${selectedEmployee===e.id?"worker-selected":""}`} style={{left:`${22+(i%3)*29}%`,top:`${55+(Math.floor(i/3))*30}%`}} onClick={()=>setSelectedEmployee(selectedEmployee===e.id?null:e.id)} aria-label={`Информация о сотруднике ${e.name}`}><span className="worker-head"/><span className="worker-body" style={{background:["#6c9d8b","#7186b3","#b08a69","#9a83b4"][i%4]}}/><span className="worker-name">{e.name.split(" ")[0]}</span><span className="worker-speech">{e.skill>=80?"Мне нравится сложная задача.":e.skill<60?"Нужно немного времени на обучение.":"Работаю над текущей задачей."}</span></button>)}
              {employees.map((e,i)=><div key={`desk-${e.id}`}><div className="desk" style={{left:`${12+(i%3)*29}%`,top:`${67+(Math.floor(i/3))*30}%`}}/><div className="chair" style={{left:`${16+(i%3)*29}%`,top:`${84+(Math.floor(i/3))*30}%`}}/></div>)}
            </div></SceneViewport>{selectedEmployee!==null&&employees.find(e=>e.id===selectedEmployee)&&<div className="employee-inspector"><button type="button" className="inspector-close" onClick={()=>setSelectedEmployee(null)}>×</button><div className="item-title">{employees.find(e=>e.id===selectedEmployee)!.name}</div><div className="item-sub">{employees.find(e=>e.id===selectedEmployee)!.role}</div><div className="mini-kpi"><span>Квалификация</span><b>{employees.find(e=>e.id===selectedEmployee)!.skill}/100</b></div><div className="mini-kpi"><span>Зарплата</span><b>{money(employees.find(e=>e.id===selectedEmployee)!.salary)}/мес.</b></div><div className="mini-kpi"><span>Текущая задача</span><b>{employees.find(e=>e.id===selectedEmployee)!.status}</b></div><div className="mini-kpi"><span>Настроение</span><b>{employees.find(e=>e.id===selectedEmployee)!.skill>=80?"Воодушевлён":employees.find(e=>e.id===selectedEmployee)!.skill<60?"Нуждается в поддержке":"Сосредоточен"}</b></div></div>}<div className="scene-legend"><span><i className="legend-dot"/>Сотрудники: {employees.length}</span><span><Monitor size={11} style={{verticalAlign:"middle",marginRight:4}}/>ПК: {employees.length}</span><span>Мест: {premisesList[premises].capacity}</span></div>
          </section>
          <section className="panel"><div className="panel-head"><div><h2 className="panel-title">События компании</h2><div className="panel-sub">Последние действия и обновления</div></div><span className="muted" style={{fontSize:10}}>Сегодня</span></div>
            <div className="activity-list"><div className="activity"><div className="activity-icon"><BriefcaseBusiness size={15}/></div><div><div className="activity-title">Компания основана</div><div className="activity-desc">{company} · 1 января 1999 года · гараж.</div></div></div><div className="activity"><div className="activity-icon"><Users size={15}/></div><div><div className="activity-title">Команда</div><div className="activity-desc">{employees.length===0?"Пока никого нет. Наймите первого сотрудника во вкладке «Компания».":employees.length+" сотрудник(ов) нанято."}</div></div></div><div className="activity"><div className="activity-icon"><Sparkles size={15}/></div><div><div className="activity-title">Стартовые условия</div><div className="activity-desc">01.01.1999 · гараж · $100 000 начального капитала.</div></div></div><div className="activity"><div className="activity-icon"><TrendingUp size={15}/></div><div><div className="activity-title">Следующий шаг</div><div className="activity-desc">Наймите сотрудников, определите направление и создайте первый продукт.</div></div></div></div>
          </section>
        </div>
      </>}
      "use client";

import { useEffect, useMemo, useState } from "react";
import { Building2, Cpu, FlaskConical, LayoutDashboard, Monitor, Package, Users, Wallet, TrendingUp, BriefcaseBusiness, Clock3, Sparkles, GraduationCap, Plus, ChevronRight, Smartphone, Music2, Radio, Laptop, Check, ArrowRight, X } from "lucide-react";

import ResearchTree from "./ResearchTree";
import SceneViewport from "./SceneViewport";

type Tab = "overview" | "company" | "design" | "research";
type Employee = { id: number; name: string; role: string; skill: number; salary: number; status: string };
type Candidate = { name: string; role: string; baseSkill: number };
type DeviceId = "pc" | "mp3" | "feature" | "fold";

const componentOptions = [
  { id: "cpu", name: "Процессор", options: [{name:"Intel Pentium II 350 MHz",cost:210},{name:"Intel Pentium III 450 MHz",cost:310},{name:"Intel Pentium III 600 MHz",cost:590}] },
  { id: "screen", name: "Монитор CRT", options: [{name:"15 дюймов · 1024×768",cost:145},{name:"17 дюймов · 1280×1024",cost:245},{name:"19 дюймов · профессиональный",cost:410}] },
  { id: "battery", name: "Оперативная память", options: [{name:"32 MB SDRAM",cost:42},{name:"64 MB SDRAM",cost:82},{name:"128 MB SDRAM",cost:175}] },
  { id: "camera", name: "Накопитель HDD", options: [{name:"4.3 GB IDE",cost:95},{name:"8.4 GB IDE",cost:145},{name:"13 GB IDE",cost:215}] },
  { id: "memory", name: "Видеокарта", options: [{name:"8 MB SGRAM",cost:95},{name:"16 MB SDRAM",cost:165},{name:"32 MB SDRAM",cost:285}] },
];
const deviceCatalog: { id: DeviceId; title: string; subtitle: string; era: string; icon: "pc" | "mp3" | "phone" | "fold" }[] = [
  { id: "pc", title: "Персональный компьютер", subtitle: "Рабочая станция", era: "1999", icon: "pc" },
  { id: "mp3", title: "MP3-плеер", subtitle: "Карманная музыка", era: "1999", icon: "mp3" },
  { id: "feature", title: "Кнопочный телефон", subtitle: "Мобильная связь", era: "1999", icon: "phone" },
  { id: "fold", title: "Складной телефон", subtitle: "Раскладной корпус", era: "1999", icon: "fold" },
];
const productComponents: Record<DeviceId, typeof componentOptions> = {
  pc: componentOptions,
  mp3: [
    { id: "flash", name: "Флеш-память", options: [{name:"16 MB NAND",cost:38},{name:"32 MB NAND",cost:58},{name:"64 MB NAND",cost:98}] },
    { id: "display", name: "Дисплей", options: [{name:"Монохромный LCD",cost:18},{name:"Улучшенный LCD",cost:32},{name:"Графический LCD",cost:54}] },
    { id: "audio", name: "Аудиотракт", options: [{name:"Базовый DAC",cost:14},{name:"Стерео DAC",cost:28},{name:"Hi-Fi DAC",cost:48}] },
    { id: "battery", name: "Питание", options: [{name:"2 часа работы",cost:12},{name:"5 часов работы",cost:21},{name:"8 часов работы",cost:34}] },
    { id: "body", name: "Корпус", options: [{name:"ABS пластик",cost:16},{name:"Усиленный пластик",cost:29},{name:"Алюминиевая вставка",cost:47}] },
  ],
  feature: [
    { id: "screen", name: "Экран", options: [{name:"Монохромный 2 строки",cost:22},{name:"Монохромный графический",cost:38},{name:"Цветной STN",cost:88}] },
    { id: "keypad", name: "Клавиатура", options: [{name:"Резиновая клавиатура",cost:12},{name:"Мембранная с подсветкой",cost:25},{name:"Раздельные клавиши",cost:39}] },
    { id: "radio", name: "Радиомодуль", options: [{name:"GSM 900",cost:72},{name:"GSM 900/1800",cost:112},{name:"GSM dual-band улучшенный",cost:158}] },
    { id: "battery", name: "Аккумулятор", options: [{name:"NiMH базовый",cost:18},{name:"Li-ion стандартный",cost:31},{name:"Li-ion увеличенный",cost:49}] },
    { id: "shell", name: "Корпус", options: [{name:"Компактный ABS",cost:20},{name:"Ударопрочный ABS",cost:36},{name:"Магниевый каркас",cost:68}] },
  ],
  fold: [
    { id: "display", name: "Внутренний дисплей", options: [{name:"Монохромный LCD",cost:34},{name:"Графический LCD",cost:62},{name:"Цветной STN",cost:118}] },
    { id: "hinge", name: "Шарнир", options: [{name:"Пластиковый механизм",cost:28},{name:"Усиленный шарнир",cost:54},{name:"Металлический прецизионный",cost:92}] },
    { id: "radio", name: "Радиомодуль", options: [{name:"GSM 900",cost:76},{name:"GSM 900/1800",cost:118},{name:"Dual-band с улучшенной антенной",cost:166}] },
    { id: "battery", name: "Аккумулятор", options: [{name:"NiMH компактный",cost:20},{name:"Li-ion стандартный",cost:34},{name:"Li-ion повышенной ёмкости",cost:53}] },
    { id: "shell", name: "Корпус", options: [{name:"Поликарбонат",cost:28},{name:"Двухцветный ABS",cost:46},{name:"Магниевый каркас",cost:82}] },
  ],
};
const interviewQuestions = [
  { title: "Расскажите о сложной задаче, с которой вы столкнулись.", hint: "Что вы делаете, когда готового решения нет?", answers: [{label:"Разбиваю задачу на этапы и проверяю гипотезы",score:2},{label:"Сначала ищу похожие решения и советуюсь",score:1},{label:"Пробую несколько быстрых вариантов",score:0}] },
  { title: "Как вы работаете с командой?", hint: "Нам важно понять ваш рабочий стиль.", answers: [{label:"Делюсь знаниями и помогаю коллегам",score:2},{label:"Самостоятельно отвечаю за свой участок",score:1},{label:"Предпочитаю получать точные инструкции",score:0}] },
  { title: "Проект отстаёт от графика. Ваши действия?", hint: "Представьте, что до релиза осталось совсем мало времени.", answers: [{label:"Сообщаю о рисках и предлагаю новый план",score:2},{label:"Сокращаю второстепенные задачи",score:1},{label:"Стараюсь наверстать время самостоятельно",score:0}] },
];
const money = (n: number) => "$" + n.toLocaleString("en-US");

export default function Home() {
  const [company, setCompany] = useState("");
  const [companyInput, setCompanyInput] = useState("");
  const [tab, setTab] = useState<Tab>("overview");
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [cash, setCash] = useState(100000);
  const [moneyFlow, setMoneyFlow] = useState(100000);
  const [date, setDate] = useState(new Date(1999,0,1));
  const [premises, setPremises] = useState(0);
  const [pc, setPc] = useState("IBM Aptiva · базовый");
  const [newRole, setNewRole] = useState("Инженер-разработчик");
  const [qualityTarget, setQualityTarget] = useState(55);
  const [designName, setDesignName] = useState("Домашний ПК");
  const [selected, setSelected] = useState<Record<string, number>>({cpu:1,screen:1,battery:1,camera:1,memory:1});
  const [price, setPrice] = useState(999);
  const [startedResearch, setStartedResearch] = useState<string[]>([]);
  const [researchProgress, setResearchProgress] = useState<Record<string, number>>({});
  const [notice, setNotice] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<number | null>(null);
  const [unlockedTech, setUnlockedTech] = useState<string[]>([]);
  const [activeDevice, setActiveDevice] = useState<DeviceId>("pc");
  const [interviewCandidate, setInterviewCandidate] = useState<Candidate | null>(null);
  const [interviewStep, setInterviewStep] = useState(0);
  const [interviewScore, setInterviewScore] = useState(0);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [applyUpdateRequested, setApplyUpdateRequested] = useState(false);
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    let mounted = true;
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === "APP_UPDATE_AVAILABLE" && mounted) setUpdateAvailable(true);
      if (event.data?.type === "APP_UPDATE_APPLIED") window.location.reload();
    };
    const onControllerChange = () => {
      if (applyUpdateRequested) window.location.reload();
    };
    const onOnline = () => navigator.serviceWorker.controller?.postMessage({ type: "CHECK_FOR_UPDATE" });
    navigator.serviceWorker.addEventListener("message", onMessage);
    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);
    window.addEventListener("online", onOnline);
    navigator.serviceWorker.register(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/sw.js`, {
      scope: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`,
    }).then((registration) => {
      const worker = registration.active ?? registration.waiting ?? registration.installing;
      worker?.postMessage({ type: "CHECK_FOR_UPDATE" });

    }).catch(() => undefined);
    return () => {
      mounted = false;
      navigator.serviceWorker.removeEventListener("message", onMessage);
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
      window.removeEventListener("online", onOnline);
    };
  }, [applyUpdateRequested]);
  function applyAvailableUpdate() {
    setApplyUpdateRequested(true);
    navigator.serviceWorker?.getRegistration().then((registration) => {
      if (registration?.waiting) registration.waiting.postMessage({ type: "SKIP_WAITING" });
      else if (navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({ type: "APPLY_UPDATE" });
      else window.location.reload();
    });
  }
  const activeComponents = productComponents[activeDevice];
  const availableDevices = deviceCatalog.filter(device => device.id === "pc" || unlockedTech.includes(device.id));
  const cost = useMemo(() => activeComponents.reduce((sum, component) => sum + component.options[selected[`${activeDevice}-${component.id}`] ?? 0].cost, 0) + 24, [activeComponents, activeDevice, selected]);
  const activeTab = ({overview:"Обзор",company:"Компания",design:"Дизайн",research:"Древо изучения"} as const)[tab];

  function startInterview() {
    const names = ["Алексей Морозов","Мира Волкова","Даниил Ким","Екатерина Орлова","Марк Соколов","Артём Беляев","София Лебедева","Иван Фёдоров"];
    const candidate = { name: names[employees.length % names.length], role: newRole, baseSkill: 52 + ((employees.length * 7) % 17) };
    setInterviewCandidate(candidate);
    setInterviewStep(0);
    setInterviewScore(0);
  }
  function finishInterview() {
    if (!interviewCandidate) return;
    const skill = Math.min(95, interviewCandidate.baseSkill + interviewScore * 5);
    const base: Record<string,number> = {"Инженер-разработчик":1250,"Учёный-исследователь":1550,"Маркетолог":1050,"Специалист производства":900};
    const salary = Math.round((base[interviewCandidate.role] ?? 1000) * (0.55 + skill / 100));
    setEmployees(prev => [...prev, { id: Date.now(), name: interviewCandidate.name, role: interviewCandidate.role, skill, salary, status: "Ожидает назначения задачи" }]);
    setNotice(`${interviewCandidate.name} принят(а) по итогам собеседования. Квалификация ${skill}/100, зарплата ${money(salary)} в месяц.`);
    setInterviewCandidate(null);
  }
  function train(employeeId:number) {
    const employee = employees.find(e => e.id === employeeId);
    if (!employee || employee.skill >= 100) return;
    const trainingCost = 250;
    if (cash < trainingCost) {
      setNotice(`Недостаточно средств на обучение. Требуется ${money(trainingCost)}, доступно ${money(cash)}.`);
      return;
    }
    const gain = Math.min(5, 100 - employee.skill);
    setCash(v => v - trainingCost);
    setDate(d => new Date(d.getFullYear(), d.getMonth(), d.getDate() + 2));
    setEmployees(prev => prev.map(e => e.id === employeeId
      ? { ...e, skill: e.skill + gain, status: "Прошёл обучение" }
      : e
    ));
    setNotice(`${employee.name} прошёл двухдневное обучение: квалификация +${gain}, расходы ${money(trainingCost)}.`);
  }
  const premisesList = [
    {name:"Гараж",rent:150,move:0,turnover:0,capacity:3,desc:"Стартовое помещение. Дёшево, но тесно."},
    {name:"Небольшой офис",rent:1200,move:6500,turnover:150000,capacity:12,desc:"Первое рабочее пространство для растущей команды."},
    {name:"Бизнес-центр",rent:6500,move:35000,turnover:1500000,capacity:45,desc:"Отдельные зоны и место для нескольких отделов."},
    {name:"Вершина бизнес-центра",rent:22000,move:150000,turnover:10000000,capacity:120,desc:"Престижная штаб-квартира крупной компании."}
  ];
  function advanceMonth() {
    const payroll = employees.reduce((s,e)=>s+e.salary,0);
    const rent = premisesList[premises].rent;
    const due = payroll + rent;
    if(cash < due) { setNotice(`Недостаточно денег для закрытия месяца. Требуется ${money(due)}, доступно ${money(cash)}. Есть риск неплатёжеспособности.`); return; }
    setCash(v=>v-due);
    setMoneyFlow(v=>v+due);
    setDate(d=>new Date(d.getFullYear(),d.getMonth()+1,1));
    setNotice(`Месяц закрыт. Зарплаты: ${money(payroll)}; аренда: ${money(rent)}. Списано ${money(due)}.`);
  }
  function movePremises(next:number) {
    const p=premisesList[next];
    if(next!==premises+1) return;
    if(moneyFlow<p.turnover){setNotice(`Переезд пока недоступен: нужен совокупный денежный поток ${money(p.turnover)}. Текущий — ${money(moneyFlow)}.`);return;}
    if(cash<p.move){setNotice(`Не хватает средств на переезд: требуется ${money(p.move)}.`);return;}
    setCash(v=>v-p.move);setMoneyFlow(v=>v+p.move);setPremises(next);
    setNotice(`Компания переехала: ${p.name}. Аренда теперь ${money(p.rent)} в месяц.`);
  }
  function startResearch(id:string) {
    if(!startedResearch.includes(id)){setStartedResearch(p=>[...p,id]);setResearchProgress(p=>({...p,[id]:0}));}
    else setResearchProgress(p=>({...p,[id]:Math.min(100,(p[id]??0)+10)}));
    setNotice(startedResearch.includes(id)?"Исследование продвинулось на 10%.":"Исследование добавлено в план.");
  }
  if(!company) return <main className="onboard"><div className="onboard-card"><div className="onboard-mark">T</div><div className="eyebrow">TECH BUSINESS SIMULATOR</div><h1>Построй свою<br/>технологическую империю.</h1><p>Начни с малого. Создавай устройства, собирай команду, изучай технологии и меняй рынок. История компании начинается с её имени.</p><label className="field-label" htmlFor="company">Название компании</label><input id="company" className="text-input" placeholder="Например, Nova Technologies" value={companyInput} onChange={e=>setCompanyInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&companyInput.trim())setCompany(companyInput.trim())}}/><button className="primary-btn" onClick={()=>companyInput.trim()&&setCompany(companyInput.trim())}>Создать компанию <ChevronRight size={15} style={{verticalAlign:"middle",marginLeft:5}}/></button><div className="muted" style={{fontSize:10,marginTop:16}}>01.01.1999 · Стартовый капитал $100,000 · Гараж · Без сотрудников</div></div></main>;

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">T</div><div><div className="brand-name">TECH BUSINESS</div><div className="brand-sub">Corporate simulator</div></div></div>
      <div className="nav-label">Управление</div><div className="nav-wrap">
        <button className={`nav-button ${tab==="overview"?"active":""}`} onClick={()=>setTab("overview")}><LayoutDashboard size={16}/>Обзор</button>
        <button className={`nav-button ${tab==="company"?"active":""}`} onClick={()=>setTab("company")}><Building2 size={16}/>Компания</button>
        <button className={`nav-button ${tab==="design"?"active":""}`} onClick={()=>setTab("design")}><Package size={16}/>Дизайн</button>
        <button className={`nav-button ${tab==="research"?"active":""}`} onClick={()=>setTab("research")}><FlaskConical size={16}/>Древо изучения</button>
      </div>
      <div className="sidebar-bottom"><div style={{display:"flex",alignItems:"center",gap:7,color:"#c4d0dc",marginBottom:5}}><span className="legend-dot"/>Симуляция активна</div>Кампания 1999 · Старт в гараже</div>
    </aside>
    <main className="main">
      <header className="topbar"><div><div className="eyebrow">Корпоративный центр / {company}</div><h1 className="page-title">{activeTab}</h1></div><div className="top-meta"><div className="pill"><Clock3 size={12} style={{verticalAlign:"middle",marginRight:6}}/>{date.toLocaleDateString("ru-RU",{day:"2-digit",month:"2-digit",year:"numeric"})}</div><div className="pill">{money(cash)}</div><button className="secondary-btn" onClick={advanceMonth}>Закрыть месяц +1</button><div className="avatar">{company.slice(0,1).toUpperCase()}</div></div></header>
      {updateAvailable && <div className="update-banner" role="status"><div><strong>Доступна новая версия</strong><span>Обновление готово. Приложение перезапустится после установки.</span></div><button className="primary-btn" onClick={applyAvailableUpdate}>Обновить</button></div>}
      {notice&&<div className="pill" style={{marginBottom:14,borderColor:"#386c59",color:"#a9e8cf"}} role="status">{notice}<button aria-label="Закрыть уведомление" onClick={()=>setNotice("")} style={{marginLeft:12,color:"#a9e8cf",background:"none",border:0}}>×</button></div>}
      {tab==="overview"&&<>
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-label">Денежные средства</div><div className="stat-value">{money(cash)}</div><div className="stat-foot">Доступные денежные средства</div></div>
          <div className="stat-card"><div className="stat-label">Сотрудники</div><div className="stat-value">{employees.length}</div><div className="stat-foot">Найм по решению владельца</div></div>
          <div className="stat-card"><div className="stat-label">Устройства в разработке</div><div className="stat-value">0</div><div className="stat-foot">Активных проектов</div></div>
          <div className="stat-card"><div className="stat-label">Денежный поток</div><div className="stat-value">{money(moneyFlow)}</div><div className="stat-foot">Денежный поток накопительно</div></div>
        </div>
        <div className="dashboard-grid">
          <section className="panel office-panel"><div className="panel-head"><div><h2 className="panel-title">Рабочее пространство</h2><div className="panel-sub">Текущая проекция рабочего пространства</div></div><span className="tag">LIVE OFFICE</span></div>
            <SceneViewport className="office-viewport"><div className={premises===0?"office-scene garage-scene":"office-scene"}><div className="window"/><div className="shelf"/><div className="office-label">{premisesList[premises].name.toUpperCase()}</div>
              {employees.map((e,i)=><button type="button" key={e.id} className={`worker ${selectedEmployee===e.id?"worker-selected":""}`} style={{left:`${22+(i%3)*29}%`,top:`${55+(Math.floor(i/3))*30}%`}} onClick={()=>setSelectedEmployee(selectedEmployee===e.id?null:e.id)} aria-label={`Информация о сотруднике ${e.name}`}><span className="worker-head"/><span className="worker-body" style={{background:["#6c9d8b","#7186b3","#b08a69","#9a83b4"][i%4]}}/><span className="worker-name">{e.name.split(" ")[0]}</span><span className="worker-speech">{e.skill>=80?"Мне нравится сложная задача.":e.skill<60?"Нужно немного времени на обучение.":"Работаю над текущей задачей."}</span></button>)}
              {employees.map((e,i)=><div key={`desk-${e.id}`}><div className="desk" style={{left:`${12+(i%3)*29}%`,top:`${67+(Math.floor(i/3))*30}%`}}/><div className="chair" style={{left:`${16+(i%3)*29}%`,top:`${84+(Math.floor(i/3))*30}%`}}/></div>)}
            </div></SceneViewport>{selectedEmployee!==null&&employees.find(e=>e.id===selectedEmployee)&&<div className="employee-inspector"><button type="button" className="inspector-close" onClick={()=>setSelectedEmployee(null)}>×</button><div className="item-title">{employees.find(e=>e.id===selectedEmployee)!.name}</div><div className="item-sub">{employees.find(e=>e.id===selectedEmployee)!.role}</div><div className="mini-kpi"><span>Квалификация</span><b>{employees.find(e=>e.id===selectedEmployee)!.skill}/100</b></div><div className="mini-kpi"><span>Зарплата</span><b>{money(employees.find(e=>e.id===selectedEmployee)!.salary)}/мес.</b></div><div className="mini-kpi"><span>Текущая задача</span><b>{employees.find(e=>e.id===selectedEmployee)!.status}</b></div><div className="mini-kpi"><span>Настроение</span><b>{employees.find(e=>e.id===selectedEmployee)!.skill>=80?"Воодушевлён":employees.find(e=>e.id===selectedEmployee)!.skill<60?"Нуждается в поддержке":"Сосредоточен"}</b></div></div>}<div className="scene-legend"><span><i className="legend-dot"/>Сотрудники: {employees.length}</span><span><Monitor size={11} style={{verticalAlign:"middle",marginRight:4}}/>ПК: {employees.length}</span><span>Мест: {premisesList[premises].capacity}</span></div>
          </section>
          <section className="panel"><div className="panel-head"><div><h2 className="panel-title">События компании</h2><div className="panel-sub">Последние действия и обновления</div></div><span className="muted" style={{fontSize:10}}>Сегодня</span></div>
            <div className="activity-list"><div className="activity"><div className="activity-icon"><BriefcaseBusiness size={15}/></div><div><div className="activity-title">Компания основана</div><div className="activity-desc">{company} · 1 января 1999 года · гараж.</div></div></div><div className="activity"><div className="activity-icon"><Users size={15}/></div><div><div className="activity-title">Команда</div><div className="activity-desc">{employees.length===0?"Пока никого нет. Наймите первого сотрудника во вкладке «Компания».":employees.length+" сотрудник(ов) нанято."}</div></div></div><div className="activity"><div className="activity-icon"><Sparkles size={15}/></div><div><div className="activity-title">Стартовые условия</div><div className="activity-desc">01.01.1999 · гараж · $100 000 начального капитала.</div></div></div><div className="activity"><div className="activity-icon"><TrendingUp size={15}/></div><div><div className="activity-title">Следующий шаг</div><div className="activity-desc">Наймите сотрудников, определите направление и создайте первый продукт.</div></div></div></div>
          </section>
        </div>
      </>}
              <section className="panel hiring-panel"><div className="panel-head"><div><h2 className="panel-title">Подбор команды</h2><div className="panel-sub">Не просто найм — знакомство с будущим коллегой</div></div><span className="tag">{employees.length} В КОМАНДЕ</span></div>
          <div className="hiring-intro"><div className="hiring-orbit"><Users size={27}/><span/></div><div><div className="item-title">Открытая вакансия</div><div className="item-sub">Выбери направление, затем проведи короткое собеседование.</div></div></div>
          <label className="field-label">Должность</label><select className="select-input" value={newRole} onChange={e=>setNewRole(e.target.value)}><option>Инженер-разработчик</option><option>Учёный-исследователь</option><option>Маркетолог</option><option>Специалист производства</option></select>
          <div className="mini-kpi"><span>Ориентир по зарплате</span><b>{money(Math.round(({ "Инженер-разработчик":1250,"Учёный-исследователь":1550,"Маркетолог":1050,"Специалист производства":900 } as Record<string,number>)[newRole]*1.15))}/мес.</b></div>
          <button className="primary-btn interview-start" style={{width:"100%",marginTop:12}} onClick={startInterview}><Users size={15}/> Начать собеседование <ArrowRight size={15}/></button>
          <div className="team-roster"><div className="roster-heading">Текущая команда <span>{employees.length}</span></div>{employees.length===0?<p className="empty-note">Пока вы работаете в одиночку. Первый сотрудник появится здесь после успешного собеседования.</p>:employees.map(e=><div className="employee-row" key={e.id}><div className="employee-avatar">{e.name.slice(0,1)}</div><div style={{minWidth:0,flex:1}}><div className="item-title">{e.name}</div><div className="item-sub">{e.role} · {money(e.salary)}/мес.</div><div className="progress"><span style={{width:`${e.skill}%`}}/></div><div className="item-sub">Квалификация: {e.skill}/100 · {e.status}</div></div><button className="secondary-btn" onClick={()=>train(e.id)} disabled={e.skill>=100}><GraduationCap size={13}/> Тренировать</button></div>)}</div>
          {interviewCandidate && <div className="interview-overlay" role="dialog" aria-modal="true" aria-label="Собеседование с кандидатом"><div className="interview-card"><button className="interview-close" aria-label="Закрыть" onClick={()=>setInterviewCandidate(null)}><X size={18}/></button><div className="interview-kicker">TALENT ACQUISITION · 1999</div><div className="interview-hero"><div className="candidate-avatar">{interviewCandidate.name.split(" ").map(part=>part[0]).slice(0,2).join("")}</div><div><h2>{interviewCandidate.name}</h2><p>{interviewCandidate.role} · первичное интервью</p></div><span className="candidate-status">КАНДИДАТ</span></div><div className="interview-progress"><span style={{width:`${Math.min(100,(interviewStep/3)*100)}%`}}/></div>{interviewStep<3 ? <><div className="interview-step">ВОПРОС {interviewStep+1} / 3</div><h3>{interviewQuestions[interviewStep].title}</h3><p className="interview-hint">{interviewQuestions[interviewStep].hint}</p><div className="interview-answers">{interviewQuestions[interviewStep].answers.map((answer,index)=><button key={answer.label} className="interview-answer" onClick={()=>{setInterviewScore(score=>score+answer.score);setInterviewStep(step=>step+1);}}><span className="answer-index">0{index+1}</span><span>{answer.label}</span><ArrowRight size={15}/></button>)}</div></> : <><div className="interview-result"><div className="result-ring"><strong>{Math.min(95,interviewCandidate.baseSkill+interviewScore*5)}</strong><span> / 100</span></div><div><div className="interview-step">ИТОГ СОБЕСЕДОВАНИЯ</div><h3>{interviewScore>=5?"Сильный кандидат":interviewScore>=3?"Хороший потенциал":"Есть потенциал для роста"}</h3><p className="interview-hint">Ответы показали подход к решению задач, командной работе и ответственности.</p></div></div><div className="mini-kpi"><span>Ожидаемая зарплата</span><b>{money(Math.round(({ "Инженер-разработчик":1250,"Учёный-исследователь":1550,"Маркетолог":1050,"Специалист производства":900 } as Record<string,number>)[interviewCandidate.role]*(0.55+Math.min(95,interviewCandidate.baseSkill+interviewScore*5)/100)))}/мес.</b></div><div className="interview-actions"><button className="secondary-btn" onClick={()=>setInterviewCandidate(null)}>Отказать</button><button className="primary-btn" onClick={finishInterview}>Предложить контракт <ArrowRight size={15}/></button></div></>}</div></div>}
        </section>
        <section className="panel"><div className="panel-head"><div><h2 className="panel-title">Оборудование офиса</h2><div className="panel-sub">Модель компьютера для рабочих мест</div></div><Monitor size={17} color="#8be0bd"/></div>
          <div className="mini-kpi"><span>Текущее помещение</span><b>{premisesList[premises].name}</b></div><div className="mini-kpi"><span>Аренда / месяц</span><b>{money(premisesList[premises].rent)}</b></div><label className="field-label">Компьютер по умолчанию</label><select className="select-input" value={pc} onChange={e=>setPc(e.target.value)}><option>IBM Aptiva · базовый</option><option>Самосборный Pentium II</option><option>Рабочая станция Pentium III</option></select>
          <div style={{marginTop:16}} className="mini-kpi"><span>Стоимость при покупке готового ПК</span><b>$1,200</b></div><div className="mini-kpi"><span>Себестоимость собственной сборки</span><b className="positive">$640</b></div><div className="mini-kpi"><span>Выбранная модель</span><b>{pc}</b></div><div className="mini-kpi"><span>Автоматическая комплектация</span><b className="positive">Включена</b></div>
          <div style={{marginTop:18,padding:12,background:"#17251f",borderRadius:8,border:"1px solid #2d5545"}}><div className="item-title positive">Собственные компьютеры</div><div className="item-sub" style={{lineHeight:1.6}}>Если выбранная модель собирается вашей компанией, при установке рабочего места списывается себестоимость компонентов, а не розничная цена ПК.</div></div>
        </section>
        <section className="panel"><h2 className="panel-title">Финансы и структура</h2><div className="mini-kpi"><span>Денежные средства</span><b>{money(cash)}</b></div><div className="mini-kpi"><span>Фонд оплаты труда / мес.</span><b>{money(employees.reduce((s,e)=>s+e.salary,0))}</b></div><div className="mini-kpi"><span>Аренда / мес.</span><b>{money(premisesList[premises].rent)}</b></div><div className="mini-kpi"><span>Постоянные расходы / мес.</span><b>{money(employees.reduce((s,e)=>s+e.salary,0)+premisesList[premises].rent)}</b></div><div className="mini-kpi"><span>Офисные места</span><b>{employees.length}</b></div><div className="mini-kpi"><span>Модель ПК</span><b>{pc}</b></div></section>
        <section className="panel"><h2 className="panel-title">Переезд и расширение</h2><p className="empty-note">Доступность зависит и от свободных денег, и от совокупного оборота компании. Здесь учитывается суммарный объём проведённых компанией денежных операций, а не остаток на счёте.</p>{premisesList.map((p,i)=><div className="employee-row" key={p.name}><div style={{flex:1}}><div className="item-title">{p.name} {i===premises?"· Текущее":""}</div><div className="item-sub">{p.desc}</div><div className="item-sub">Переезд: {money(p.move)} · Порог денежного потока: {money(p.turnover)} · Аренда: {money(p.rent)}/мес.</div></div>{i===premises?<span className="tag">ТЕКУЩЕЕ</span>:<button className="secondary-btn" disabled={i!==premises+1} onClick={()=>movePremises(i)}>Переехать</button>}</div>)}</section><section className="panel"><h2 className="panel-title">Развитие персонала</h2><p className="empty-note">Тренировки повышают квалификацию, но требуют времени и денег. В следующих итерациях добавим специализации, усталость, опыт, производительность и влияние обучения на сроки проектов.</p></section>
      </div>}
      {tab==="design"&&<div className="design-studio">
        <div className="studio-heading"><div><div className="eyebrow">PRODUCT LAB / CONCEPT DESIGN</div><h2>Лаборатория устройств</h2><p>Выбери класс продукта, собери конфигурацию и оцени её экономику.</p></div><div className="studio-counter"><span>{availableDevices.length}</span><small>ОТКРЫТО<br/>НАПРАВЛЕНИЙ</small></div></div>
        <div className="device-tabs">{availableDevices.map(device=><button key={device.id} className={activeDevice===device.id?"device-tab active":"device-tab"} onClick={()=>{setActiveDevice(device.id);setDesignName(device.id==="pc"?"Домашний ПК":device.title);}}><span className="device-tab-icon">{device.icon==="pc"?<Laptop/>:device.icon==="mp3"?<Music2/>:<Smartphone/>}</span><span><strong>{device.title}</strong><small>{device.subtitle}</small></span><Check className="device-tab-check"/></button>)}</div>
        <div className="studio-grid">
          <section className="studio-preview panel">
            <div className="panel-head"><div><h2 className="panel-title">Визуальный прототип</h2><div className="panel-sub">Предпросмотр меняется вместе с конфигурацией</div></div><span className="tag">{deviceCatalog.find(d=>d.id===activeDevice)?.era} · CONCEPT</span></div>
            <div className={`product-stage product-${activeDevice}`}><div className="stage-glow"/><div className="product-render"><div className="product-highlight"/><div className="product-screen"><span>{activeDevice==="pc"?"TECH / 99":activeDevice==="mp3"?"PLAY":activeDevice==="feature"?"TEL":"NOVA"}</span><i/></div><div className="product-detail"/></div><div className="stage-caption"><span>CONCEPT SERIES 01</span><b>{designName || "Без названия"}</b></div></div>
            <label className="field-label">Название устройства</label><input className="text-input" value={designName} onChange={e=>setDesignName(e.target.value)} maxLength={36}/>
            <div className="preview-specs"><div><span>Класс</span><b>{deviceCatalog.find(d=>d.id===activeDevice)?.title}</b></div><div><span>Компонентов</span><b>{activeComponents.length}</b></div><div><span>Поколение</span><b>1999</b></div></div>
          </section>
          <section className="studio-config panel"><div className="panel-head"><div><h2 className="panel-title">Комплектация</h2><div className="panel-sub">Компоненты и компромиссы конфигурации</div></div><span className="tag">BUILD</span></div>
            <div className="component-list">{activeComponents.map((component,index)=><div className="component-row" key={component.id} style={{animationDelay:`${index*55}ms`}}><div className="component-number">0{index+1}</div><div className="component-control"><label className="field-label" htmlFor={`component-${component.id}`}>{component.name}</label><select id={`component-${component.id}`} className="select-input" value={selected[`${activeDevice}-${component.id}`] ?? 0} onChange={e=>setSelected(prev=>({...prev,[`${activeDevice}-${component.id}`]:Number(e.target.value)}))}>{component.options.map((option,i)=><option value={i} key={option.name}>{option.name} — {money(option.cost)}</option>)}</select></div><div className="component-price">{money(component.options[selected[`${activeDevice}-${component.id}`] ?? 0].cost)}</div></div>)}</div>
          </section>
          <section className="studio-economics panel"><div className="panel-head"><div><h2 className="panel-title">Экономика концепта</h2><div className="panel-sub">Предварительная калькуляция на единицу</div></div><Wallet size={17}/></div>
            <div className="cost-total"><span>Себестоимость</span><strong>{money(cost)}</strong></div><div className="cost-breakdown"><div><span>Компоненты</span><b>{money(cost-24)}</b></div><div><span>Сборка и прочие расходы</span><b>$24</b></div></div>
            <label className="field-label">Планируемая цена продажи</label><div className="price-readout"><span>Розничная цена</span><strong>{money(Math.max(price,Math.ceil(cost*1.05)))}</strong></div><input className="range" type="range" min={Math.ceil(cost*1.05)} max={Math.max(1500,cost*4)} step="5" value={Math.max(price,Math.ceil(cost*1.05))} onChange={e=>setPrice(Number(e.target.value))}/>
            <div className="economics-metrics"><div><span>Валовая маржа</span><b>{Math.round((1-cost/Math.max(price,cost))*100)}%</b></div><div><span>Прибыль с единицы</span><b>{money(Math.max(0,price-cost))}</b></div></div>
            <button className="primary-btn save-concept" onClick={()=>setNotice(`Концепция «${designName}» сохранена. Тип: ${deviceCatalog.find(d=>d.id===activeDevice)?.title}; предварительная себестоимость: ${money(cost)}.`)}>Сохранить концепцию <ArrowRight size={15}/></button><p className="empty-note">Это концепт, а не готовый продукт. Для прототипа потребуются исследования, специалисты, поставщики и производственное оборудование.</p>
          </section>
        </div>
      </div>}
      {tab==="research"&&<ResearchTree onNotice={setNotice} unlocked={unlockedTech} onUnlockedChange={setUnlockedTech}/>}
    </main>
  </div>;
}
