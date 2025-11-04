import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Calendar,
  X,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [view, setView] = useState("month");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedProject, setSelectedProject] = useState(null);

  // ===================== MOCK DE PROJETOS =====================
  const projects = [
    {
      name: "Sistema Web XPTO",
      client: "TechCorp",
      type: "Pacote",
      systemType: "Web App",
      environment: "Produção",
      plan: "Mensal",
      subplan: "Avançado",
      startDate: "2025-10-02",
      endDate: "2025-12-20",
      status: "Em Andamento",
      day: 2,
    },
    {
      name: "Consultoria QA",
      client: "QualitySoft",
      type: "Por Hora",
      systemType: "Auditoria QA",
      environment: "Homologação",
      plan: "Sob Demanda",
      subplan: "Padrão",
      startDate: "2025-10-04",
      endDate: "2025-10-05",
      status: "Concluído",
      day: 4,
    },
    {
      name: "App Mobile ABC",
      client: "MobilePro",
      type: "Projeto",
      systemType: "Aplicativo Mobile",
      environment: "Desenvolvimento",
      plan: "Anual",
      subplan: "Enterprise",
      startDate: "2025-10-15",
      endDate: "2026-01-15",
      status: "Aguardando Início",
      day: 15,
    },
    {
      name: "Integração API Financeira",
      client: "FinData",
      type: "Projeto",
      systemType: "API REST",
      environment: "Produção",
      plan: "Personalizado",
      subplan: "Premium",
      startDate: "2025-10-22",
      endDate: "2025-11-30",
      status: "Atrasado",
      day: 22,
    },
  ];

  const contractColors = {
    Pacote: "#10b981",
    Projeto: "#facc15",
    "Por Hora": "#d946ef",
  };

  // ===================== CALENDÁRIO =====================
  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();
  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const startOfWeek = new Date(currentDate);
  startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    return date;
  });

  const prev = () =>
    setCurrentDate(
      view === "month"
        ? new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
        : new Date(currentDate.setDate(currentDate.getDate() - 7))
    );
  const next = () =>
    setCurrentDate(
      view === "month"
        ? new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
        : new Date(currentDate.setDate(currentDate.getDate() + 7))
    );
  const today = () => setCurrentDate(new Date());
  const mesAno = currentDate.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  // ===================== GRÁFICOS =====================
  const planosData = [
    { name: "Pacote", value: projects.filter((p) => p.type === "Pacote").length },
    { name: "Projeto", value: projects.filter((p) => p.type === "Projeto").length },
    { name: "Por Hora", value: projects.filter((p) => p.type === "Por Hora").length },
  ];

  const statusList = [
    "Aguardando Início",
    "Em Andamento",
    "Concluído",
    "Atrasado",
    "Cancelado",
  ];
  const statusData = statusList.map((status) => ({
    name: status,
    value: projects.filter((p) => p.status === status).length,
  }));

  const chartColors = {
    "Pacote": "#10b981",
    "Projeto": "#facc15",
    "Por Hora": "#d946ef",
    "Aguardando Início": "#60a5fa",
    "Em Andamento": "#facc15",
    "Concluído": "#10b981",
    "Atrasado": "#f87171",
    "Cancelado": "#64748b",
  };

  return (
    <div className="flex flex-col w-full p-6 text-[#e6f1ff]">
      {/* ===== Header ===== */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <CalendarDays className="text-[#00c6ff]" />
            {view === "month" ? "Calendário Mensal" : "Semana Atual"}
          </h2>
          <span className="text-[#00ffff] text-lg font-semibold capitalize">
            {mesAno}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setView(view === "month" ? "week" : "month")}
            className="flex items-center gap-1 px-3 py-2 bg-[#112240] hover:bg-[#1a2c45] rounded-md transition text-sm"
          >
            {view === "month" ? <Calendar /> : <CalendarDays />}
            {view === "month" ? "Semana" : "Mês"}
          </button>

          <div className="flex items-center gap-1 bg-[#112240] px-2 py-1 rounded-md">
            <button
              onClick={prev}
              className="p-2 hover:bg-[#1a2c45] rounded-md transition"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={today}
              className="px-3 py-1 hover:bg-[#1a2c45] rounded-md transition text-sm"
            >
              Hoje
            </button>
            <button
              onClick={next}
              className="p-2 hover:bg-[#1a2c45] rounded-md transition"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* ===== CALENDÁRIO ===== */}
      <div className="min-h-[420px] mb-10">
        {view === "month" ? (
          <div
            className="grid grid-cols-7 gap-2"
            style={{ gridTemplateRows: "repeat(6, minmax(100px, 1fr))" }}
          >
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} className="bg-transparent" />
            ))}

            {days.map((day) => {
              const project = projects.find((p) => p.day === day);
              const color = project ? contractColors[project.type] : null;

              return (
                <div
                  key={day}
                  onClick={() => project && setSelectedProject(project)}
                  className="relative flex flex-col items-center justify-start p-4 rounded-lg border border-[#1a2c45] hover:border-[#00c6ff] transition cursor-pointer bg-[#0a192f]"
                >
                  <span className="text-[#e6f1ff] font-semibold text-lg">
                    {day}
                  </span>

                  {project && (
                    <div className="mt-3 group relative flex flex-col items-center">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: color }}
                      ></div>
                      <div className="absolute hidden group-hover:flex flex-col items-center -top-12 bg-[#00c6ff] text-[#0a192f] text-xs px-2 py-1 rounded-md whitespace-nowrap shadow-lg z-10">
                        <span className="font-medium">{project.name}</span>
                        <span className="text-[10px] opacity-80">
                          {project.type}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((date, i) => {
              const day = date.getDate();
              const project = projects.find((p) => p.day === day);
              const color = project ? contractColors[project.type] : null;

              return (
                <div
                  key={i}
                  onClick={() => project && setSelectedProject(project)}
                  className="relative flex flex-col items-center justify-start p-4 rounded-lg border border-[#1a2c45] hover:border-[#00c6ff] transition cursor-pointer bg-[#0a192f]"
                >
                  <span className="text-sm opacity-70">
                    {date.toLocaleDateString("pt-BR", { weekday: "short" })}
                  </span>
                  <span className="text-[#e6f1ff] font-semibold text-lg">
                    {day}
                  </span>

                  {project && (
                    <div className="mt-3 group relative flex flex-col items-center">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: color }}
                      ></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ===== GRÁFICOS ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <CustomPieChart
          title="Projetos por Plano Contratado"
          data={planosData}
          colors={chartColors}
        />
        <CustomPieChart
          title="Status dos Projetos"
          data={statusData}
          colors={chartColors}
        />
      </div>

      {/* ===== PAINEL DETALHES ===== */}
      {selectedProject && (
        <div className="fixed right-0 top-0 h-full w-96 bg-[#112240] shadow-2xl p-6 border-l border-[#00c6ff] z-50 overflow-y-auto">
          <div className="flex justify-between items-center mb-5 sticky top-0 bg-[#112240] pb-2">
            <h3 className="text-xl font-semibold text-[#00ffff]">
              Detalhes do Projeto
            </h3>
            <button
              onClick={() => setSelectedProject(null)}
              className="text-[#00c6ff] hover:text-[#00ffff] transition"
            >
              <X size={22} />
            </button>
          </div>

          <ProjectDetails project={selectedProject} />
        </div>
      )}
    </div>
  );
};

// ======= Gráfico com legenda fixa =======
const CustomPieChart = ({ title, data, colors }) => {
  const [hidden, setHidden] = useState({});

  const toggle = (name) => {
    setHidden((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const visibleData = data.filter((d) => !hidden[d.name]);

  return (
    <div className="bg-[#112240] rounded-xl p-6 shadow-md flex flex-col items-center">
      <h3 className="text-lg font-semibold mb-4 text-[#00ffff]">{title}</h3>

      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={visibleData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={110}
            paddingAngle={0}
          >
            {visibleData.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={colors[entry.name]}
                stroke="#0a192f"
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "1px solid #00c6ff",
              borderRadius: "8px",
            }}
            itemStyle={{ color: "#e6f1ff" }}
            labelStyle={{ color: "#00ffff" }}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legenda customizada fixa */}
      <div className="flex flex-wrap justify-center gap-4 mt-3">
        {data.map((entry) => (
          <div
            key={entry.name}
            onClick={() => toggle(entry.name)}
            className="flex items-center gap-2 cursor-pointer select-none"
          >
            <div
              className={`w-3 h-3 rounded-full border border-[#0a192f]`}
              style={{
                backgroundColor: hidden[entry.name]
                  ? "#1e293b"
                  : colors[entry.name],
              }}
            />
            <span
              className={`text-sm ${
                hidden[entry.name] ? "opacity-50 line-through" : ""
              }`}
            >
              {entry.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ======= Componentes auxiliares =======
const ProjectDetails = ({ project }) => (
  <div className="space-y-2">
    {Object.entries({
      Nome: project.name,
      Cliente: project.client,
      "Tipo de Sistema": project.systemType,
      Environment: project.environment,
      Plano: project.plan,
      Subplano: project.subplan,
      "Data Inicial": new Date(project.startDate).toLocaleDateString("pt-BR"),
      "Data Final": new Date(project.endDate).toLocaleDateString("pt-BR"),
      Status: project.status,
    }).map(([label, value]) => (
      <div key={label} className="flex flex-col">
        <span className="text-sm text-[#64ffda] font-semibold">{label}</span>
        <span className="text-base text-[#e6f1ff] border-b border-[#1a2c45] pb-1">
          {value || "-"}
        </span>
      </div>
    ))}
  </div>
);

export default Dashboard;
