import { useState } from 'react';
import {
  History,
  Search,
  Filter,
  Download,
  Calendar,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
} from 'recharts';
import ClienteSelect from '../components/ClienteSelect';
import SubclienteSelect from '../components/SubclienteSelect';

const consumoData = [
  { mes: 'Out', valor: 12500 },
  { mes: 'Nov', valor: 18200 },
  { mes: 'Dez', valor: 15800 },
  { mes: 'Jan', valor: 22100 },
  { mes: 'Fev', valor: 19500 },
  { mes: 'Mar', valor: 24800 },
];

const detalhes = [
  {
    id: 1,
    subcliente: 'Fazenda São José',
    produto: 'Fertilizante NPK',
    qtd: '500 ton',
    valor: 'R$ 450.000',
    data: '15/03/2026',
    variacao: 12,
  },
  {
    id: 2,
    subcliente: 'Fazenda Boa Vista',
    produto: 'Defensivo Agrícola',
    qtd: '200 L',
    valor: 'R$ 180.000',
    data: '12/03/2026',
    variacao: -5,
  },
  {
    id: 3,
    subcliente: 'Sítio Santa Maria',
    produto: 'Sementes de Soja',
    qtd: '1.200 sc',
    valor: 'R$ 96.000',
    data: '08/03/2026',
    variacao: 8,
  },
  {
    id: 4,
    subcliente: 'Fazenda Primavera',
    produto: 'Calcário',
    qtd: '800 ton',
    valor: 'R$ 120.000',
    data: '05/03/2026',
    variacao: -2,
  },
  {
    id: 5,
    subcliente: 'Haras Nova Esperança',
    produto: 'Ração Animal',
    qtd: '300 ton',
    valor: 'R$ 210.000',
    data: '01/03/2026',
    variacao: 15,
  },
];

export default function HistoricoConsumo() {
  const [selectedCliente, setSelectedCliente] = useState(null);
  const [selectedSubclienteIds, setSelectedSubclienteIds] = useState([]);

  const handleClienteChange = (cliente) => {
    setSelectedCliente(cliente);
    if (cliente) {
      setSelectedSubclienteIds(cliente.subclientes.map((s) => s.id));
    } else {
      setSelectedSubclienteIds([]);
    }
  };

  const filteredDetalhes = selectedCliente
    ? detalhes.filter((d) =>
        selectedCliente.subclientes
          .filter((s) => selectedSubclienteIds.includes(s.id))
          .some((s) => s.nome === d.subcliente)
      )
    : detalhes;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
            <History className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">
              Histórico de Consumo
            </h1>
            <p className="text-sm text-text-secondary">
              Consulte o histórico de consumo por cliente e subclientes
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-border p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-4 h-4 text-accent" />
          <h2 className="font-semibold text-text-primary">Filtros</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ClienteSelect
            selectedCliente={selectedCliente}
            onClienteChange={handleClienteChange}
          />
          <SubclienteSelect
            subclientes={selectedCliente?.subclientes || []}
            selectedIds={selectedSubclienteIds}
            onSelectionChange={setSelectedSubclienteIds}
            disabled={!selectedCliente}
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Consumo Total', value: 'R$ 1.056.000', icon: TrendingUp, change: '+12%' },
          { label: 'Transações', value: '45', icon: History, change: '+8%' },
          { label: 'Ticket Médio', value: 'R$ 23.467', icon: Calendar, change: '+5%' },
          { label: 'Subclientes Ativos', value: '5', icon: Filter, change: '0%' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl border border-border p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center">
                <stat.icon className="w-4 h-4 text-accent" />
              </div>
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  stat.change.startsWith('+')
                    ? 'bg-green-50 text-green-600'
                    : stat.change === '0%'
                      ? 'bg-gray-50 text-gray-500'
                      : 'bg-red-50 text-red-600'
                }`}
              >
                {stat.change}
              </span>
            </div>
            <div className="text-xl font-bold text-text-primary">{stat.value}</div>
            <div className="text-xs text-text-secondary mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl border border-border p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text-primary">Evolução do Consumo</h3>
          <button className="flex items-center gap-2 text-sm text-accent hover:text-accent/80 transition-colors">
            <Download className="w-4 h-4" />
            Exportar
          </button>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={consumoData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              formatter={(val) =>
                new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                }).format(val)
              }
            />
            <Line
              type="monotone"
              dataKey="valor"
              stroke="#0f3460"
              strokeWidth={2.5}
              dot={{ fill: '#0f3460', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h3 className="font-semibold text-text-primary">Detalhes de Consumo</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Buscar..."
              className="pl-9 pr-4 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left text-xs font-semibold text-text-secondary uppercase tracking-wider px-6 py-3">
                  Subcliente
                </th>
                <th className="text-left text-xs font-semibold text-text-secondary uppercase tracking-wider px-6 py-3">
                  Produto
                </th>
                <th className="text-left text-xs font-semibold text-text-secondary uppercase tracking-wider px-6 py-3">
                  Quantidade
                </th>
                <th className="text-left text-xs font-semibold text-text-secondary uppercase tracking-wider px-6 py-3">
                  Valor
                </th>
                <th className="text-left text-xs font-semibold text-text-secondary uppercase tracking-wider px-6 py-3">
                  Data
                </th>
                <th className="text-left text-xs font-semibold text-text-secondary uppercase tracking-wider px-6 py-3">
                  Variação
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredDetalhes.map((item) => (
                <tr key={item.id} className="hover:bg-card-hover transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-text-primary">
                    {item.subcliente}
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">
                    {item.produto}
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{item.qtd}</td>
                  <td className="px-6 py-4 text-sm font-medium text-text-primary">
                    {item.valor}
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{item.data}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        item.variacao > 0 ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {item.variacao > 0 ? (
                        <ArrowUpRight className="w-3 h-3" />
                      ) : (
                        <ArrowDownRight className="w-3 h-3" />
                      )}
                      {Math.abs(item.variacao)}%
                    </span>
                  </td>
                </tr>
              ))}
              {filteredDetalhes.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-text-secondary">
                    Nenhum registro encontrado para os filtros selecionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
