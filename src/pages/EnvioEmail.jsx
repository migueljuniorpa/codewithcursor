import { useState, useRef } from 'react';
import {
  Mail,
  Send,
  Paperclip,
  X,
  FileText,
  Image,
  File,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import ClienteSelect from '../components/ClienteSelect';
import SubclienteSelect from '../components/SubclienteSelect';

export default function EnvioEmail() {
  const [selectedCliente, setSelectedCliente] = useState(null);
  const [selectedSubclienteIds, setSelectedSubclienteIds] = useState([]);
  const [assunto, setAssunto] = useState('');
  const [corpo, setCorpo] = useState('');
  const [anexos, setAnexos] = useState([]);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const fileInputRef = useRef(null);

  const handleClienteChange = (cliente) => {
    setSelectedCliente(cliente);
    if (cliente) {
      setSelectedSubclienteIds(cliente.subclientes.map((s) => s.id));
    } else {
      setSelectedSubclienteIds([]);
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newAnexos = files.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      file,
    }));
    setAnexos((prev) => [...prev, ...newAnexos]);
    e.target.value = '';
  };

  const removeAnexo = (id) => {
    setAnexos((prev) => prev.filter((a) => a.id !== id));
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const getFileIcon = (type) => {
    if (type.startsWith('image/')) return Image;
    if (type.includes('pdf') || type.includes('document')) return FileText;
    return File;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedCliente || selectedSubclienteIds.length === 0) {
      setFeedback({
        type: 'error',
        message: 'Selecione um cliente e ao menos um subcliente.',
      });
      return;
    }

    if (!assunto.trim()) {
      setFeedback({ type: 'error', message: 'Preencha o assunto do e-mail.' });
      return;
    }

    if (!corpo.trim()) {
      setFeedback({ type: 'error', message: 'Preencha o corpo do e-mail.' });
      return;
    }

    setSending(true);
    setFeedback(null);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const destinatarios = selectedCliente.subclientes
      .filter((s) => selectedSubclienteIds.includes(s.id))
      .map((s) => s.nome);

    setSending(false);
    setFeedback({
      type: 'success',
      message: `E-mail enviado com sucesso para ${destinatarios.length} destinatário(s): ${destinatarios.join(', ')}`,
    });

    setAssunto('');
    setCorpo('');
    setAnexos([]);
  };

  const canSend =
    selectedCliente &&
    selectedSubclienteIds.length > 0 &&
    assunto.trim() &&
    corpo.trim();

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Painel de Envio de E-mails</h1>
            <p className="text-sm text-text-secondary">
              Envie e-mails segmentados por cliente e subclientes
            </p>
          </div>
        </div>
      </div>

      {/* Feedback */}
      {feedback && (
        <div
          className={`mb-6 flex items-start gap-3 p-4 rounded-xl border ${
            feedback.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          )}
          <div>
            <p className="text-sm font-medium">{feedback.message}</p>
          </div>
          <button
            onClick={() => setFeedback(null)}
            className="ml-auto shrink-0 hover:opacity-70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
          {/* Destinatários */}
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <span className="w-6 h-6 bg-accent/10 text-accent rounded-full flex items-center justify-center text-xs font-bold">
                1
              </span>
              Destinatários
            </h2>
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

            {/* Selected summary */}
            {selectedCliente && selectedSubclienteIds.length > 0 && (
              <div className="mt-4 p-3 bg-accent/5 rounded-xl">
                <p className="text-xs text-accent font-medium mb-2">
                  E-mail será enviado para {selectedSubclienteIds.length} subcliente(s):
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCliente.subclientes
                    .filter((s) => selectedSubclienteIds.includes(s.id))
                    .map((sub) => (
                      <span
                        key={sub.id}
                        className="inline-flex items-center gap-1 bg-white text-text-primary text-xs px-2.5 py-1 rounded-full border border-border"
                      >
                        <span className="w-1.5 h-1.5 bg-success rounded-full" />
                        {sub.nome}
                        <span className="text-text-secondary">({sub.email})</span>
                      </span>
                    ))}
                </div>
              </div>
            )}
          </div>

          {/* Conteúdo */}
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <span className="w-6 h-6 bg-accent/10 text-accent rounded-full flex items-center justify-center text-xs font-bold">
                2
              </span>
              Conteúdo do E-mail
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text-primary mb-1.5">
                  Assunto
                </label>
                <input
                  type="text"
                  value={assunto}
                  onChange={(e) => setAssunto(e.target.value)}
                  placeholder="Digite o assunto do e-mail..."
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors placeholder:text-text-secondary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-primary mb-1.5">
                  Corpo do E-mail
                </label>
                <textarea
                  value={corpo}
                  onChange={(e) => setCorpo(e.target.value)}
                  placeholder="Escreva o conteúdo do e-mail..."
                  rows={8}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors resize-y min-h-[120px] placeholder:text-text-secondary"
                />
              </div>
            </div>
          </div>

          {/* Anexos */}
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <span className="w-6 h-6 bg-accent/10 text-accent rounded-full flex items-center justify-center text-xs font-bold">
                3
              </span>
              Anexos
            </h2>

            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-accent hover:bg-accent/5 transition-all group"
            >
              <Paperclip className="w-8 h-8 text-text-secondary mx-auto mb-2 group-hover:text-accent transition-colors" />
              <p className="text-sm text-text-secondary group-hover:text-accent transition-colors">
                Clique para adicionar anexos ou arraste arquivos aqui
              </p>
              <p className="text-xs text-text-secondary mt-1">
                PDF, DOC, XLS, imagens (máx. 10MB cada)
              </p>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />

            {anexos.length > 0 && (
              <div className="mt-4 space-y-2">
                {anexos.map((anexo) => {
                  const IconComponent = getFileIcon(anexo.type);
                  return (
                    <div
                      key={anexo.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl group"
                    >
                      <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-4 h-4 text-accent" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-text-primary truncate">
                          {anexo.name}
                        </p>
                        <p className="text-xs text-text-secondary">
                          {formatFileSize(anexo.size)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAnexo(anexo.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-50 text-text-secondary hover:text-danger transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="p-6 bg-gray-50/50 flex items-center justify-between">
            <div className="text-sm text-text-secondary">
              {selectedCliente
                ? `${selectedSubclienteIds.length} destinatário(s) selecionado(s)`
                : 'Nenhum destinatário selecionado'}
              {anexos.length > 0 && ` · ${anexos.length} anexo(s)`}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCliente(null);
                  setSelectedSubclienteIds([]);
                  setAssunto('');
                  setCorpo('');
                  setAnexos([]);
                  setFeedback(null);
                }}
                className="px-6 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary border border-border rounded-xl hover:bg-white transition-all"
              >
                Limpar tudo
              </button>
              <button
                type="submit"
                disabled={!canSend || sending}
                className={`inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-xl transition-all ${
                  canSend && !sending
                    ? 'bg-accent text-white hover:bg-accent/90 shadow-md hover:shadow-lg'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {sending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Enviar E-mail
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
