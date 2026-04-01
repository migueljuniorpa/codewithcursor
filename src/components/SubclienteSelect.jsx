import { useState, useRef, useEffect } from 'react';
import { ChevronDown, X, Check, Search, CheckSquare, Square, MinusSquare } from 'lucide-react';

export default function SubclienteSelect({
  subclientes = [],
  selectedIds = [],
  onSelectionChange,
  disabled = false,
}) {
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

  const filtered = subclientes.filter((s) =>
    s.nome.toLowerCase().includes(search.toLowerCase())
  );

  const allSelected = subclientes.length > 0 && selectedIds.length === subclientes.length;
  const someSelected = selectedIds.length > 0 && selectedIds.length < subclientes.length;

  const toggleSubcliente = (id) => {
    if (selectedIds.includes(id)) {
      onSelectionChange(selectedIds.filter((sid) => sid !== id));
    } else {
      onSelectionChange([...selectedIds, id]);
    }
  };

  const toggleAll = () => {
    if (allSelected) {
      onSelectionChange([]);
    } else {
      onSelectionChange(subclientes.map((s) => s.id));
    }
  };

  const clearAll = () => {
    onSelectionChange([]);
  };

  const selectedNames = subclientes
    .filter((s) => selectedIds.includes(s.id))
    .map((s) => s.nome);

  return (
    <div ref={ref} className="relative">
      <label className="block text-sm font-semibold text-text-primary mb-1.5">
        Subclientes
      </label>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`w-full flex items-center justify-between px-4 py-3 bg-white border border-border rounded-xl text-left transition-colors focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent ${
          disabled
            ? 'opacity-50 cursor-not-allowed bg-gray-50'
            : 'hover:border-accent cursor-pointer'
        }`}
      >
        <div className="flex-1 min-w-0">
          {selectedIds.length === 0 ? (
            <span className="text-text-secondary">
              {disabled ? 'Selecione um cliente primeiro' : 'Selecione subclientes...'}
            </span>
          ) : (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 bg-accent/10 text-accent text-xs font-medium px-2.5 py-1 rounded-full">
                {selectedIds.length} de {subclientes.length} selecionados
              </span>
              {selectedIds.length <= 3 &&
                selectedNames.map((name) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-1 bg-gray-100 text-text-primary text-xs px-2 py-1 rounded-full max-w-[150px] truncate"
                  >
                    {name}
                  </span>
                ))}
              {selectedIds.length > 3 && (
                <span className="text-xs text-text-secondary">
                  +{selectedIds.length - 3} mais
                </span>
              )}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 ml-2 shrink-0">
          {selectedIds.length > 0 && !disabled && (
            <span
              onClick={(e) => {
                e.stopPropagation();
                clearAll();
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

      {isOpen && !disabled && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-border rounded-xl shadow-xl overflow-hidden">
          <div className="p-2 border-b border-border space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type="text"
                placeholder="Buscar subcliente..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                autoFocus
              />
            </div>
            <div className="flex items-center justify-between px-1">
              <button
                type="button"
                onClick={toggleAll}
                className="flex items-center gap-2 text-xs font-medium text-accent hover:text-accent/80 transition-colors"
              >
                {allSelected ? (
                  <CheckSquare className="w-4 h-4" />
                ) : someSelected ? (
                  <MinusSquare className="w-4 h-4" />
                ) : (
                  <Square className="w-4 h-4" />
                )}
                {allSelected ? 'Desmarcar todos' : 'Selecionar todos'}
              </button>
              {selectedIds.length > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs text-danger hover:text-danger/80 font-medium transition-colors"
                >
                  Limpar seleção
                </button>
              )}
            </div>
          </div>
          <div className="max-h-60 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-4 py-3 text-sm text-text-secondary">
                Nenhum subcliente encontrado
              </div>
            ) : (
              filtered.map((sub) => {
                const isSelected = selectedIds.includes(sub.id);
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => toggleSubcliente(sub.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm hover:bg-card-hover transition-colors ${
                      isSelected ? 'bg-accent/5' : ''
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-accent border-accent'
                          : 'border-gray-300 hover:border-accent'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium truncate">{sub.nome}</div>
                      <div className="text-xs text-text-secondary truncate">
                        {sub.email}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
