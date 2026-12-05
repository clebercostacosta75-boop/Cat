import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, Eye, Trash2, Pencil } from "lucide-react";

const brl = (v) =>
  Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// Valores informados pelo parceiro (pré-preenchidos, editáveis)
const PACOTES_PADRAO = [
  { descricao: "Armação + lentes visão simples", valor: 250 },
  { descricao: "Armação + multifocal antirreflexo com filtro azul", valor: 350 },
  { descricao: "Armação + multifocal fotossensível + filtro azul", valor: 450 },
];

const vazio = () => ({
  nome: "", cnpj: "", responsavel: "", telefone: "", email: "", cidade: "",
  medico_oftalmologista: "", crm: "",
  diaria_valor: 1400, diaria_pessoas_incluidas: 25, diaria_capacidade_maxima: 30,
  pacotes: PACOTES_PADRAO.map((p) => ({ ...p })),
  ativo: true, observacoes: "",
});

export default function ParceirosOftalmologicosPage() {
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(vazio());

  const { data: parceiros = [] } = useQuery({
    queryKey: ["parceirosOftalmologicos"],
    queryFn: () => base44.entities.ParceiroOftalmologico.list(),
    initialData: [],
  });

  const done = () => {
    qc.invalidateQueries({ queryKey: ["parceirosOftalmologicos"] });
    setShowForm(false); setEditing(null); setForm(vazio());
  };
  const save = useMutation({
    mutationFn: (d) => editing
      ? base44.entities.ParceiroOftalmologico.update(editing.id, d)
      : base44.entities.ParceiroOftalmologico.create(d),
    onSuccess: done,
  });
  const remove = useMutation({
    mutationFn: (id) => base44.entities.ParceiroOftalmologico.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["parceirosOftalmologicos"] }),
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setPacote = (i, k, v) =>
    set("pacotes", form.pacotes.map((p, idx) => (idx === i ? { ...p, [k]: v } : p)));
  const num = (v) => (v === "" ? "" : Number(v));

  const porPessoa = form.diaria_pessoas_incluidas > 0
    ? form.diaria_valor / form.diaria_pessoas_incluidas : 0;

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-stone-900 flex items-center gap-2">
              <Eye className="w-7 h-7" /> Parceria Oftalmológica
            </h1>
            <p className="text-stone-600 mt-1">Clínicas parceiras, diária de atendimento e pacotes de óculos</p>
          </div>
          <Button className="bg-emerald-600 hover:bg-emerald-700"
            onClick={() => { setEditing(null); setForm(vazio()); setShowForm(true); }}>
            <Plus className="w-5 h-5 mr-2" /> Novo Parceiro
          </Button>
        </div>

        {showForm && (
          <Card className="border-none shadow-xl">
            <CardHeader><CardTitle>{editing ? "Editar" : "Novo"} Parceiro</CardTitle></CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); save.mutate(form); }}>
                <div className="grid md:grid-cols-3 gap-4">
                  {[["nome","Nome *"],["cnpj","CNPJ"],["responsavel","Responsável"],
                    ["telefone","Telefone"],["email","E-mail"],["cidade","Cidade"],
                    ["medico_oftalmologista","Profissional responsável"],["crm","Registro (CRM / CROO)"]].map(([k, l]) => (
                    <div key={k} className="space-y-2">
                      <Label>{l}</Label>
                      <Input value={form[k] || ""} required={k === "nome"}
                        onChange={(e) => set(k, e.target.value)} />
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <Label>Tipo de profissional</Label>
                  <select className="border rounded-md h-9 px-2 w-full md:w-64" value={form.profissional_tipo || ""}
                    onChange={(e) => set("profissional_tipo", e.target.value)}>
                    <option value="">Selecione</option>
                    <option>Médico oftalmologista</option>
                    <option>Optometrista</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2"><Label>Diária (R$)</Label>
                    <Input type="number" step="0.01" value={form.diaria_valor}
                      onChange={(e) => set("diaria_valor", num(e.target.value))} /></div>
                  <div className="space-y-2"><Label>Pessoas incluídas</Label>
                    <Input type="number" value={form.diaria_pessoas_incluidas}
                      onChange={(e) => set("diaria_pessoas_incluidas", num(e.target.value))} /></div>
                  <div className="space-y-2"><Label>Capacidade máxima</Label>
                    <Input type="number" value={form.diaria_capacidade_maxima}
                      onChange={(e) => set("diaria_capacidade_maxima", num(e.target.value))} /></div>
                </div>
                <p className="text-sm text-stone-500">
                  Custo por pessoa na diária: <b>{brl(porPessoa)}</b>
                </p>

                <div className="space-y-2">
                  <Label>Pacotes (armação + lentes)</Label>
                  {form.pacotes.map((p, i) => (
                    <div key={i} className="grid grid-cols-[1fr_140px_40px] gap-2">
                      <Input value={p.descricao} onChange={(e) => setPacote(i, "descricao", e.target.value)} />
                      <Input type="number" step="0.01" value={p.valor}
                        onChange={(e) => setPacote(i, "valor", num(e.target.value))} />
                      <Button type="button" variant="ghost"
                        onClick={() => set("pacotes", form.pacotes.filter((_, x) => x !== i))}>
                        <Trash2 className="w-4 h-4 text-red-500" /></Button>
                    </div>
                  ))}
                  <Button type="button" variant="outline"
                    onClick={() => set("pacotes", [...form.pacotes, { descricao: "", valor: 0 }])}>
                    <Plus className="w-4 h-4 mr-1" /> Adicionar pacote</Button>
                </div>

                <div className="space-y-2"><Label>Observações</Label>
                  <Textarea value={form.observacoes || ""} onChange={(e) => set("observacoes", e.target.value)} /></div>

                <div className="flex gap-2">
                  <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700">Salvar</Button>
                  <Button type="button" variant="outline" onClick={done}>Cancelar</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="grid md:grid-cols-2 gap-4">
          {parceiros.map((p) => (
            <Card key={p.id} className="border-none shadow-lg">
              <CardHeader className="flex flex-row justify-between items-start">
                <div>
                  <CardTitle>{p.nome}</CardTitle>
                  <p className="text-sm text-stone-500">{p.cidade} {p.medico_oftalmologista && `• ${p.profissional_tipo || ""} ${p.medico_oftalmologista}${p.crm ? " (" + p.crm + ")" : ""}`}</p>
                </div>
                <Badge variant={p.ativo ? "default" : "secondary"}>{p.ativo ? "Ativo" : "Inativo"}</Badge>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div>Diária: <b>{brl(p.diaria_valor)}</b> — {p.diaria_pessoas_incluidas} pessoas (até {p.diaria_capacidade_maxima})</div>
                {(p.pacotes || []).map((x, i) => (
                  <div key={i} className="flex justify-between"><span>{x.descricao}</span><b>{brl(x.valor)}</b></div>
                ))}
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" onClick={() => { setEditing(p); setForm({ ...vazio(), ...p }); setShowForm(true); }}>
                    <Pencil className="w-4 h-4 mr-1" />Editar</Button>
                  <Button size="sm" variant="ghost" onClick={() => confirm("Excluir parceiro?") && remove.mutate(p.id)}>
                    <Trash2 className="w-4 h-4 text-red-500" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
          {parceiros.length === 0 && <p className="text-stone-500">Nenhum parceiro cadastrado.</p>}
        </div>
      </div>
    </div>
  );
}
