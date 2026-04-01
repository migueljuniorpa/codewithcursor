import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Building2,
  TrendingUp,
  AlertTriangle,
  Leaf,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { clientes } from '../data/mockData';

const COLORS = ['#0f3460', '#e94560', '#00c853', '#ff9800', '#9c27b0'];

function RatingCircle({ value }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  let color = '#00c853';
  if (value < 60) color = '#ff1744';
  else if (value < 75) color = '#ff9800';
  const progress = (value / 100) * circumference;

  return (
    <div className="relative w-24 h-24">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#e0e0e0" strokeWidth="6" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold" style={{ color }}>
          {value}
        </span>
      </div>
    </div>
  );
}

function IndicadorBadge({ label, value, type }) {
  const colors = {
    danger: 'bg-red-50 border-danger text-danger',
    warning: 'bg-orange-50 border-warning text-orange-600',
    success: 'bg-green-50 border-success text-success',
  };
  return (
    <div className={`border rounded-lg px-3 py-2 text-center ${colors[type]}`}>
      <div className="text-[10px] font-semibold uppercase tracking-wide">{label}</div>
      <div className="text-lg font-bold">{value}</div>
    </div>
  );
}

export default function Dashboard() {
  const [clienteIdx, setClienteIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('Dados Produtor');
  const navigate = useNavigate();

  const cliente = clientes[clienteIdx];

  const tabs = [
    'Dados Produtor',
    'Dados Cadastrais',
    'Sócio Ambiental',
    'Imóveis',
    'Safras e Pecuária',
    '%SCR-BACEN',
    'Exposição CPR',
  ];

  const pieData = [
    { name: 'Área Produção', value: 4000 },
    { name: 'Reserva Legal', value: 1500 },
    { name: 'APP', value: 800 },
    { name: 'Outros', value: 700 },
  ];

  const barData = [
    { name: 'Soja', value: 45 },
    { name: 'Milho', value: 30 },
    { name: 'Algodão', value: 15 },
    { name: 'Café', value: 10 },
  ];

  const scrData = [
    { name: 'Jan', value: 30 },
    { name: 'Fev', value: 35 },
    { name: 'Mar', value: 25 },
    { name: 'Abr', value: 40 },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-border p-4 mb-6 flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-lg border border-border hover:bg-card-hover transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <RatingCircle value={cliente.rating} />

        <div className="flex-1 grid grid-cols-6 gap-4 text-sm">
          <div>
            <div className="text-text-secondary text-xs">Nome</div>
            <div className="font-semibold">{cliente.nome}</div>
          </div>
          <div>
            <div className="text-text-secondary text-xs">Imóveis</div>
            <div className="font-semibold">{cliente.imoveis}</div>
          </div>
          <div>
            <div className="text-text-secondary text-xs">Área total</div>
            <div className="font-semibold">{cliente.areaTotal}</div>
          </div>
          <div>
            <div className="text-text-secondary text-xs">Área de produção</div>
            <div className="font-semibold">{cliente.areaProducao}</div>
          </div>
          <div>
            <div className="text-text-secondary text-xs">Faturamento</div>
            <div className="font-semibold">{cliente.faturamento}</div>
          </div>
          <div>
            <div className="text-text-secondary text-xs">Dívida total</div>
            <div className="font-semibold">{cliente.dividaTotal}</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all ${
              activeTab === tab
                ? 'bg-accent text-white border-accent shadow-md'
                : 'bg-white text-text-primary border-border hover:bg-card-hover'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Imóveis */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-primary flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Imóveis
            </h3>
            <span className="text-sm text-text-secondary">{cliente.imoveis}</span>
          </div>
          <div className="flex items-center justify-center">
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-card-hover">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <ResponsiveContainer width={150} height={150}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={60}
                    innerRadius={30}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((_, idx) => (
                      <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <button className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-card-hover">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex justify-center gap-1 mt-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i === 0 ? 'bg-accent' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Safras e Pecuária */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-primary flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Safras e Pecuária
            </h3>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={barData}>
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#0f3460" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-1 mt-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i === 0 ? 'bg-accent' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Rating */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <h3 className="font-semibold text-text-primary mb-4">Rating</h3>
          <div className="flex justify-center mb-4">
            <RatingCircle value={cliente.rating} />
          </div>
          <div className="flex gap-2 mb-4">
            <IndicadorBadge
              label="Alavancagem"
              value={cliente.indicadores.alavancagem}
              type="danger"
            />
            <IndicadorBadge
              label="DIV/REC"
              value={cliente.indicadores.divRec}
              type="warning"
            />
            <IndicadorBadge
              label="DIV/EBITDA"
              value={cliente.indicadores.divEbitda}
              type="success"
            />
          </div>
          <div className="text-sm text-text-primary space-y-1">
            <div>
              Receita: <span className="font-semibold">{cliente.indicadores.receita}</span>
            </div>
            <div>
              Custo: <span className="font-semibold">{cliente.indicadores.custo}</span>
            </div>
            <div>
              Margem: <span className="font-semibold">{cliente.indicadores.margem}</span>
            </div>
          </div>
        </div>

        {/* %SCR-BACEN */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <h3 className="font-semibold text-text-primary mb-4">%SCR-BACEN</h3>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Utilizado', value: 65 },
                  { name: 'Disponível', value: 35 },
                ]}
                cx="50%"
                cy="50%"
                outerRadius={60}
                innerRadius={30}
                dataKey="value"
                stroke="none"
              >
                <Cell fill="#0f3460" />
                <Cell fill="#e0e0e0" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-1 mt-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i === 0 ? 'bg-accent' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Exposição CPR */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <h3 className="font-semibold text-text-primary mb-4">Exposição CPR</h3>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={scrData}>
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#0f3460" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-1 mt-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i === 0 ? 'bg-accent' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Sócio Ambiental */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <h3 className="font-semibold text-text-primary flex items-center gap-2 mb-4">
            <Leaf className="w-4 h-4" />
            Sócio Ambiental
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-text-secondary font-medium">PROCESSOS:</span>
              <span className="font-semibold">{cliente.socioAmbiental.processos}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary font-medium">PROTESTO:</span>
              <span className="font-semibold">{cliente.socioAmbiental.protesto}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary font-medium">RECEITA:</span>
              <span className="font-semibold">{cliente.socioAmbiental.receita}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary font-medium">AMBIENTAL:</span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  cliente.socioAmbiental.ambiental === 'ok'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-orange-100 text-orange-700'
                }`}
              >
                {cliente.socioAmbiental.ambiental === 'ok' ? '✓ OK' : '⚠ Pendente'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
