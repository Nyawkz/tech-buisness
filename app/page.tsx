"use client";

import { useMemo, useState } from "react";
import { Building2, Cpu, FlaskConical, LayoutDashboard, Monitor, Package, Users, Wallet, TrendingUp, BriefcaseBusiness, Clock3, Sparkles, GraduationCap, Plus, ChevronRight } from "lucide-react";

type Tab = "overview" | "company" | "design" | "research";
type Employee = { id: number; name: string; role: string; skill: number; salary: number; status: string };

const initialEmployees: Employee[] = [
  { id: 1, name: "Алексей Морозов", role: "Инженер-разработчик", skill: 68, salary: 4200, status: "Разработка прототипа" },
  { id: 2, name: "Мира Волкова", role: "Промышленный дизайнер", skill: 82, salary: 3900, status: "Свободен" },
  { id: 3, name: "Даниил Ким", role: "Маркетолог", skill: 57, salary: 3100, status: "Анализ рынка" },
];
const componentOptions = [
  { id: "cpu", name: "Процессор", options: [{name:"Базовый 4-ядерный",cost:34},{name:"8-ядерный производительный",cost:78},{name:"Флагманский 12-ядерный",cost:142}] },
  { id: "screen", name: "Дисплей", options: [{name:"LCD 6.1″",cost:22},{name:"OLED 6.4″",cost:61},{name:"LTPO OLED 6.7″",cost:108}] },
  { id: "battery", name: "Аккумулятор", options: [{name:"3 800 мА·ч",cost:13},{name:"4 800 мА·ч",cost:19},{name:"5 500 мА·ч",cost:27}] },
  { id: "camera", name: "Камера", options: [{name:"12 Мп",cost:18},{name:"50 Мп",cost:42},{name:"108 Мп",cost:83}] },
  { id: "memory", name: "Память", options: [{name:"128 ГБ",cost:12},{name:"256 ГБ",cost:21},{name:"512 ГБ",cost:39}] },
];
const money = (n: number) => "$" + n.toLocaleString("en-US");

