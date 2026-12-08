# Franquia simplificada CAT — Cursos especializados Detran-PA (autoescolas do Pará)

> Versão 2 (substitui a anterior com polos regionais). Preços da CAT: **R$ 245/mês** e **R$ 180 por certificação**. O restante (nº de autoescolas, volume, custos, preço de revenda) é ESTIMATIVA a validar. Documento aditivo, sem alterar código.

## 1. Modelo
Sem polos e sem taxa de adesão alta: **qualquer autoescola (CFC) do Pará** adere e paga à CAT apenas duas coisas.

| Item | Quem paga | Valor |
|---|---|---|
| Uso da plataforma (manutenção) | Autoescola | **R$ 245,00/mês** |
| Repasse por certificação Detran emitida | Autoescola | **R$ 180,00 por certificação** |

A autoescola vende o curso ao aluno/condutor pelo preço que quiser e **fica com a diferença**. A CAT fornece plataforma, conteúdo, emissão e controle.

Exemplo para a autoescola (revenda hipotética de R$ 350, a validar no mercado): 10 certificações/mês = 3.500 − 1.800 repasse − 245 plataforma = **R$ 1.455/mês de margem**. Ponto de equilíbrio da plataforma: 2 certificações/mês.

## 2. Receita da CAT (cenários ilustrativos)
Receita por autoescola/mês = 245 + (nº certificações × 180).

| Autoescolas ativas | 5 certif./mês cada | 10 certif./mês cada |
|---|---|---|
| 50 | R$ 57.250 | R$ 102.250 |
| 100 | R$ 114.500 | R$ 204.500 |
| 200 | R$ 229.000 | R$ 409.000 |

Parte fixa (mensalidades) com 100 autoescolas: R$ 24.500/mês, que cobre a manutenção independentemente do volume. Descontar impostos, taxa de pagamento, suporte e custos de conteúdo/hospedagem (não levantados).
O nº real de autoescolas no PA **não foi confirmado** (pedir lista ao Detran-PA ou ao sindicato do setor).

## 3. Como garantir o repasse (ponto crítico)
O risco principal do modelo é a autoescola emitir e não repassar. Controles recomendados:
1. **Certificado só é liberado após o pagamento** dos R$ 180 (Pix/boleto gerado na hora) ou por **crédito pré-pago** (pacotes: 10, 25, 50 certificações, com desconto opcional).
2. Adesão (uso da plataforma) de R$ 245 adiantada, recorrente; bloqueio da plataforma com 5–10 dias de atraso.
3. Relatório mensal de emissões por autoescola, conciliado com os pagamentos.
4. Contrato de adesão com cláusula de multa, auditoria e rescisão.

## 4. Pontos de atenção legais
- **Isto é franquia ou licença de uso?** Se a CAT apenas licencia a plataforma e cobra por certificação, pode não configurar franquia; se cede marca e método de operação, configura e exige **COF** (Lei 13.966/2019, entrega ≥10 dias antes do contrato) e registro da marca no INPI. Consultar advogado para escolher a estrutura (contrato de licença SaaS é mais simples).
- **Cursos especializados Detran/Senatran:** a CAT (ou seu provedor) precisa ter homologação/credenciamento para ministrar e certificar no Pará, e as autoescolas precisam poder ofertá-los. **Não foi confirmado** com o Detran-PA. Resolução Contran 1.020/2025 mudou entidades habilitadas e validade; verificar a norma estadual.
- Cursos que exigem aula ao vivo (síncrono) ou monitoramento eletrônico não cabem em EAD gravado; checar por curso.
- Proteção de dados (LGPD): a CAT processa dados de alunos das autoescolas, então precisa de cláusula de operador/controlador.

## 5. Impacto no sistema atual
| Mudança | Risco | Como evitar quebra |
|---|---|---|
| Cadastro da autoescola como cliente | Baixo | Reusar `Company`/`Client` |
| Adesão R$ 245 recorrente | Baixo/Médio | Lançamento próprio em `LancamentoFinanceiro`; não alterar BMM |
| Cobrança por certificação antes de emitir | **Médio**: toca o fluxo de emissão (`validarEmissao`, `certControl`) | Nova checagem opcional só para contas "autoescola"; demais fluxos intactos |
| Crédito pré-pago de certificações | Médio | Entidade nova (saldo/extrato), separada das atuais |
| Autoescola enxergar só seus alunos | Médio (permissões) | Perfil de acesso novo com filtro por empresa, usando `PermissionsContext` sem alterar os perfis existentes |
Sem polos, **não é preciso multi-unidade**, o que reduz muito o risco em relação à versão anterior.

## 6. Próximos passos
1. Confirmar com o Detran-PA a homologação e a norma de EAD para os cursos especializados.
2. Levantar a lista de autoescolas do PA e o preço de revenda praticado.
3. Pilotar com 5–10 autoescolas (Belém e interior) antes de abrir para todas.
4. Definir estrutura jurídica (licença SaaS x franquia) e contrato de adesão.

## Fontes
- [Resolução Contran 1.020/2025](https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf) · [Portaria Senatran 923/2025](https://www.gov.br/transportes/pt-br/assuntos/transito/arquivos-senatran/portarias/2025/Portaria9232025.pdf) · [Lei 13.966/2019](https://planalto.gov.br/ccivil_03/_Ato2019-2022/2019/Lei/L13966.htm)
