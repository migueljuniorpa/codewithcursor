import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Search, Eye, Mail, TrendingUp, TrendingDown } from 'lucide-react';
import { clientes } from '../data/mockData';

function RatingBadge({ value }) {
  let color = 'bg-green-50 text-green-700 border-green-200';
  if (value < 60) color = 'bg-red-50 text-red-700 border-red-200';
  else if (value < 75) color = 'bg-orange-50 text-orange-700 border-orange-200';

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${color}`}>
      {value}
    </span>
  );
}

export default function Clientes() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = clientes.filter((c) =>
    c.nome.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Clientes</h1>
            <p className="text-sm text-text-secondary">
              Gerencie seus clientes e subclientes
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h3 className="font-semibold text-text-primary">Lista de Clientes</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Buscar cliente..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
            />
          </div>
        </div>

        <div className="grid gap-4 p-6">
          {filtered.map((cliente) => (
            <div
              key={cliente.id}
              className="flex items-center gap-6 p-5 bg-gray-50 rounded-xl hover:bg-card-hover transition-colors group"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                <span className="text-lg font-bold text-accent">
                  {cliente.nome.charAt(0)}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="font-semibold text-text-primary">{cliente.nome}</div>
                <div className="text-xs text-text-secondary mt-0.5">
                  {cliente.subclientes.length} subclientes · {cliente.imoveis} imóveis
                </div>
              </div>

              <div className="text-center">
                <div className="text-xs text-text-secondary">Rating</div>
                <RatingBadge value={cliente.rating} />
              </div>

              <div className="text-center">
                <div className="text-xs text-text-secondary">Faturamento</div>
                <div className="text-sm font-semibold text-text-primary">
                  {cliente.faturamento}
                </div>
              </div>

              <div className="text-center">
                <div className="text-xs text-text-secondary">Dívida</div>
                <div className="text-sm font-semibold text-text-primary">
                  {cliente.dividaTotal}
                </div>
              </div>

              <div className="text-center">
                <div className="text-xs text-text-secondary">Margem</div>
                <div className="text-sm font-semibold flex items-center gap-1">
                  {parseFloat(cliente.indicadores.margem) > 50 ? (
                    <TrendingUp className="w-3 h-3 text-green-600" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-red-600" />
                  )}
                  {cliente.indicadores.margem}
                </div>
              </div>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => navigate('/')}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-border hover:bg-accent hover:text-white hover:border-accent transition-all"
                  title="Ver detalhes"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigate('/envio-email')}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-border hover:bg-accent hover:text-white hover:border-accent transition-all"
                  title="Enviar e-mail"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
