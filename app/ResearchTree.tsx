"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import SceneViewport from "./SceneViewport";

type Sector = { id: string; name: string; color: string; icon: string; description: string };
type Node = { id: string; title: string; short: string; icon: string; x: number; y: number; parent?: string; detail: string };
const sectors: Sector[] = [
  { id: "devices", name: "Устройства", color: "#8be0bd", icon: "📱", description: "Новые классы устройств и форм-факторы." },
  { id: "components", name: "Компоненты", color: "#8db7f0", icon: "🧩", description: "Процессоры, память, дисплеи и комплектующие." },
  { id: "software", name: "ПО и системы", color: "#b69aef", icon: "💿", description: "Операционные системы, интерфейсы и приложения." },
  { id: "communications", name: "Связь", color: "#e5bd78", icon: "📡", description: "Сети, протоколы и беспроводные технологии." },
  { id: "materials", name: "Материалы", color: "#e59a9a", icon: "🧱", description: "Корпуса, сплавы, стекло и новые материалы." },
  { id: "production", name: "Производство", color: "#8ccbd6", icon: "🏭", description: "Оборудование, процессы и масштабирование выпуска." },
];
const nodes: Node[] = [
  { id: "pc", title: "Персональный компьютер", short: "ПК", icon: "🖥️", x: 7, y: 42, detail: "Базовая вычислительная платформа. Открывает ветку видеокарт и компьютерных компонентов." },
  { id: "mp3", title: "MP3-плеер", short: "MP3", icon: "🎵", x: 35, y: 8, detail: "Портативное устройство для хранения и воспроизведения цифровой музыки." },
  { id: "feature", title: "Кнопочный телефон", short: "Звонилка", icon: "📟", x: 35, y: 42, detail: "Простой мобильный телефон для звонков и сообщений." },
  { id: "fold", title: "Складной телефон", short: "Складной", icon: "📱", x: 35, y: 76, detail: "Мобильный телефон со складной конструкцией корпуса и дисплея." },
  { id: "igpu", title: "Встроенная графика", short: "iGPU", icon: "🎨", x: 72, y: 25, parent: "pc", detail: "Графическое ядро, интегрированное в вычислительную платформу." },
  { id: "gpu", title: "Дискретные видеокарты", short: "GPU", icon: "🧩", x: 72, y: 58, parent: "pc", detail: "Отдельные графические платы с собственной памятью и охлаждением." },
];
function wedge(cx: number, cy: number, radius: number, start: number, end: number) {
  const p = (a: number) => ({ x: cx + radius * Math.cos(a * Math.PI / 180), y: cy + radius * Math.sin(a * Math.PI / 180) });
  const a = p(start), b = p(end);
  return `M ${cx} ${cy} L ${a.x} ${a.y} A ${radius} ${radius} 0 0 1 ${b.x} ${b.y} Z`;
}

