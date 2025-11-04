import React, { useState, useEffect, useContext } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { AuthContext } from "../context/AuthContext";

export default function Reports() {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [planData, setPlanData] = useState([]);
  const [statusData, setStatusData] = useState([]);

  const COLORS_PLAN = ["#00C49F", "#FFBB28", "#9932CC"];
  const COLORS_STATUS = ["#1E90FF", "#00C49F", "#32CD32", "#FF8042", "#FF4C4C"];

  const [visiblePlans, setVisiblePlans] = useState([]);
  const [visibleStatuses, setVisibleStatuses] = useState([]);

  async function fetchReports() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("http://localhost:8080/api/reports", {
        headers: {
          Authorization: `Bearer ${user?.token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Erro ao carregar relatórios. Verifique seu acesso.");
      }

      const data = await response.json();

      // Espera-se que o backend retorne algo como:
      // { plans: [{name, value}], statuses: [{name, value}] }

      if (!data?.plans || !data?.statuses) {
        throw new Error("Dados de relatório inválidos.");
      }

      setPlanData(data.plans);
      setStatusData(data.statuses);
      setVisiblePlans(data.plans.map((p) => p.name));
      setVisibleStatuses(data.statuses.map((s) => s.name));
    } catch (err) {
      console.error(err);

      // fallback mock para ambiente de dev
      setPlanData([
        { name: "Pacote", value: 8 },
        { name: "Projeto", value: 5 },
        { name: "Hora", value: 3 },
      ]);
      setStatusData([
        { name: "Aguardando Início", value: 2 },
        { name: "Em Andamento", value: 6 },
        { name: "Concluído", value: 5 },
        { name: "Atrasado", value: 2 },
        { name: "Cancelado", value: 1 },
      ]);
      setVisiblePlans(["Pacote", "Projeto", "Hora"]);
      setVisibleStatuses([
        "Aguardando Início",
        "Em Andamento",
        "Concluído",
        "Atrasado",
        "Cancelado",
      ]);
      setError("Usando dados mock (erro de API ou sem dados reais).");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchReports();
  }, []);

  const toggleVisibility = (type, name) => {
    if (type === "plan") {
      setVisiblePlans((prev) =>
        prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
      );
    } else {
      setVisibleStatuses((prev) =>
        prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
      );
    }
  };

  const filteredPlanData = planData.filter((d) => visiblePlans.includes(d.name));
  const filteredStatusData = statusData.filter((d) =>
    visibleStatuses.includes(d.name)
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-[#00c6ff]">
        <span className="animate-pulse">Carregando relatórios...</span>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* 📊 Projetos por Plano */}
      <div className="bg-[#112240] p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-[#00c6ff] mb-4">
          Projetos por Plano Contratado
        </h3>

        {planData.length === 0 ? (
          <p className="text-center text-gray-400">Nenhum dado disponível.</p>
        ) : (
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="w-full md:w-1/2 h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={filteredPlanData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    labelLine={false}
                  >
                    {filteredPlanData.map((entry, index) => (
                      <Cell
                        key={`cell-plan-${index}`}
                        fill={COLORS_PLAN[index % COLORS_PLAN.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0a192f",
                      color: "#e6f1ff",
                      border: "1px solid #1a2c45",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legenda */}
            <div className="flex flex-col gap-2 mt-4 md:mt-0">
              {planData.map((entry, index) => (
                <div
                  key={entry.name}
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => toggleVisibility("plan", entry.name)}
                >
                  <div
                    className="w-4 h-4 rounded-sm"
                    style={{
                      backgroundColor: visiblePlans.includes(entry.name)
                        ? COLORS_PLAN[index % COLORS_PLAN.length]
                        : "#1a2c45",
                      border: "1px solid #00c6ff",
                    }}
                  ></div>
                  <span
                    className={`text-sm ${
                      visiblePlans.includes(entry.name)
                        ? "text-[#e6f1ff]"
                        : "text-gray-500 line-through"
                    }`}
                  >
                    {entry.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 📊 Status dos Projetos */}
      <div className="bg-[#112240] p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-[#00c6ff] mb-4">
          Status dos Projetos
        </h3>

        {statusData.length === 0 ? (
          <p className="text-center text-gray-400">Nenhum dado disponível.</p>
        ) : (
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="w-full md:w-1/2 h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={filteredStatusData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    labelLine={false}
                  >
                    {filteredStatusData.map((entry, index) => (
                      <Cell
                        key={`cell-status-${index}`}
                        fill={COLORS_STATUS[index % COLORS_STATUS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0a192f",
                      color: "#e6f1ff",
                      border: "1px solid #1a2c45",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legenda */}
            <div className="flex flex-col gap-2 mt-4 md:mt-0">
              {statusData.map((entry, index) => (
                <div
                  key={entry.name}
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => toggleVisibility("status", entry.name)}
                >
                  <div
                    className="w-4 h-4 rounded-sm"
                    style={{
                      backgroundColor: visibleStatuses.includes(entry.name)
                        ? COLORS_STATUS[index % COLORS_STATUS.length]
                        : "#1a2c45",
                      border: "1px solid #00c6ff",
                    }}
                  ></div>
                  <span
                    className={`text-sm ${
                      visibleStatuses.includes(entry.name)
                        ? "text-[#e6f1ff]"
                        : "text-gray-500 line-through"
                    }`}
                  >
                    {entry.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="text-center text-yellow-400 italic mt-4">{error}</p>
      )}
    </div>
  );
}
