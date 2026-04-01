import { useState, useRef, useEffect } from 'react';
import { ChevronDown, X, Check, Search } from 'lucide-react';
import { clientes } from '../data/mockData';

export default function ClienteSelect({ selectedCliente, onClienteChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = clientes.filter((c) =>
    c.nome.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div ref={ref} className="relative">
      <label className="block text-sm font-semibold text-text-primary mb-1.5">
        Cliente
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 bg-white border border-border rounded-xl text-left hover:border-accent transition-colors focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
      >
        <span className={selectedCliente ? 'text-text-primary' : 'text-text-secondary'}>
          {selectedCliente ? selectedCliente.nome : 'Selecione um cliente...'}
        </span>
        <div className="flex items-center gap-2">
          {selectedCliente && (
            <span
              onClick={(e) => {
                e.stopPropagation();
                onClienteChange(null);
              }}
              className="text-text-secondary hover:text-danger transition-colors"
            >
              <X className="w-4 h-4" />
            </span>
          )}
          <ChevronDown
            className={`w-4 h-4 text-text-secondary transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-border rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-2 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type="text"
                placeholder="Buscar cliente..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                autoFocus
              />
            </div>
          </div>
          <div className="max-h-60 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-4 py-3 text-sm text-text-secondary">
                Nenhum cliente encontrado
              </div>
            ) : (
              filtered.map((cliente) => (
                <button
                  key={cliente.id}
                  type="button"
                  onClick={() => {
                    onClienteChange(cliente);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left text-sm hover:bg-card-hover transition-colors ${
                    selectedCliente?.id === cliente.id ? 'bg-accent/5 text-accent' : ''
                  }`}
                >
                  <div>
                    <div className="font-medium">{cliente.nome}</div>
                    <div className="text-xs text-text-secondary mt-0.5">
                      {cliente.subclientes.length} subclientes · Rating: {cliente.rating}
                    </div>
                  </div>
                  {selectedCliente?.id === cliente.id && (
                    <Check className="w-4 h-4 text-accent" />
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
