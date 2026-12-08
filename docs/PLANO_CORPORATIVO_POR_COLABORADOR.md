# Plano Corporativo CAT — "plano de saúde" de treinamentos por colaborador

> **Rascunho com preços ESTIMADOS** (faixas a validar com os custos reais da CAT). Documento aditivo: não altera código.
> Não consegui acessar o catálogo de eadcatcursos.com.br; os cursos citados são exemplos. Envie a lista real (curso, carga horária, preço avulso, custo) para fechar a tabela.

## 1. A ideia
A empresa parceira paga uma **mensalidade por vida (colaborador ativo)** e o colaborador passa a ter acesso à "rede" de treinamentos, como num plano de saúde: carteirinha digital, cobertura por plano, coparticipação para o que é presencial, reciclagens automáticas e relatório de conformidade para o RH/SST.

| Plano de saúde | Equivalente CAT |
|---|---|
| Titular / vida | Colaborador ativo cadastrado |
| Plano (enfermaria, apartamento…) | Essencial, Profissional, Motorista/Frota |
| Carteirinha | Carteirinha digital com QR (já existe QR em certificados) |
| Rede credenciada | EAD + polos/franqueados para parte prática |
| Coparticipação | Cobrança extra por curso presencial/prática |
| Carência | Sem carência para EAD; 30 dias para presencial |
| Sinistralidade | Uso (nº de cursos/hora de tutoria) → controla com política de uso justo |
| Reajuste anual | IPCA no aniversário do contrato |

## 2. Planos e preços sugeridos (por colaborador/mês, estimativa)
| Plano | Preço/vida | Inclui |
|---|---|---|
| **Essencial** | R$ 22 | NRs que admitem EAD (integração/NR-1, CIPA, EPI, etc.), certificado digital, painel de vencimentos |
| **Profissional** | R$ 42 | Essencial + reciclagens automáticas, trilhas por função, comprovação para eSocial, suporte ao RH |
| **Motorista / Frota** | R$ 69 | Profissional + cursos especializados de trânsito em EAD (transporte coletivo, escolar, emergência, produtos perigosos), alerta de vencimento |
| **Corporativo** | sob consulta | Tudo + turmas in company presenciais, auditoria, gestor de conta |

**Descontos por volume:** 10–49 vidas: tabela · 50–199: −10% · 200+: −20%.
**Regras:** mínimo de 10 vidas; faturamento mínimo de 80% das vidas contratadas; contrato de 12 meses (desconto de 5% se pagar anual); taxa de adesão R$ 150 (ou isenta no anual); presencial/prática por **coparticipação** (ex.: R$ 120–350 por curso, conforme NR); uso justo de ex. 12 cursos/vida/ano.

## 3. Como saber se fecha a conta (exemplo)
Empresa com 100 colaboradores no Profissional: **R$ 4.200/mês (R$ 50.400/ano)**.
Custo marginal estimado por vida (plataforma, tutoria, emissão, cobrança): R$ 8–12 → margem bruta ~70–80%.
Comparação com avulso: se a empresa treina hoje 100 pessoas × 3 cursos/ano a ~R$ 90 = R$ 27.000/ano, o plano parece mais caro. O argumento de venda deve ser **gestão e conformidade** (nada vence, tudo comprovado, previsibilidade de caixa), e o plano deve ser calibrado para empresas com alta rotatividade e muitas reciclagens. Valide o avulso real da CAT; se o ticket for mais alto, os preços acima têm folga.

## 4. Restrições legais que definem o que entra em cada plano
- **NRs:** a NR-1 (Anexo II) admite EAD/semipresencial, mas cada NR pode restringir. Fonte secundária informa que a NR-35 passou a exigir treinamento **presencial** (Portaria MTE 1.259/2026, item 35.4.5) e a NR-10 exige prática presencial. **Confirmar no DOU/gov.br antes de vender EAD dessas NRs.** O plano deve listar claramente "EAD" x "presencial (coparticipação)".
- **Cursos de trânsito (Detran/Senatran):** a Resolução Contran 1.020/2025 reorganizou os cursos especializados (inclusive retirou a validade periódica do MOPP) e mudou as entidades habilitadas. A CAT só pode vender como EAD se for **homologada pela Senatran/Detran** para aquele curso; senão, vender como intermediação de parceiro homologado.
- Certificado precisa ter conteúdo mínimo e instrutor habilitado de cada NR; emissão de nota/contrato de prestação de serviço recorrente.

## 5. Como apresentar à empresa (roteiro de proposta, 1 página)
1. Problema: vencimentos, multas, afastamento de operação, retrabalho de RH.
2. Solução: "Um plano, todos os treinamentos obrigatórios, sem surpresa".
3. Tabela de planos (acima) + o que é EAD e o que é coparticipação.
4. Prova: painel de conformidade, carteirinha, relatório mensal para auditoria/eSocial.
5. Simulação com o nº de vidas da empresa (economia de tempo + previsibilidade).
6. Contrato 12 meses, SLA de atendimento, reajuste IPCA.

