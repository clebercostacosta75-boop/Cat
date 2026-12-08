# Franquia CAT — Cursos Detran-PA para autoescolas (144 municípios do Pará)

> Rascunho. Preços de venda são os definidos pela CAT; **todo o restante (nº de autoescolas, adesão, royalties, custos) é ESTIMATIVA** a validar. Documento aditivo, sem alterar código.

## 1. Oferta definida
| Item | Valor |
|---|---|
| Uso da plataforma pela autoescola (CFC) | **R$ 399,99/mês** |
| Cada curso (formação **ou** atualização/renovação de certificados) | **R$ 180,00 por aluno/curso** |
| Território | Somente Pará, 144 municípios |

## 2. Estrutura da franquia (proposta)
Em vez de 144 franquias, **polos regionais** (cada um com exclusividade sobre um grupo de municípios), que vendem a plataforma, dão suporte e cobram as autoescolas da região:

| Polo (sugestão) | Foco |
|---|---|
| Belém / Região Metropolitana | maior concentração de CFCs |
| Nordeste (Castanhal, Bragança) | |
| Sudeste (Marabá, Parauapebas) | |
| Sul/Sudoeste (Redenção, Xinguara) | |
| Baixo Amazonas (Santarém) | |
| Xingu/Transamazônica (Altamira) | |
| Tapajós (Itaituba) | |
| Marajó | atendimento remoto/ribeirinho |

Alternativa: **master franquia estadual** (um franqueado único para o PA que subfranqueia). Mais simples de gerir, mas concentra risco.

**Condições sugeridas (estimativa):** taxa de franquia R$ 15–30 mil por polo; royalties de 15% sobre mensalidades e cursos (plataforma digital tem custo baixo); meta mínima de autoescolas ativas por polo em 6 meses; contrato de 5 anos.

## 3. Potencial de receita (cenários ilustrativos)
Premissa: cada CFC ativo vende em média **10 cursos/mês** (a validar com o volume real de alunos).
Receita por CFC/mês = 399,99 + 10 × 180 = **R$ 2.199,99**.

| CFCs ativas no PA | Receita bruta/mês | Royalties 15% (CAT) | Fica com a rede de polos (85%) |
|---|---|---|---|
| 50 | ~R$ 110 mil | ~R$ 16,5 mil | ~R$ 93,5 mil |
| 100 | ~R$ 220 mil | ~R$ 33 mil | ~R$ 187 mil |
| 200 | ~R$ 440 mil | ~R$ 66 mil | ~R$ 374 mil |

Sensibilidade: com 5 cursos/mês por CFC, a receita por CFC cai para R$ 1.299,99 (−41%). O número real de autoescolas no PA **não consegui confirmar** (a busca não trouxe dados do Detran-PA); pedir a lista de CFCs credenciados ao Detran-PA ou ao sindicato do setor.

## 4. Risco regulatório (o mais importante)
- **Resolução Contran 1.020/2025:** acabou a carga mínima de 45 h do curso teórico e ampliou quem pode ofertar (autoescolas presencial/EAD, entidades privadas de EAD, o curso gratuito do governo). Isso pode **reduzir** a demanda por cursos pagos de formação e pressionar o preço de R$ 180.
- Há relato de que muitos Detrans ainda não regulamentaram a transição; **a regra do Detran-PA não foi confirmada**. Ver portarias do Detran-PA e a Portaria Senatran 923/2025.
- **Curso de reciclagem/atualização:** fontes indicam que não pode ser EAD assíncrono (gravado); exige participação **ao vivo (síncrono)**. Isso exige estrutura de aula ao vivo e monitoramento.
- Outros estados (ex.: Goiás) exigem que a autoescola use empresa de **monitoramento eletrônico habilitada** pelo Detran para EAD síncrono. Verificar se o PA exige e se a CAT/plataforma precisa de credenciamento/homologação.
- Franquia exige **COF** (Lei 13.966/2019) entregue ≥10 dias antes da assinatura e marca registrada no INPI.

## 5. Preço: o que avaliar
- R$ 399,99 de mensalidade é alto para CFC pequeno do interior; considerar **faixas** por porte (ex.: até 30 alunos/mês, 31–100, 100+) ou mensalidade reduzida com mais custo por curso.
- R$ 180 por curso igual para formação e atualização ignora a diferença de esforço (atualização é mais curta). Testar R$ 180 formação / valor menor para atualização, ou pacotes (10 cursos = −10%).
- Inadimplência: cobrar mensalidade adiantada (Pix/boleto recorrente) e bloquear a plataforma após 5–10 dias de atraso.

## 6. Impacto no sistema atual (decidir antes de implementar)
| Mudança | Risco | Como evitar quebra |
|---|---|---|
| Cadastro de CFC (autoescola) como cliente | Baixo | Reusar `Company`/`Client`; sem campos obrigatórios novos |
| Mensalidade recorrente e cobrança por curso | Médio | Lançamento próprio em `LancamentoFinanceiro`, sem mexer no cálculo de BMM |
| Separar dados por polo (cada franqueado só vê seus CFCs) | **Alto**: permissões, financeiro e certificados hoje não são multi-unidade | Campo opcional `polo_id` + filtro por permissão, com testes, após piloto |
| Certificados com padrão Detran-PA | Médio | Novo `CertificateModel`; não alterar os existentes |
| Aulas ao vivo (síncronas) e controle de presença | Médio | Reaproveitar `AttendanceCall/Confirm`, sem mudá-los |

## 7. Próximos passos
1. Levantar no Detran-PA: lista de CFCs, norma estadual de EAD e exigência de monitoramento.
2. Confirmar se a CAT/provedor tem homologação para formação e atualização no PA.
3. Pilotar com 5–10 autoescolas em Belém antes de abrir polos.
4. Definir polos e fechar COF/contrato com advogado.

## Fontes
- [Resolução Contran 1.020/2025](https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf) · [Portal do Trânsito: o que muda](https://www.portaldotransito.com.br/noticias/fiscalizacao-e-legislacao/carteira-de-habilitacao-cnh/primeira-habilitacao/o-que-muda-na-formacao-de-condutores-agora-veja-como-era-e-como-ficou/amp/) · [Reciclagem exige aula ao vivo](https://www.portaldotransito.com.br/noticias/fiscalizacao-e-legislacao/carteira-de-habilitacao-cnh/reciclagem-de-cnh/curso-de-reciclagem-da-cnh-nova-regra-acaba-com-ead-gravado-e-exige-participacao-ao-vivo/?noamp=mobile)
- [Portaria Senatran 923/2025](https://www.gov.br/transportes/pt-br/assuntos/transito/arquivos-senatran/portarias/2025/Portaria9232025.pdf) · [Lei 13.966/2019](https://planalto.gov.br/ccivil_03/_Ato2019-2022/2019/Lei/L13966.htm)
