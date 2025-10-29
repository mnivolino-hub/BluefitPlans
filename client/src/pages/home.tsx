import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Dumbbell, Swords, CheckCircle, X, Copy, Clock, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@assets/generated_images/Energetic_gym_training_scene_fe8a43a0.png";
import type { Plano, Pagamento } from "@shared/schema";
import QRCode from "react-qr-code";

export default function Home() {
  const [selectedPlano, setSelectedPlano] = useState<Plano | null>(null);
  const [showPixModal, setShowPixModal] = useState(false);
  const [pixData, setPixData] = useState<{ code: string; pagamento: Pagamento } | null>(null);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const { toast } = useToast();

  const { data: planos, isLoading, isError, refetch } = useQuery<Plano[]>({
    queryKey: ["/api/planos"],
  });

  const handleGerarPix = async (plano: Plano) => {
    setSelectedPlano(plano);
    setPaymentConfirmed(false);
    
    try {
      const response = await fetch("/api/pix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planoId: plano.id }),
      });
      
      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: "Erro desconhecido" }));
        throw new Error(error.error || "Falha ao gerar código PIX");
      }
      
      const data = await response.json();
      setPixData(data);
      setShowPixModal(true);
    } catch (error) {
      toast({
        title: "Erro",
        description: error instanceof Error ? error.message : "Não foi possível gerar o código PIX. Tente novamente.",
        variant: "destructive",
      });
    }
  };

  const handleCopyPixCode = () => {
    if (pixData?.code) {
      navigator.clipboard.writeText(pixData.code);
      toast({
        title: "Copiado!",
        description: "Código PIX copiado para a área de transferência.",
      });
    }
  };

  const handleConfirmPayment = () => {
    setPaymentConfirmed(true);
    toast({
      title: "Pagamento Confirmado!",
      description: "Bem-vindo à BlueFit! Você receberá instruções em breve.",
    });
  };

  const scrollToPlanos = () => {
    document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/90 dark:bg-gray-900/90 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-8 h-8 text-[#007BFF]" />
            <span className="text-2xl font-bold bg-gradient-to-r from-[#007BFF] to-[#00AEEF] bg-clip-text text-transparent">
              BlueFit
            </span>
          </div>
          <Button
            onClick={scrollToPlanos}
            className="bg-gradient-to-r from-[#007BFF] to-[#00AEEF] text-white rounded-full px-6"
            data-testid="button-nav-cta"
          >
            Ver Planos
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30" />
        
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-hero-title">
            Transforme Seu Corpo com a BlueFit
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light" data-testid="text-hero-subtitle">
            Academia completa de musculação e lutas. Sem fidelidade, pagamento fácil via PIX.
          </p>
          <Button
            onClick={scrollToPlanos}
            className="backdrop-blur-md bg-white/20 border border-white/30 text-white text-lg px-8 py-6 rounded-full hover:bg-white/30 transition-all"
            data-testid="button-hero-cta"
          >
            Assinar Agora
          </Button>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="benefit-flexibilidade">
              <div className="w-16 h-16 bg-gradient-to-r from-[#007BFF] to-[#00AEEF] rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Sem Fidelidade</h3>
              <p className="text-muted-foreground">Cancele quando quiser, sem multas ou burocracias.</p>
            </div>
            
            <div className="text-center" data-testid="benefit-pagamento">
              <div className="w-16 h-16 bg-gradient-to-r from-[#007BFF] to-[#00AEEF] rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Pagamento Fácil</h3>
              <p className="text-muted-foreground">Pague com PIX de forma rápida e segura.</p>
            </div>
            
            <div className="text-center" data-testid="benefit-acesso">
              <div className="w-16 h-16 bg-gradient-to-r from-[#007BFF] to-[#00AEEF] rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Acesso Total</h3>
              <p className="text-muted-foreground">Aproveite todas as áreas e equipamentos da academia.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="planos" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-semibold text-center mb-12" data-testid="text-plans-title">
            Escolha Seu Plano
          </h2>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {[1, 2].map((i) => (
                <Card key={i} className="p-8 animate-pulse">
                  <div className="h-6 bg-muted rounded w-1/3 mb-4" />
                  <div className="h-8 bg-muted rounded w-2/3 mb-4" />
                  <div className="h-4 bg-muted rounded w-full mb-2" />
                  <div className="h-4 bg-muted rounded w-full mb-4" />
                  <div className="h-12 bg-muted rounded w-1/2 mb-6" />
                  <div className="h-12 bg-muted rounded w-full" />
                </Card>
              ))}
            </div>
          ) : isError ? (
            <div className="text-center py-12 max-w-md mx-auto" data-testid="error-loading-plans">
              <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <X className="w-8 h-8 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Erro ao Carregar Planos</h3>
              <p className="text-muted-foreground mb-6">
                Não foi possível carregar os planos. Por favor, tente novamente.
              </p>
              <Button
                onClick={() => refetch()}
                className="bg-gradient-to-r from-[#007BFF] to-[#00AEEF] text-white rounded-full px-6"
                data-testid="button-retry-plans"
              >
                Tentar Novamente
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {planos?.map((plano) => (
                <Card
                  key={plano.id}
                  className="p-8 hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-xl"
                  data-testid={`card-plano-${plano.tipo}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    {plano.tipo === "musculação" ? (
                      <Dumbbell className="w-6 h-6 text-[#007BFF]" />
                    ) : (
                      <Swords className="w-6 h-6 text-[#00AEEF]" />
                    )}
                    <Badge
                      className={`${
                        plano.tipo === "musculação"
                          ? "bg-[#007BFF]/10 text-[#007BFF]"
                          : "bg-[#00AEEF]/10 text-[#00AEEF]"
                      } rounded-full px-4`}
                    >
                      {plano.tipo.charAt(0).toUpperCase() + plano.tipo.slice(1)}
                    </Badge>
                  </div>

                  <h3 className="text-2xl font-semibold mb-2" data-testid={`text-plano-nome-${plano.tipo}`}>
                    {plano.nome}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {plano.duracaoMeses} {plano.duracaoMeses === 1 ? "mês" : "meses"}
                  </p>
                  <p className="text-foreground leading-relaxed mb-6" data-testid={`text-plano-descricao-${plano.tipo}`}>
                    {plano.descricao}
                  </p>

                  <div className="mb-6">
                    <span className="text-4xl font-bold" data-testid={`text-plano-preco-${plano.tipo}`}>
                      R$ {Number(plano.preco).toFixed(2).replace(".", ",")}
                    </span>
                    <span className="text-muted-foreground text-sm ml-2">/mês</span>
                  </div>

                  <Button
                    onClick={() => handleGerarPix(plano)}
                    className="w-full bg-gradient-to-r from-[#007BFF] to-[#00AEEF] text-white rounded-full py-6 text-lg font-semibold hover:brightness-110 transition-all"
                    data-testid={`button-gerar-pix-${plano.tipo}`}
                  >
                    Gerar PIX
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-gray-900 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Dumbbell className="w-8 h-8 text-[#007BFF]" />
                <span className="text-2xl font-bold bg-gradient-to-r from-[#007BFF] to-[#00AEEF] bg-clip-text text-transparent">
                  BlueFit
                </span>
              </div>
              <p className="text-muted-foreground">
                Transforme seu corpo e sua vida com a BlueFit.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <p className="text-muted-foreground mb-2">Email: contato@bluefit.com.br</p>
              <p className="text-muted-foreground mb-2">Tel: (11) 3456-7890</p>
              <p className="text-muted-foreground">São Paulo, SP</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Redes Sociais</h4>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-[#007BFF] transition-colors" data-testid="link-social-instagram">
                  Instagram
                </a>
                <a href="#" className="text-muted-foreground hover:text-[#007BFF] transition-colors" data-testid="link-social-facebook">
                  Facebook
                </a>
              </div>
            </div>
          </div>

          <div className="text-center text-muted-foreground text-sm border-t border-border pt-8">
            © 2024 BlueFit. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {/* PIX Payment Modal */}
      {showPixModal && pixData && selectedPlano && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setShowPixModal(false)}
          data-testid="modal-pix-overlay"
        >
          <div
            className="bg-background rounded-3xl max-w-lg w-full p-8 relative"
            onClick={(e) => e.stopPropagation()}
            data-testid="modal-pix-content"
          >
            <button
              onClick={() => setShowPixModal(false)}
              className="absolute top-4 right-4 p-2 hover-elevate rounded-full"
              data-testid="button-close-modal"
            >
              <X className="w-6 h-6" />
            </button>

            {!paymentConfirmed ? (
              <>
                <h3 className="text-2xl font-semibold mb-2" data-testid="text-modal-title">
                  Pagamento via PIX
                </h3>
                <p className="text-muted-foreground mb-6">
                  Escaneie o QR Code ou copie o código abaixo
                </p>

                <div className="mb-6 p-4 bg-muted rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Plano:</span>
                    <span className="font-semibold" data-testid="text-modal-plano-nome">
                      {selectedPlano.nome}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Duração:</span>
                    <span className="font-semibold">
                      {selectedPlano.duracaoMeses} {selectedPlano.duracaoMeses === 1 ? "mês" : "meses"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Valor:</span>
                    <span className="text-xl font-bold text-[#007BFF]" data-testid="text-modal-valor">
                      R$ {Number(selectedPlano.preco).toFixed(2).replace(".", ",")}
                    </span>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-xl border-2 border-gray-200 mb-6 flex items-center justify-center" data-testid="qrcode-container">
                  <QRCode value={pixData.code} size={200} />
                </div>

                <div className="mb-6">
                  <label className="text-sm text-muted-foreground mb-2 block">
                    Código PIX (Copia e Cola)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={pixData.code}
                      readOnly
                      className="flex-1 px-4 py-3 bg-muted rounded-xl font-mono text-xs border border-border"
                      data-testid="input-pix-code"
                    />
                    <Button
                      onClick={handleCopyPixCode}
                      variant="outline"
                      className="border-2 border-[#007BFF] text-[#007BFF] rounded-full px-6 hover:bg-blue-50"
                      data-testid="button-copy-pix"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copiar
                    </Button>
                  </div>
                </div>

                <Button
                  onClick={handleConfirmPayment}
                  className="w-full bg-gradient-to-r from-[#007BFF] to-[#00AEEF] text-white rounded-full py-6 text-lg font-semibold hover:brightness-110 transition-all"
                  data-testid="button-confirm-payment"
                >
                  Confirmar Pagamento
                </Button>

                <p className="text-xs text-center text-muted-foreground mt-4">
                  Após realizar o pagamento, clique em "Confirmar Pagamento"
                </p>
              </>
            ) : (
              <div className="text-center py-8" data-testid="success-confirmation">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-in zoom-in duration-500">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h3 className="text-2xl font-semibold mb-2 text-green-600" data-testid="text-success-title">
                  Pagamento Confirmado!
                </h3>
                <p className="text-muted-foreground mb-6">
                  Bem-vindo à BlueFit! Você receberá as instruções de acesso em breve.
                </p>
                <Button
                  onClick={() => {
                    setShowPixModal(false);
                    setPaymentConfirmed(false);
                  }}
                  className="bg-gradient-to-r from-[#007BFF] to-[#00AEEF] text-white rounded-full px-8"
                  data-testid="button-close-success"
                >
                  Fechar
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
