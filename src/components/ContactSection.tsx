import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Dúvida sobre Software',
    windowsVersion: 'Windows 11 64-bit',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setFormError('Por favor, insira um endereço de e-mail válido.');
      return;
    }

    // Feedback visual imediato
    setFormSubmitted(true);
  };

  const faqs = [
    {
      question: 'Os softwares da GLARICA CORP. funcionam no Windows 10 e Windows 11?',
      answer: 'Sim. Todos os nossos programas são compilados e homologados para arquiteturas de 64 bits (x64) do Windows 10 (versão 1909 ou superior) e Windows 11 em todas as compilações atuais, incluindo 23H2 e 24H2.'
    },
    {
      question: 'Por que o Windows SmartScreen exibe um alerta durante o download ou execução?',
      answer: 'O Microsoft Defender SmartScreen exibe avisos preventivos em executáveis novos que ainda estão construindo reputação nos servidores de telemetria da Microsoft. Todos os nossos arquivos são acompanhados da soma de verificação SHA-256 para você conferir a autenticidade antes de executar. Basta clicar em "Mais informações" e "Executar assim mesmo".'
    },
    {
      question: 'Vocês oferecem versões portáteis que não necessitam de instalação?',
      answer: 'Sim, sempre que a arquitetura do software permite, disponibilizamos pacotes portáteis em formato .zip (como o GLARICA System Tuner), que podem ser executados diretamente de unidades externas sem tocar no Registro do Windows.'
    },
    {
      question: 'Como funcionam as atualizações dos programas?',
      answer: 'Cada programa possui verificação nativa de versão que consulta nossos manifestos sem enviar dados pessoais. Você também pode baixar as versões mais recentes a qualquer momento diretamente aqui em nosso catálogo oficial.'
    }
  ];

  return (
    <section id="suporte" className="py-10 md:py-14 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#777777] uppercase mb-1.5">
            <span>Canal Direto</span>
            <span aria-hidden="true">·</span>
            <span>Atendimento Técnico</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
            Contato & Suporte
          </h2>
          <p className="text-xs sm:text-sm text-[#C0C0C0] leading-relaxed">
            Dúvidas sobre compatibilidade, relatos de melhoria técnica ou contato corporativo. Nossa equipe técnica responde diretamente.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#111111] border border-[#242424] rounded-xl p-5 sm:p-6 silver-border-glow">
            <h3 className="text-base font-bold text-white mb-5 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#C0C0C0]" />
              <span>Enviar Mensagem para a GLARICA CORP.</span>
            </h3>

            {formSubmitted ? (
              <div className="p-8 text-center bg-[#0a0a0a] border border-[#262626] rounded-lg animate-in fade-in duration-300">
                <CheckCircle2 className="w-12 h-12 text-[#C0C0C0] mx-auto mb-4" />
                <h4 className="text-base font-bold text-white mb-2">Mensagem Recebida com Sucesso</h4>
                <p className="text-xs text-[#888888] leading-relaxed max-w-md mx-auto mb-6">
                  Agradecemos o seu contato. Nossa equipe técnica analisará sua mensagem referente ao seu ambiente Windows e responderá em até 24 horas úteis no e-mail informado.
                </p>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      subject: 'Dúvida sobre Software',
                      windowsVersion: 'Windows 11 64-bit',
                      message: ''
                    });
                  }}
                  className="px-4 py-2 text-xs font-semibold text-black bg-white hover:bg-[#C0C0C0] rounded-md transition-colors cursor-pointer"
                >
                  Enviar Nova Mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {formError && (
                  <div className="p-3 bg-red-950/40 border border-red-800 text-xs text-red-300 rounded-md">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#888888] mb-1.5">
                      Seu Nome *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ex: Carlos Eduardo"
                      className="w-full bg-[#080808] border border-[#262626] rounded-md px-3.5 py-2.5 text-xs text-white placeholder-[#444444] focus:outline-none focus:border-[#C0C0C0]/60 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#888888] mb-1.5">
                      Seu E-mail *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="seu.email@exemplo.com"
                      className="w-full bg-[#080808] border border-[#262626] rounded-md px-3.5 py-2.5 text-xs text-white placeholder-[#444444] focus:outline-none focus:border-[#C0C0C0]/60 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-[#888888] mb-1.5">
                      Assunto
                    </label>
                    <select
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#080808] border border-[#262626] rounded-md px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#C0C0C0]/60 transition-colors cursor-pointer"
                    >
                      <option value="Dúvida sobre Software">Dúvida sobre Software</option>
                      <option value="Suporte Técnico de Instalação">Suporte Técnico de Instalação</option>
                      <option value="Relato de Bug ou Incompatibilidade">Relato de Bug ou Incompatibilidade</option>
                      <option value="Sugestão de Nova Funcionalidade">Sugestão de Nova Funcionalidade</option>
                      <option value="Parceria ou Contato Corporativo">Parceria ou Contato Corporativo</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-os" className="block text-xs font-medium text-[#888888] mb-1.5">
                      Seu Sistema Windows
                    </label>
                    <select
                      id="contact-os"
                      value={formData.windowsVersion}
                      onChange={(e) => setFormData({ ...formData, windowsVersion: e.target.value })}
                      className="w-full bg-[#080808] border border-[#262626] rounded-md px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#C0C0C0]/60 transition-colors cursor-pointer"
                    >
                      <option value="Windows 11 64-bit (24H2/23H2)">Windows 11 64-bit (24H2/23H2)</option>
                      <option value="Windows 10 64-bit (22H2/21H2)">Windows 10 64-bit (22H2/21H2)</option>
                      <option value="Windows Server 2022/2025">Windows Server 2022/2025</option>
                      <option value="Windows 11 ARM64">Windows 11 ARM64</option>
                      <option value="Outro Ambiente">Outro Ambiente</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-medium text-[#888888] mb-1.5">
                    Mensagem Detalhada *
                  </label>
                  <textarea
                    id="contact-msg"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Descreva sua solicitação, dúvida ou observação técnica..."
                    className="w-full bg-[#080808] border border-[#262626] rounded-md p-3 text-xs text-white placeholder-[#444444] focus:outline-none focus:border-[#C0C0C0]/60 transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-[#C0C0C0] active:scale-[0.99] rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <Send className="w-4 h-4 text-black" />
                    <span>Enviar Mensagem</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* FAQs Accordion */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#C0C0C0]" />
              <span>Perguntas Frequentes (FAQ)</span>
            </h3>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className="bg-[#111111] border border-[#242424] rounded-lg overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full px-4 py-3.5 text-left text-xs font-semibold text-white flex items-center justify-between gap-3 cursor-pointer hover:bg-[#161616] transition-colors"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#C0C0C0] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#777777] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 text-xs text-[#888888] leading-relaxed border-t border-[#1a1a1a]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-4 bg-[#0d0d0d] border border-[#1f1f1f] rounded-lg text-xs text-[#777777] flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#C0C0C0] shrink-0" />
              <div>
                <span>E-mail direto para suporte:</span>
                <span className="block text-white font-mono text-[11px] mt-0.5">contato@glaricacorp.com</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
