import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AdminLayout from "@/components/admin-layout";
import type { Pagamento } from "@shared/schema";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function AdminPagamentos() {
  const { data: pagamentos, isLoading } = useQuery<Pagamento[]>({
    queryKey: ["/api/admin/pagamentos"],
  });

  const formatCurrency = (value: string) => {
    return `R$ ${Number(value).toFixed(2).replace(".", ",")}`;
  };

  const formatDate = (date: Date | string) => {
    return format(new Date(date), "dd/MM/yyyy HH:mm", { locale: ptBR });
  };

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">Histórico de Pagamentos</h2>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="h-6 bg-muted rounded w-1/3 mb-2" />
                <div className="h-4 bg-muted rounded w-1/2 mb-4" />
                <div className="h-4 bg-muted rounded w-1/4" />
              </Card>
            ))}
          </div>
        ) : pagamentos && pagamentos.length > 0 ? (
          <div className="space-y-4">
            {pagamentos.map((pagamento) => (
              <Card key={pagamento.id} className="p-6" data-testid={`pagamento-card-${pagamento.id}`}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-1">
                      Pagamento #{pagamento.id.substring(0, 8)}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(pagamento.criadoEm)}
                    </p>
                  </div>
                  <Badge
                    className={
                      pagamento.status === "confirmado"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }
                  >
                    {pagamento.status === "confirmado" ? "Confirmado" : "Pendente"}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Valor</p>
                    <p className="text-lg font-semibold text-[#007BFF]">
                      {formatCurrency(pagamento.valor)}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Método</p>
                    <p className="font-medium">{pagamento.metodo}</p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Plano ID</p>
                    <p className="font-mono text-sm">{pagamento.planoId.substring(0, 12)}...</p>
                  </div>
                </div>

                {pagamento.pixCode && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-2">Código PIX</p>
                    <p className="font-mono text-xs bg-muted p-3 rounded break-all">
                      {pagamento.pixCode}
                    </p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">Nenhum pagamento registrado ainda.</p>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}