## 6. Impacto no sistema atual (a decidir antes de implementar)
O sistema já tem `CoursePackage`, `Contract`, BMM (fatura mensal), `LancamentoFinanceiro`, `Lead` e portais de empresa/aluno, que cobrem boa parte do modelo.

| Mudança | Risco | Como evitar quebra |
|---|---|---|
| Entidade nova `PlanoCorporativo` (planos e regras) | Baixo | Arquivo novo em `base44/entities`, sem tocar nas existentes |
| Entidade nova `AdesaoColaborador` (vida ativa, plano, status) | Baixo | Idem; liga empresa↔aluno por IDs |
| Fatura mensal por nº de vidas via BMM | **Médio**: BMM hoje fatura serviços prestados | Gerar como lançamento próprio ("mensalidade plano"), sem alterar o cálculo atual |
| Liberar cursos conforme o plano | Médio: toca matrícula/permissão | Checagem nova e opcional, só para quem tem adesão; demais fluxos intactos |
| Carteirinha digital | Baixo | Componente novo reaproveitando `qrcode.react` |

Sugestão: começar por uma **proposta comercial/simulador** (página nova, sem dados sensíveis) e só depois automatizar cobrança.

## 7. Próximos passos
1. Enviar catálogo e custos reais do eadcatcursos.com.br.
2. Confirmar quais NRs e cursos de trânsito podem ser EAD pela CAT (homologações).
3. Fechar preços e montar a proposta/simulador.

## Fontes
- Preço por usuário em LMS e conteúdo corporativo: [Hackceleration](https://hackceleration.com/pt/labs/melhor/plataforma-lms-corporativa), [Edutin](https://edutin.com/br/capacitacion-para-equipos)
- EAD em NRs: [Engehall](https://engehall.com.br/nr-treinamento-online-ou-presencial/), [NR-10 EAD](https://www.osetoreletrico.com.br/?p=169107), [NR-1 atualizada](https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-01-atualizada-2025-i.pdf)
- Trânsito: [Resolução Contran 1.020/2025](https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf), [FAEP/Senat](https://cnabrasil.org.br/noticias/sistema-faep-segue-autorizado-a-ministrar-cursos-de-transportes-especializados)

---

## 8. Oferta definida pela CAT: plataforma + cursos normativos (NR)
| Item | Valor |
|---|---|
| Uso da plataforma com os cursos normativos | **R$ 249,99/mês** |
| Cada curso normativo concluído/matriculado | **R$ 29,99** |
| Certificação | **Não inclusa** (cobrada à parte ou emitida por parceiro) |

**Atenção ao "sem certificações":** na prática, o treinamento de NR só vale perante a fiscalização com certificado válido (conteúdo mínimo, carga horária, instrutor/responsável). Sem certificado, a empresa não comprova o treinamento. Definir antes de vender: (a) certificado como item pago à parte (ex.: R$ X por emissão), (b) emitido pela própria empresa/SST, ou (c) emitido por parceiro habilitado. Isso precisa constar na proposta para evitar reclamação.

### Simulações (cliente paga por curso, não por vida)
| Perfil | Cursos/ano | Conta anual | Equivale a |
|---|---|---|---|
| Empresa pequena: 20 colab. × 2 cursos | 40 | 12 × 249,99 + 40 × 29,99 = **R$ 4.199** | ~R$ 210/colab./ano |
| Média: 100 colab. × 3 cursos | 300 | 2.999,88 + 8.997 = **R$ 11.997** | ~R$ 120/colab./ano |
| Grande: 500 colab. × 3 cursos | 1.500 | 2.999,88 + 44.985 = **R$ 47.985** | ~R$ 96/colab./ano |

Para a empresa pequena, a mensalidade pesa mais que os cursos (71% da conta); para a grande, o valor por curso domina. R$ 29,99 por curso é preço baixo; só fecha margem se o custo por curso (conteúdo licenciado, tutoria, hospedagem de vídeo) ficar bem abaixo disso, e **custo da Forma/fornecedor ainda não foi levantado**.

### Como isso convive com os outros planos
- **Por colaborador (seção 2):** previsibilidade para a empresa, uso ilimitado dentro do uso justo.
- **Mensalidade + curso (esta seção):** entrada mais barata e sem fidelidade; melhor para quem treina pouco.
Sugestão: oferecer os dois e deixar a empresa escolher. Uma empresa com mais de ~3 cursos/colab./ano tende a preferir o plano por vida.

### Restrições
As mesmas da seção 4: NR-35 e NR-10 podem exigir parte/todo presencial; conferir cada NR antes de listar como EAD no catálogo de R$ 29,99.
