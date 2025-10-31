import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { AlertCircle, TrendingUp, Clock, Wrench, Zap, AlertTriangle } from 'lucide-react';

const AnaliseCriticaHI = () => {
  // Dados processados
  const dadosPorTipo = [
    { tipo: 'Mecânica', ocorrencias: 8, horas: 11.35, media: 1.42, percentual: 30.9 },
    { tipo: 'Elétrica', ocorrencias: 3, horas: 9.78, media: 3.26, percentual: 26.6 },
    { tipo: 'Troca de Medida', ocorrencias: 16, horas: 8.45, media: 0.53, percentual: 23.0 },
    { tipo: 'Elétrica/Sensor', ocorrencias: 1, horas: 3.67, media: 3.67, percentual: 10.0 },
    { tipo: 'Espera Material', ocorrencias: 3, horas: 3.00, media: 1.00, percentual: 8.2 },
    { tipo: 'Manutenção Mec.', ocorrencias: 1, horas: 0.53, media: 0.53, percentual: 1.4 }
  ];

  const topDias = [
    { dia: '16/10', horas: 5.85, eventos: 1 },
    { dia: '7/10', horas: 4.10, eventos: 2 },
    { dia: '17/10', horas: 3.33, eventos: 2 },
    { dia: '14/10', horas: 2.38, eventos: 3 },
    { dia: '2/10', horas: 2.33, eventos: 2 }
  ];

  const cores = ['#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6', '#10b981', '#6b7280'];

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Cabeçalho */}
        <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-red-500">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Análise Crítica - Horas Improdutivas
          </h1>
          <p className="text-gray-600 text-lg">Outubro 2025</p>
        </div>

        {/* Resumo Executivo */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-red-500">
            <div className="flex items-center justify-between mb-2">
              <Clock className="text-red-500" size={28} />
              <span className="text-3xl font-bold text-gray-800">36.78h</span>
            </div>
            <p className="text-gray-600 text-sm font-medium">Total de Horas Perdidas</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-orange-500">
            <div className="flex items-center justify-between mb-2">
              <AlertCircle className="text-orange-500" size={28} />
              <span className="text-3xl font-bold text-gray-800">32</span>
            </div>
            <p className="text-gray-600 text-sm font-medium">Total de Eventos</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-500">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="text-blue-500" size={28} />
              <span className="text-3xl font-bold text-gray-800">1.15h</span>
            </div>
            <p className="text-gray-600 text-sm font-medium">Média por Evento</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-purple-500">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="text-purple-500" size={28} />
              <span className="text-3xl font-bold text-gray-800">1.19h</span>
            </div>
            <p className="text-gray-600 text-sm font-medium">Média Diária</p>
          </div>
        </div>

        {/* Pontos Críticos */}
        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl shadow-md p-6 border-l-4 border-red-600">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <AlertCircle className="text-red-600" size={24} />
            Pontos Críticos Identificados
          </h2>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-red-700 mb-2">1. Problemas Elétricos: Alto Impacto Individual</h3>
              <p className="text-gray-700 text-sm">
                Apenas 3 ocorrências elétricas (9.4% do total) representam 26.6% das horas perdidas. 
                <span className="font-semibold"> Média crítica de 3.26h por evento.</span> Indica falhas complexas ou falta de recursos para resolução rápida.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-orange-700 mb-2">2. Troca de Medida: Alta Frequência</h3>
              <p className="text-gray-700 text-sm">
                16 ocorrências (50% dos eventos) somam 8.45h. Embora cada evento seja rápido (0.53h), 
                <span className="font-semibold"> a alta frequência indica problema sistemático</span> no processo ou planejamento.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-blue-700 mb-2">3. Manutenção Mecânica: Volume Preocupante</h3>
              <p className="text-gray-700 text-sm">
                8 eventos mecânicos (25% do total) com 11.35h perdidas. 
                <span className="font-semibold"> Maior volume total de horas (30.9%).</span> Sugere necessidade de manutenção preventiva mais eficaz.
              </p>
            </div>
          </div>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Distribuição por Tipo */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Horas Perdidas por Tipo</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dadosPorTipo}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="tipo" angle={-45} textAnchor="end" height={100} style={{fontSize: '12px'}} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="horas" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Percentual por Tipo */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Distribuição Percentual</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={dadosPorTipo}
                  dataKey="percentual"
                  nameKey="tipo"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={(entry) => `${entry.tipo}: ${entry.percentual.toFixed(1)}%`}
                  labelLine={false}
                >
                  {dadosPorTipo.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={cores[index % cores.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Ocorrências vs Média de Tempo */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Ocorrências vs Tempo Médio</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dadosPorTipo}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="tipo" angle={-45} textAnchor="end" height={100} style={{fontSize: '12px'}} />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="ocorrencias" fill="#3b82f6" name="Ocorrências" radius={[8, 8, 0, 0]} />
                <Bar yAxisId="right" dataKey="media" fill="#f59e0b" name="Média (h)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Top 5 Dias Críticos */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Top 5 Dias Mais Impactados</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topDias} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="dia" type="category" />
                <Tooltip />
                <Bar dataKey="horas" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recomendações */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl shadow-md p-6 border-l-4 border-green-600">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Wrench className="text-green-600" size={24} />
            Recomendações Estratégicas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-green-700 mb-2">Ação Imediata</h3>
              <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                <li>Revisar capacitação da equipe elétrica</li>
                <li>Padronizar processo de troca de medidas</li>
                <li>Criar checklist preventivo mecânico semanal</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-blue-700 mb-2">Médio Prazo</h3>
              <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                <li>Implementar manutenção preditiva</li>
                <li>Automatizar troca de medidas quando possível</li>
                <li>Aumentar estoque de peças críticas</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-purple-700 mb-2">Indicadores de Sucesso</h3>
              <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                <li>Reduzir tempo médio elétrico para &lt;2h</li>
                <li>Diminuir trocas de medida em 30%</li>
                <li>Máximo 20h improdutivas/mês</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-orange-700 mb-2">Monitoramento</h3>
              <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                <li>Análise semanal de tendências</li>
                <li>Dashboard em tempo real</li>
                <li>Reuniões quinzenais de melhoria</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Conclusão */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Conclusão</h2>
          <p className="text-gray-700 leading-relaxed">
            O mês de outubro registrou <span className="font-semibold text-red-600">36.78 horas improdutivas</span> distribuídas 
            em 32 eventos. A análise revela três problemas principais: <span className="font-semibold">problemas elétricos com alto tempo 
            de resolução</span> (3.26h/evento), <span className="font-semibold">alta frequência de trocas de medida</span> (16 eventos) 
            e <span className="font-semibold">volume significativo de paradas mecânicas</span> (30.9% do total). 
            A implementação das recomendações propostas pode reduzir as horas improdutivas em até 40% nos próximos três meses, 
            impactando diretamente a produtividade e os custos operacionais.
          </p>
        </div>

      </div>
    </div>
  );
};

export default AnaliseCriticaHI;