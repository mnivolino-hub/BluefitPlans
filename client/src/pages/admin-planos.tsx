import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Plus, Edit, Trash2 } from "lucide-react";
import AdminLayout from "@/components/admin-layout";
import type { Plano, InsertPlano } from "@shared/schema";

export default function AdminPlanos() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPlano, setEditingPlano] = useState<Plano | null>(null);
  const [formData, setFormData] = useState<InsertPlano>({
    nome: "",
    tipo: "musculação",
    descricao: "",
    preco: "0",
    duracaoMeses: 1,
  });
  const { toast } = useToast();

  const { data: planos, isLoading } = useQuery<Plano[]>({
    queryKey: ["/api/admin/planos"],
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertPlano) => apiRequest("POST", "/api/admin/planos", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/planos"] });
      queryClient.invalidateQueries({ queryKey: ["/api/planos"] });
      toast({ title: "Plano criado com sucesso!" });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: () => {
      toast({ title: "Erro ao criar plano", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InsertPlano> }) =>
      apiRequest("PUT", `/api/admin/planos/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/planos"] });
      queryClient.invalidateQueries({ queryKey: ["/api/planos"] });
      toast({ title: "Plano atualizado com sucesso!" });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: () => {
      toast({ title: "Erro ao atualizar plano", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/admin/planos/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/planos"] });
      queryClient.invalidateQueries({ queryKey: ["/api/planos"] });
      toast({ title: "Plano excluído com sucesso!" });
    },
    onError: () => {
      toast({ title: "Erro ao excluir plano", variant: "destructive" });
    },
  });

  const resetForm = () => {
    setFormData({
      nome: "",
      tipo: "musculação",
      descricao: "",
      preco: "0",
      duracaoMeses: 1,
    });
    setEditingPlano(null);
  };

  const handleOpenDialog = (plano?: Plano) => {
    if (plano) {
      setEditingPlano(plano);
      setFormData({
        nome: plano.nome,
        tipo: plano.tipo,
        descricao: plano.descricao,
        preco: plano.preco,
        duracaoMeses: plano.duracaoMeses,
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPlano) {
      updateMutation.mutate({ id: editingPlano.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este plano?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-semibold">Gerenciar Planos</h2>
          <Button
            onClick={() => handleOpenDialog()}
            className="bg-gradient-to-r from-[#007BFF] to-[#00AEEF] text-white"
            data-testid="button-create-plano"
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo Plano
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="h-6 bg-muted rounded w-2/3 mb-4" />
                <div className="h-4 bg-muted rounded w-full mb-2" />
                <div className="h-4 bg-muted rounded w-full mb-4" />
                <div className="h-10 bg-muted rounded w-1/3" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {planos?.map((plano) => (
              <Card key={plano.id} className="p-6" data-testid={`plano-card-${plano.id}`}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{plano.nome}</h3>
                    <span className="text-sm text-muted-foreground capitalize">
                      {plano.tipo}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleOpenDialog(plano)}
                      data-testid={`button-edit-${plano.id}`}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(plano.id)}
                      data-testid={`button-delete-${plano.id}`}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{plano.descricao}</p>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#007BFF]">
                    R$ {Number(plano.preco).toFixed(2).replace(".", ",")}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {plano.duracaoMeses} {plano.duracaoMeses === 1 ? "mês" : "meses"}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent data-testid="dialog-plano-form">
            <DialogHeader>
              <DialogTitle>
                {editingPlano ? "Editar Plano" : "Novo Plano"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome do Plano</Label>
                <Input
                  id="nome"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  required
                  data-testid="input-nome"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tipo">Tipo</Label>
                <Select
                  value={formData.tipo}
                  onValueChange={(value) => setFormData({ ...formData, tipo: value })}
                >
                  <SelectTrigger data-testid="select-tipo">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="musculação">Musculação</SelectItem>
                    <SelectItem value="lutas">Lutas</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="descricao">Descrição</Label>
                <Textarea
                  id="descricao"
                  value={formData.descricao}
                  onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                  required
                  rows={3}
                  data-testid="input-descricao"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="preco">Preço (R$)</Label>
                  <Input
                    id="preco"
                    type="number"
                    step="0.01"
                    value={formData.preco}
                    onChange={(e) => setFormData({ ...formData, preco: e.target.value })}
                    required
                    data-testid="input-preco"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duracao">Duração (meses)</Label>
                  <Input
                    id="duracao"
                    type="number"
                    min="1"
                    value={formData.duracaoMeses}
                    onChange={(e) =>
                      setFormData({ ...formData, duracaoMeses: parseInt(e.target.value) })
                    }
                    required
                    data-testid="input-duracao"
                  />
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-[#007BFF] to-[#00AEEF] text-white"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  data-testid="button-submit-plano"
                >
                  {editingPlano ? "Atualizar" : "Criar"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
