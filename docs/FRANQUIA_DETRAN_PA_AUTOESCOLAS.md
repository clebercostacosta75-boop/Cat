# Franquia simplificada CAT — Cursos especializados Detran-PA (autoescolas do Pará)

> Versão 3. Preços da CAT: **R$ 49,99/mês** de plataforma e repasse por certificação de **R$ 175 / 165 / 150** conforme a faixa mensal. O restante (nº de autoescolas, volume, custos, preço de revenda) é ESTIMATIVA a validar. Documento aditivo, sem alterar código.

## 1. Modelo (versão 3)
Qualquer autoescola (CFC) do Pará adere e paga à CAT:

| Item | Valor |
|---|---|
| Mensalidade de acesso à plataforma | **R$ 49,99/mês** |
| Repasse por certificação — de 1 a 30 no mês | **R$ 175,00** |
| Repasse por certificação — de 31 a 50 no mês | **R$ 165,00** |
| Repasse por certificação — de 51 a 100 no mês | **R$ 150,00** |

**Incluso:** acesso dos alunos à plataforma, monitoramento do aluno na plataforma e **registro do certificado junto ao Detran-PA**.
**Faixas escalonadas (recomendado):** cada faixa vale só para as certificações dentro dela. Ex.: 40 certificações = 30×175 + 10×165 = R$ 6.900. Se a faixa valesse para o total, quem passa de 30 para 31 pagaria menos no total (efeito degrau). **A definir:** contagem mensal e preço acima de 100.

Exemplo para a autoescola (revenda hipotética de R$ 350, a validar): 10 certificações/mês = 3.500 − 1.750 − 49,99 = **R$ 1.700/mês**. A mensalidade se paga com 1 certificação.

## 2. Receita da CAT
Ver `PLANILHA_PRECIFICACAO_AUTOESCOLAS_PA.xlsx` (premissas editáveis). Cenário base (60 autoescolas, 10 certificações cada): receita ~R$ 108 mil/mês, resultado ~R$ 64 mil/mês com custos estimados. **A mensalidade quase não gera receita (R$ 3 mil/mês no base); o negócio é o repasse por certificação.** A CAT precisa cobrir monitoramento e registro no Detran com o que sobra.

## 3. Como garantir o repasse (ponto crítico)
O risco principal do modelo é a autoescola emitir e não repassar. Controles recomendados:
1. **Certificado só é liberado após o pagamento** dos R$ 180 (Pix/boleto gerado na hora) ou por **crédito pré-pago** (pacotes: 10, 25, 50 certificações, com desconto opcional).
2. Mensalidade de R$ 49,99 adiantada, recorrente; bloqueio da plataforma com 5–10 dias de atraso.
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
| Mensalidade R$ 49,99 recorrente | Baixo/Médio | Lançamento próprio em `LancamentoFinanceiro`; não alterar BMM |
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
