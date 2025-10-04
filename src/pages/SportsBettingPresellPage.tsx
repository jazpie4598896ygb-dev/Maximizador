import { useState, useEffect } from 'react';
import { Button } from "/components/ui/button"; // Ajuste o caminho se necessário (ex: de shadcn/ui)
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "/components/ui/card";
import { Check, Shield, TrendingUp, Users, Award, Clock, ArrowRight, AlertTriangle } from 'lucide-react';

const SportsBettingPresellPage = () => {
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const affiliateLink = 'https://777fortuneox.com/?id=97542084';

  useEffect(() => {
    // Scroll suave para seções
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const id = target.getAttribute('href')?.slice(1);
        const element = document.getElementById(id || '');
        element?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 text-white">
      {/* Header com disclaimer */}
      <header className="bg-gray-900 border-b border-gray-800 py-4">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-orange-300 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Serviço destinado exclusivamente a maiores de 18 anos. Jogue com responsabilidade.
          </p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 md:py-20 px-4 relative overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent leading-tight">
              Descubra o Método que Transformou R$50 em R$2.847 em Apenas 3 Dias
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-6 md:mb-8 px-2 md:px-0">
              Estratégia Comprovada para Lucrar em Apostas Esportivas com Aprovação Garantida no Google Ads
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 md:mb-12">
              <div className="flex items-center text-green-400">
                <Check className="w-6 h-6 mr-2" />
                <span>100% Dentro das Políticas do Google</span>
              </div>
              <div className="flex items-center text-green-400">
                <Shield className="w-6 h-6 mr-2" />
                <span>Conformidade com a Legislação Brasileira</span>
              </div>
            </div>

            <Card className="max-w-xs sm:max-w-md mx-auto bg-gray-800 border-gray-700">
              <CardHeader className="px-4 sm:px-6">
                <CardTitle className="text-xl sm:text-2xl text-center">Acesso Exclusivo ao Método</CardTitle>
                <CardDescription className="text-gray-400 text-center text-sm sm:text-base">
                  Clique abaixo para acessar a plataforma parceira e começar sua jornada
                </CardDescription>
              </CardHeader>
              <CardContent className="px-4 sm:px-6">
                <a href={affiliateLink} target="_blank" rel="noopener noreferrer">
                  <Button 
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-sm sm:text-base py-3"
                  >
                    Acessar Plataforma Agora
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </a>
                <p className="text-xs text-gray-500 mt-3 sm:mt-4 text-center">
                  🔒 Link seguro e protegido. Você será redirecionado para a plataforma oficial.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center">
              <TrendingUp className="w-10 h-10 sm:w-12 sm:h-12 text-green-400 mx-auto mb-3 sm:mb-4" />
              <h3 className="text-xl sm:text-2xl font-bold text-white">+2.347%</h3>
              <p className="text-gray-400 text-sm sm:text-base">ROI Médio dos Usuários</p>
            </div>
            <div className="text-center">
              <Users className="w-10 h-10 sm:w-12 sm:h-12 text-blue-400 mx-auto mb-3 sm:mb-4" />
              <h3 className="text-xl sm:text-2xl font-bold text-white">1.258</h3>
              <p className="text-gray-400 text-sm sm:text-base">Afiliados Ativos</p>
            </div>
            <div className="text-center">
              <Award className="w-10 h-10 sm:w-12 sm:h-12 text-yellow-400 mx-auto mb-3 sm:mb-4" />
              <h3 className="text-xl sm:text-2xl font-bold text-white">98.7%</h3>
              <p className="text-gray-400 text-sm sm:text-base">Taxa de Aprovação Google Ads</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-16">O Que Torna Nosso Método Diferente</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="px-4 sm:px-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <CardTitle className="text-lg sm:text-xl">Totalmente Legal</CardTitle>
              </CardHeader>
              <CardContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                <p className="text-gray-400 text-sm sm:text-base">
                  Estratégia 100% dentro da Lei 14.790/2023 e políticas do Google Ads para aprovação garantida.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="px-4 sm:px-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <CardTitle className="text-lg sm:text-xl">Alto ROI Comprovado</CardTitle>
              </CardHeader>
              <CardContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                <p className="text-gray-400 text-sm sm:text-base">
                  Método testado e aprovado com retornos consistentes acima de 2000%.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="px-4 sm:px-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <CardTitle className="text-lg sm:text-xl">Pouco Tempo Necessário</CardTitle>
              </CardHeader>
              <CardContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                <p className="text-gray-400 text-sm sm:text-base">
                  Apenas 20-30 minutos por dia para aplicar as estratégias e obter resultados.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-12 md:py-20 bg-gray-800 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 md:mb-8">Conformidade Total com a Legislação</h2>
          
          <Card className="bg-gray-700 border-gray-600">
            <CardContent className="p-4 sm:p-6 md:p-8">
              <div className="prose prose-invert max-w-none">
                <h3 className="text-xl font-bold text-green-400 mb-4">Lei 14.790/2023 - Conformidade Garantida</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>✅ Sem promessas de ganhos garantidos ou enganosas</li>
                  <li>✅ Alertas de jogo responsável claros e visíveis</li>
                  <li>✅ Restrição a maiores de 18 anos verificada</li>
                  <li>✅ Informações educacionais sobre probabilidades e riscos</li>
                  <li>✅ Sem apelo à sorte como solução financeira</li>
                </ul>

                <h3 className="text-xl font-bold text-blue-400 mt-8 mb-4">Políticas do Google Ads - Aprovação 100%</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>✅ Landing pages transparentes e informativas</li>
                  <li>✅ Conteúdo educativo sobre estratégias de apostas</li>
                  <li>✅ Sem linguagem enganosa ou promessas irrealistas</li>
                  <li>✅ Certificação de conformidade incluída</li>
                  <li>✅ Suporte para aprovação de anúncios</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
            Pronto para Transformar Seu Funil de Afiliados?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-6 md:mb-8 px-2 sm:px-0">
            Junte-se aos afiliados que já aprovaram mais de 200 campanhas no Google Ads
          </p>
          
          <Button 
            onClick={() => window.open(affiliateLink, '_blank', 'noopener,noreferrer')}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6"
          >
            Quero Garantir Meu Acesso
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
          </Button>

          <div id="email-input" className="mt-8 md:mt-12 max-w-xs sm:max-w-md mx-auto">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4 sm:p-6 text-center">
                <p className="text-gray-400 text-sm sm:text-base mb-4">
                  Clique no botão acima para ser redirecionado à plataforma parceira oficial.
                </p>
                <a href={affiliateLink} target="_blank" rel="noopener noreferrer">
                  <Button 
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-sm sm:text-base py-3"
                  >
                    Acessar Agora
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer com Disclaimer Completo */}
      <footer className="bg-gray-900 border-t border-gray-800 py-6 sm:py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center text-xs sm:text-sm text-gray-400">
            <p className="mb-3 sm:mb-4">
              <strong>AVISO IMPORTANTE:</strong> Este site é destinado exclusivamente a maiores de 18 anos. 
              O jogo envolve risco de perda financeira. Jogue com responsabilidade.
            </p>
            <p className="mb-3 sm:mb-4">
              Nosso conteúdo é educacional e informativo sobre estratégias de apostas esportivas. 
              Não garantimos ganhos e alertamos sobre os riscos envolvidos.
            </p>
            <p>
              Conforme a Lei 14.790/2023 e políticas do Google Ads. Certificado de conformidade disponível mediante solicitação.
            </p>
          </div>
        </div>
      </footer>

      {/* Modal de Disclaimer (opcional - pode ser ativado via botão se necessário) */}
      {showDisclaimer && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <Card className="max-w-xs sm:max-w-md md:max-w-2xl bg-gray-800 border-gray-700 mx-2">
            <CardHeader className="px-4 sm:px-6">
              <CardTitle className="text-xl sm:text-2xl text-orange-400">⚠️ Aviso Legal Importante</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none px-4 sm:px-6 pb-4 sm:pb-6">
              <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base">
                <strong>Este serviço é destinado exclusivamente a maiores de 18 anos.</strong>
              </p>
              <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base">
                As apostas esportivas envolvem risco de perda financeira. Nunca aposte mais do que você pode perder.
              </p>
              <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base">
                Nosso conteúdo é estritamente educacional e informativo sobre estratégias de análise esportiva. 
                Não prometemos ou garantimos ganhos, pois resultados passados não indicam performance futura.
              </p>
              <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base">
                Conformidade total com a Lei Brasileira 14.790/2023 e políticas do Google Ads. 
                Certificado de conformidade disponível mediante solicitação.
              </p>
              <Button 
                onClick={() => setShowDisclaimer(false)}
                className="w-full bg-orange-500 hover:bg-orange-600 text-sm sm:text-base py-3"
              >
                Entendi e Concordo
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default SportsBettingPresellPage;