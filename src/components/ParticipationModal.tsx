import React, { useState, useEffect } from 'react';
import { X, Send, Heart, Flame, HandHelping, Coins, Share2, Megaphone, Check } from 'lucide-react';
import { PROJECT_INFO, WAYS_TO_PARTICIPATE } from '../data/projectData';

interface ParticipationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAction?: string;
}

export const ParticipationModal: React.FC<ParticipationModalProps> = ({
  isOpen,
  onClose,
  initialAction,
}) => {
  const [selectedAction, setSelectedAction] = useState<string>('orar');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialAction) {
      setSelectedAction(initialAction);
    }
  }, [initialAction]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const actionObj = WAYS_TO_PARTICIPATE.find((w) => w.id === selectedAction);
    const actionName = actionObj ? actionObj.action : selectedAction;

    const message = `¡Hola pastoral de La Alianza Sede Lomas!
Mi nombre es ${name || 'Amigo de la visión'}.
Deseo sumarme al proyecto Casa de Discípulos.
• Forma de participación: ${actionName}
${city ? `• Ciudad: ${city}\n` : ''}${phone ? `• Teléfono/WhatsApp: ${phone}\n` : ''}${note ? `• Mensaje: ${note}\n` : ''}`;

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${PROJECT_INFO.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encoded}`;

    setSubmitted(true);
    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="bg-[#FDFCFB] rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-[#E5E1D8] shadow-2xl relative my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-[#8C8C8C] hover:text-[#1A1A1A] hover:bg-[#F3F1ED] transition-colors cursor-pointer"
          aria-label="Cerrar ventana"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#1A1A1A] mb-2">
              ¡Gracias por sumarte a la visión!
            </h3>
            <p className="text-xs sm:text-sm text-[#525252] mb-6 font-light">
              Te estamos redirigiendo a nuestro WhatsApp institucional para confirmar tu participación y darte la bienvenida.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-xl bg-[#1A1A1A] hover:bg-black text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] block mb-1">
                LA ALIANZA • CASA DE DISCÍPULOS
              </span>
              <h3 className="text-2xl font-serif text-[#1A1A1A]">
                Quiero ser parte de esta visión
              </h3>
              <p className="text-xs text-[#525252] mt-1 font-light">
                Elige cómo te gustaría caminar con nosotros.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Select Action chips */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#525252] mb-2">
                  ¿Cómo deseas participar?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {WAYS_TO_PARTICIPATE.map((way) => (
                    <button
                      key={way.id}
                      type="button"
                      onClick={() => setSelectedAction(way.id)}
                      className={`p-2.5 rounded-xl border text-left transition-all text-xs font-medium flex flex-col justify-between cursor-pointer ${
                        selectedAction === way.id
                          ? 'bg-[#FDF2F2] border-[#B91C1C] text-[#B91C1C] font-semibold ring-1 ring-[#B91C1C]'
                          : 'bg-white border-[#E5E1D8] text-[#525252] hover:border-[#1A1A1A]'
                      }`}
                    >
                      <span>{way.action}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-medium text-[#1A1A1A] mb-1">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Juan Pérez"
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E5E1D8] text-xs sm:text-sm text-[#1A1A1A] placeholder-[#8C8C8C] focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#1A1A1A] mb-1">
                      WhatsApp o Teléfono
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+57 300 0000000"
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E5E1D8] text-xs sm:text-sm text-[#1A1A1A] placeholder-[#8C8C8C] focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1A1A1A] mb-1">
                      Ciudad o Sede
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Ej. Popayán / Otra"
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E5E1D8] text-xs sm:text-sm text-[#1A1A1A] placeholder-[#8C8C8C] focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1A1A1A] mb-1">
                    Comentarios o notas (opcional)
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Cuéntanos más sobre cómo te gustaría vincularte..."
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E5E1D8] text-xs sm:text-sm text-[#1A1A1A] placeholder-[#8C8C8C] focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#B91C1C] hover:bg-black text-white font-medium text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar y conectar por WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