export default function Home() {
  const [company, setCompany] = useState("");
  const [companyInput, setCompanyInput] = useState("");
  const [tab, setTab] = useState<Tab>("overview");
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [pc, setPc] = useState("Office PC · базовый");
  const [newRole, setNewRole] = useState("Инженер-разработчик");
  const [designName, setDesignName] = useState("Project One");
  const [selected, setSelected] = useState<Record<string, number>>({cpu:1,screen:1,battery:1,camera:1,memory:1});
  const [price, setPrice] = useState(699);
  const [startedResearch, setStartedResearch] = useState<string[]>(["materials"]);
  const [researchProgress, setResearchProgress] = useState<Record<string, number>>({materials:18});
  const [notice, setNotice] = useState("");
  const cost = useMemo(() => componentOptions.reduce((sum,c)=>sum+c.options[selected[c.id] ?? 0].cost,0)+24, [selected]);
  const activeTab = ({overview:"Обзор",company:"Компания",design:"Дизайн",research:"Древо изучения"} as const)[tab];

  function hire() {
    const names = ["Екатерина Орлова","Марк Соколов","Артём Беляев","София Лебедева","Иван Фёдоров","Алина Павлова"];
    const name = names[(employees.length - initialEmployees.length) % names.length];
    const roleSalary: Record<string,number> = {"Инженер-разработчик":4200,"Учёный-исследователь":4600,"Маркетолог":3100,"Специалист производства":2800};
    setEmployees(prev=>[...prev,{id:Date.now(),name,role:newRole,skill:45,salary:roleSalary[newRole] ?? 3000,status:"Знакомится с командой"}]);
    setNotice("Сотрудник принят. Рабочее место и ПК назначены автоматически.");
  }
  function train(id:number) {
    setEmployees(prev=>prev.map(e=>e.id===id?{...e,skill:Math.min(100,e.skill+5)}:e));
    setNotice("Тренировка завершена: квалификация сотрудника повышена на 5 пунктов. Учтены расходы и время.");
  }
  function startResearch(id:string) {
    if(!startedResearch.includes(id)){setStartedResearch(p=>[...p,id]);setResearchProgress(p=>({...p,[id]:0}));}
    else setResearchProgress(p=>({...p,[id]:Math.min(100,(p[id]??0)+10)}));
    setNotice(startedResearch.includes(id)?"Исследование продвинулось на 10%.":"Исследование добавлено в план.");
  }
  if(!company) return <main className="onboard"><div className="onboard-card"><div className="onboard-mark">T</div><div className="eyebrow">TECH BUSINESS SIMULATOR</div><h1>Построй свою<br/>технологическую империю.</h1><p>Начни с малого. Создавай устройства, собирай команду, изучай технологии и меняй рынок. История компании начинается с её имени.</p><label className="field-label" htmlFor="company">Название компании</label><input id="company" className="text-input" placeholder="Например, Nova Technologies" value={companyInput} onChange={e=>setCompanyInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&companyInput.trim())setCompany(companyInput.trim())}}/><button className="primary-btn" onClick={()=>companyInput.trim()&&setCompany(companyInput.trim())}>Создать компанию <ChevronRight size={15} style={{verticalAlign:"middle",marginLeft:5}}/></button><div className="muted" style={{fontSize:10,marginTop:16}}>Новая игра · Песочница разработки</div></div></main>;

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">T</div><div><div className="brand-name">TECH BUSINESS</div><div className="brand-sub">Corporate simulator</div></div></div>
      <div className="nav-label">Управление</div><div className="nav-wrap">
        <button className={`nav-button ${tab==="overview"?"active":""}`} onClick={()=>setTab("overview")}><LayoutDashboard size={16}/>Обзор</button>
        <button className={`nav-button ${tab==="company"?"active":""}`} onClick={()=>setTab("company")}><Building2 size={16}/>Компания</button>
        <button className={`nav-button ${tab==="design"?"active":""}`} onClick={()=>setTab("design")}><Package size={16}/>Дизайн</button>
        <button className={`nav-button ${tab==="research"?"active":""}`} onClick={()=>setTab("research")}><FlaskConical size={16}/>Древо изучения</button>
      </div>
      <div className="sidebar-bottom"><div style={{display:"flex",alignItems:"center",gap:7,color:"#c4d0dc",marginBottom:5}}><span className="legend-dot"/>Симуляция активна</div>Версия прототипа 0.1.0<br/>Демо-сценарий · дата не выбрана</div>
    </aside>
    <main className="main">
      <header className="topbar"><div><div className="eyebrow">Корпоративный центр / {company}</div><h1 className="page-title">{activeTab}</h1></div><div className="top-meta"><div className="pill"><Clock3 size={12} style={{verticalAlign:"middle",marginRight:6}}/>Дата старта не выбрана</div><div className="pill">День 1 · ×1</div><div className="avatar">{company.slice(0,1).toUpperCase()}</div></div></header>
      {notice&&<div className="pill" style={{marginBottom:14,borderColor:"#386c59",color:"#a9e8cf"}}>{notice}<button onClick={()=>setNotice("")} style={{marginLeft:12,color:"#a9e8cf",background:"none",border:0}}>×</button></div>}
      {tab==="overview"&&<>
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-label">Денежные средства</div><div className="stat-value">$125,000</div><div className="stat-foot positive">Демо-значение</div></div>
          <div className="stat-card"><div className="stat-label">Сотрудники</div><div className="stat-value">{employees.length}</div><div className="stat-foot">3 отдела · {employees.length} рабочих мест</div></div>
          <div className="stat-card"><div className="stat-label">Устройства в разработке</div><div className="stat-value">1</div><div className="stat-foot">Project One · концепция</div></div>
          <div className="stat-card"><div className="stat-label">Рыночная стоимость</div><div className="stat-value">$125K</div><div className="stat-foot">Демо-значение</div></div>
        </div>
        <div className="dashboard-grid">
          <section className="panel"><div className="panel-head"><div><h2 className="panel-title">Офис компании</h2><div className="panel-sub">Текущая проекция рабочего пространства</div></div><span className="tag">LIVE OFFICE</span></div>
            <div className="office-scene"><div className="window"/><div className="shelf"/><div className="office-label">HQ · FLOOR 01</div>
              {employees.map((e,i)=><div key={e.id} className="worker" style={{left:`${22+(i%3)*29}%`,top:`${55+(Math.floor(i/3))*30}%`}}><div className="worker-head"/><div className="worker-body" style={{background:["#6c9d8b","#7186b3","#b08a69","#9a83b4"][i%4]}}/><div className="worker-name">{e.name.split(" ")[0]}</div></div>)}
              {employees.map((e,i)=><div key={`desk-${e.id}`}><div className="desk" style={{left:`${12+(i%3)*29}%`,top:`${67+(Math.floor(i/3))*30}%`}}/><div className="chair" style={{left:`${16+(i%3)*29}%`,top:`${84+(Math.floor(i/3))*30}%`}}/></div>)}
            </div><div className="scene-legend"><span><i className="legend-dot"/>Сотрудники: {employees.length}</span><span><Monitor size={11} style={{verticalAlign:"middle",marginRight:4}}/>ПК: {employees.length}</span><span>Загрузка офиса: 72%</span></div>
          </section>
          <section className="panel"><div className="panel-head"><div><h2 className="panel-title">События компании</h2><div className="panel-sub">Последние действия и обновления</div></div><span className="muted" style={{fontSize:10}}>Сегодня</span></div>
            <div className="activity-list"><div className="activity"><div className="activity-icon"><BriefcaseBusiness size={15}/></div><div><div className="activity-title">Компания основана</div><div className="activity-desc">{company} начинает работу. Первый день в бизнесе.</div></div></div><div className="activity"><div className="activity-icon"><Users size={15}/></div><div><div className="activity-title">Команда сформирована</div><div className="activity-desc">{employees.length} специалиста готовы к первым задачам.</div></div></div><div className="activity"><div className="activity-icon"><Sparkles size={15}/></div><div><div className="activity-title">Первый проект открыт</div><div className="activity-desc">Project One — концепция мобильного устройства.</div></div></div><div className="activity"><div className="activity-icon"><TrendingUp size={15}/></div><div><div className="activity-title">Следующий шаг</div><div className="activity-desc">Изучи технологии или собери первую конфигурацию устройства.</div></div></div></div>
          </section>
        </div>
      </>}
      {tab==="company"&&<div className="section-grid">
        <section className="panel"><div className="panel-head"><div><h2 className="panel-title">Команда</h2><div className="panel-sub">Найм, квалификация и рабочие места</div></div><span className="tag">{employees.length} сотрудников</span></div>
          <label className="field-label">Должность нового сотрудника</label><div style={{display:"flex",gap:8}}><select className="select-input" value={newRole} onChange={e=>setNewRole(e.target.value)}><option>Инженер-разработчик</option><option>Учёный-исследователь</option><option>Маркетолог</option><option>Специалист производства</option></select><button className="primary-btn" onClick={hire}><Plus size={14} style={{verticalAlign:"middle"}}/> Нанять</button></div>
          <div style={{marginTop:16}}>{employees.map(e=><div className="employee-row" key={e.id}><div style={{minWidth:0,flex:1}}><div className="item-title">{e.name}</div><div className="item-sub">{e.role} · {money(e.salary)}/мес.</div><div className="progress"><span style={{width:`${e.skill}%`}}/></div><div className="item-sub">Квалификация: {e.skill}/100 · {e.status}</div></div><button className="secondary-btn" onClick={()=>train(e.id)} disabled={e.skill>=100}><GraduationCap size={13} style={{verticalAlign:"middle"}}/> Тренировать</button></div>)}</div>
        </section>
        <section className="panel"><div className="panel-head"><div><h2 className="panel-title">Оборудование офиса</h2><div className="panel-sub">Модель компьютера для рабочих мест</div></div><Monitor size={17} color="#8be0bd"/></div>
          <label className="field-label">Компьютер по умолчанию</label><select className="select-input" value={pc} onChange={e=>setPc(e.target.value)}><option>Office PC · базовый</option><option>TechStation 486 · собственная сборка</option><option>WorkPro 200 · производительный</option></select>
          <div style={{marginTop:16}} className="mini-kpi"><span>Стоимость при покупке готового ПК</span><b>$1,200</b></div><div className="mini-kpi"><span>Себестоимость собственной сборки</span><b className="positive">$640</b></div><div className="mini-kpi"><span>Выбранная модель</span><b>{pc}</b></div><div className="mini-kpi"><span>Автоматическая комплектация</span><b className="positive">Включена</b></div>
          <div style={{marginTop:18,padding:12,background:"#17251f",borderRadius:8,border:"1px solid #2d5545"}}><div className="item-title positive">Собственные компьютеры</div><div className="item-sub" style={{lineHeight:1.6}}>Если выбранная модель собирается вашей компанией, при установке рабочего места списывается себестоимость компонентов, а не розничная цена ПК.</div></div>
        </section>
        <section className="panel"><h2 className="panel-title">Финансы и структура</h2><div className="mini-kpi"><span>Денежные средства</span><b>$125,000</b></div><div className="mini-kpi"><span>Фонд оплаты труда / мес.</span><b>{money(employees.reduce((s,e)=>s+e.salary,0))}</b></div><div className="mini-kpi"><span>Офисные места</span><b>{employees.length}</b></div><div className="mini-kpi"><span>Модель ПК</span><b>{pc}</b></div></section>
        <section className="panel"><h2 className="panel-title">Развитие персонала</h2><p className="empty-note">Тренировки повышают квалификацию, но требуют времени и денег. В следующих итерациях добавим специализации, усталость, опыт, производительность и влияние обучения на сроки проектов.</p></section>
      </div>}
      {tab==="design"&&<div className="section-grid">
        <section className="panel"><div className="panel-head"><div><h2 className="panel-title">Новая разработка</h2><div className="panel-sub">Собери устройство из доступных компонентов</div></div><span className="tag">КОНСТРУКТОР</span></div>
          <label className="field-label">Название устройства</label><input className="text-input" value={designName} onChange={e=>setDesignName(e.target.value)}/>
          {componentOptions.map(c=><div key={c.id} style={{marginTop:13}}><label className="field-label">{c.name}</label><select className="select-input" value={selected[c.id]} onChange={e=>setSelected(p=>({...p,[c.id]:Number(e.target.value)}))}>{c.options.map((o,i)=><option value={i} key={o.name}>{o.name} — {money(o.cost)}</option>)}</select></div>)}
        </section>
        <section className="panel"><div className="panel-head"><div><h2 className="panel-title">Экономика устройства</h2><div className="panel-sub">Предварительный расчёт конфигурации</div></div><Cpu size={17} color="#8be0bd"/></div>
          <div className="mini-kpi"><span>Компоненты</span><b>{money(cost-24)}</b></div><div className="mini-kpi"><span>Сборка и прочие расходы</span><b>$24</b></div><div className="mini-kpi"><span>Себестоимость единицы</span><b>{money(cost)}</b></div>
          <label className="field-label">Планируемая цена продажи</label><div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:8}}><span className="muted">Цена</span><b>{money(price)}</b></div><input className="range" type="range" min={Math.ceil(cost*1.05)} max={Math.max(1500,cost*4)} step="5" value={Math.max(price,Math.ceil(cost*1.05))} onChange={e=>setPrice(Number(e.target.value))}/>
          <div className="mini-kpi"><span>Валовая маржа</span><b className="positive">{Math.round((1-cost/Math.max(price,cost))*100)}%</b></div><div className="mini-kpi"><span>Прибыль с единицы</span><b>{money(Math.max(0,price-cost))}</b></div>
          <button className="primary-btn" style={{width:"100%",marginTop:20}} onClick={()=>setNotice(`Конфигурация «${designName}» сохранена как концепт. Следующий этап — прототипирование.`)}>Сохранить концепцию <ChevronRight size={14} style={{verticalAlign:"middle"}}/></button>
          <p className="empty-note" style={{marginTop:12}}>Это предварительная калькуляция. Исследования, поставщики, лицензии, брак, логистика и подготовка производства будут влиять на итоговую себестоимость.</p>
        </section>
      </div>}
      {tab==="research"&&<div className="section-grid">
        <section className="panel" style={{gridColumn:"1 / -1"}}><div className="panel-head"><div><h2 className="panel-title">Технологическая карта</h2><div className="panel-sub">Исследования открывают инженерные возможности — без универсальных очков исследований</div></div><span className="tag">R&D</span></div>
          <div className="tree-node active-node" style={{maxWidth:360,margin:"0 auto",textAlign:"center"}}><Cpu size={19} color="#8be0bd"/><div className="item-title" style={{marginTop:7}}>Базовая электроника</div><small>Фундаментальные знания · доступно</small></div><div className="tree-connector"/>
          <div className="tree-branch">
            {[{id:"materials",name:"Материалы и корпуса",desc:"Пластики, металлы, защита"},{id:"processors",name:"Микропроцессоры",desc:"Архитектура и вычисления"},{id:"batteries",name:"Аккумуляторы",desc:"Химия, ёмкость, безопасность"}].map(n=><div className={`tree-node ${startedResearch.includes(n.id)?"active-node":""}`} key={n.id}><div className="item-title">{n.name}</div><small>{n.desc}</small><div className="progress"><span style={{width:`${researchProgress[n.id]??0}%`}}/></div><div className="item-sub">{researchProgress[n.id]??0}% изучено</div><button className="secondary-btn" style={{marginTop:10,width:"100%"}} onClick={()=>startResearch(n.id)}>{startedResearch.includes(n.id)?"Продвинуть задачу":"Начать изучение"}</button></div>)}
          </div>
          <p className="empty-note" style={{marginTop:18}}>В полной симуляции срок исследования будет зависеть от сложности задачи, квалификации и загрузки учёных, оборудования, эпохи и доступных научных публикаций. Карта показывает связи, но не навязывает линейную последовательность.</p>
        </section>
      </div>}
    </main>
  </div>;
}