export default function ResearchTree({ onNotice, unlocked, onUnlockedChange }: {
  onNotice: (message: string) => void;
  unlocked: string[];
  onUnlockedChange: (next: string[] | ((previous: string[]) => string[])) => void;
}) {
  const [sector, setSector] = useState("devices");
  const [selected, setSelected] = useState<string | null>(null);
  const [researching, setResearching] = useState<string[]>([]);
  const currentSector = sectors.find(s => s.id === sector)!;
  const currentNode = nodes.find(n => n.id === selected);
  const isUnlocked = currentNode ? unlocked.includes(currentNode.id) : false;
  const canResearch = currentNode ? !currentNode.parent || unlocked.includes(currentNode.parent) : false;
  return <SceneViewport className="research-viewport"><div className="research-layout">
    <section className="panel research-wheel-panel">
      <div className="panel-head"><div><h2 className="panel-title">Карта технологического развития</h2><div className="panel-sub">Нажми на окрашенный сектор, чтобы выбрать направление</div></div><span className="tag">TECH TREE</span></div>
      <div className="sector-wheel-wrap">
        <svg className="sector-wheel" viewBox="0 0 500 450" role="img" aria-label="Радиальная карта направлений исследований">
          {sectors.map((s, i) => {
            const angle = -90 + i * 60, mid = angle * Math.PI / 180;
            const tx = 250 + 139 * Math.cos(mid), ty = 220 + 139 * Math.sin(mid);
            return <g key={s.id}>
              <path d={wedge(250, 220, 202, angle - 29, angle + 29)} fill={s.color} fillOpacity={sector === s.id ? 0.34 : 0.105} stroke={s.color} strokeOpacity={sector === s.id ? 1 : 0.35} strokeWidth={sector === s.id ? 3 : 1.2} onClick={() => { setSector(s.id); setSelected(null); }} className="sector-slice" />
              <text x={tx} y={ty - 7} textAnchor="middle" fontSize="22" pointerEvents="none">{s.icon}</text>
              <text x={tx} y={ty + 15} textAnchor="middle" fontSize="11" fontWeight="600" fill={sector === s.id ? "#f3f8f6" : "#aab6c3"} pointerEvents="none">{s.name}</text>
            </g>;
          })}
          <circle cx="250" cy="220" r="39" fill="#111a21" stroke="#60776e" strokeWidth="2" />
          <circle cx="250" cy="220" r="7" fill="#8be0bd" />
          <text x="250" y="278" textAnchor="middle" fontSize="9" fill="#a4b2be">ТЕХНОЛОГИИ</text>
        </svg>
      </div>
      <div className="sector-caption"><span className="sector-caption-icon">{currentSector.icon}</span><div><div className="item-title">{currentSector.name}</div><div className="item-sub">{currentSector.description}</div></div></div>
    </section>
    <section className="panel research-graph-panel">
      <div className="panel-head"><div><h2 className="panel-title">{currentSector.name}: направления</h2><div className="panel-sub">Линии показывают, какие открытия открывают следующие</div></div><span className="tag">{unlocked.length} ИЗУЧЕНО</span></div>
      {sector === "devices" ? <>
        <div className="node-graph">
          <svg className="node-lines" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
            <path d="M170 250 C260 250 260 65 350 65 M170 250 L350 250 M170 250 C260 250 260 435 350 435" />
            <path d="M480 250 C590 250 600 125 720 125 M480 250 C590 250 600 375 720 375" />
          </svg>
          {nodes.map(n => {
            const done = unlocked.includes(n.id), parentDone = !n.parent || unlocked.includes(n.parent);
            return <button key={n.id} className={`tech-node ${done ? "node-unlocked" : ""} ${selected === n.id ? "node-selected" : ""} ${!parentDone ? "node-locked" : ""}`} style={{ left: `${n.x}%`, top: `${n.y}%` }} onClick={() => setSelected(n.id)} title={n.title}>
              <span className="node-symbol">{done ? <Check size={17} /> : n.icon}</span><span className="node-label">{n.short}</span><span className="node-state">{done ? "Изучено" : parentDone ? "Не изучено" : "Требуется ПК"}</span>
            </button>;
          })}
        </div>
        {currentNode && <div className="node-detail">
          <div className="node-detail-main"><div className="node-detail-icon">{isUnlocked ? <Check /> : currentNode.icon}</div><div><div className="item-title">{currentNode.title}</div><div className="item-sub">{currentNode.detail}</div></div></div>
          <div className="node-detail-action">
            {isUnlocked ? <span className="tag">ИЗУЧЕНО</span> : <>
              <button className="primary-btn" disabled={!canResearch || researching.includes(currentNode.id)} onClick={() => { setResearching(p => [...p, currentNode.id]); onNotice(`Исследование «${currentNode.title}» запущено.`); }}>{!canResearch ? "Заблокировано" : researching.includes(currentNode.id) ? "Исследование начато" : "Изучить"}</button>
              {researching.includes(currentNode.id) && <button className="secondary-btn" onClick={() => { onUnlockedChange(p => [...p, currentNode.id]); setResearching(p => p.filter(id => id !== currentNode.id)); onNotice(`Технология «${currentNode.title}» изучена и доступна в конструкторе устройств, если это новый класс продукта.`); }}>Завершить демо-исследование</button>}
            </>}
          </div>
        </div>}
        <div className="graph-legend"><span><i className="legend-circle done" />Изучено</span><span><i className="legend-circle locked" />Не изучено</span><span><i className="legend-line" />Поток разблокировки</span></div>
      </> : <div className="sector-placeholder"><div className="sector-placeholder-icon">{currentSector.icon}</div><h3>{currentSector.name}</h3><p>Сектор создан. Его конкретные технологии, узлы и связи добавим по мере проработки этой системы.</p></div>}
    </section>
  </div></SceneViewport>;
}
