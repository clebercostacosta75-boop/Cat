# Plano de Franquia — CAT Cursos

> **Status: rascunho para validação.** Os valores abaixo são **estimativas** baseadas em benchmarks públicos de redes de cursos profissionalizantes (ver Fontes). Não são números oficiais da CAT. Devem ser validados com contador e advogado de franquias antes de qualquer oferta a candidatos.
> Este documento é **aditivo**: não altera nenhum código do sistema CAT Gestão Cursos.

## 1. Conceito
Franquia de **centro de treinamento e certificação** (NRs, segurança do trabalho, cursos profissionalizantes e corporativos), operando com a plataforma CAT Gestão Cursos (turmas, matrículas, certificados com QR e assinatura digital, BMM, propostas, portal do aluno/empresa).

**Diferencial:** o franqueado já recebe a operação digital pronta (certificação validável, financeiro, comunicação, leads), o que reduz erro e custo de implantação.

## 2. Benchmark de mercado (cursos profissionalizantes)
| Rede | Taxa de franquia | Investimento total | Royalties |
|---|---|---|---|
| Microlins | R$ 24 mil | R$ 147–254 mil | 2% + 2% propaganda |
| All Net | R$ 30 mil | ~R$ 187 mil | 4% |
| Instituto Mix | R$ 25 mil | R$ 85–305 mil | 10% |
| UC Ultra Cursos | R$ 5 mil | a partir de R$ 15 mil | 6% |
| Grau Técnico | R$ 120 mil | R$ 830 mil–1,62 mi | 8% |

Valores de sites agregadores, divergem entre fontes; não são dados oficiais da ABF.

## 3. Modelo proposto (estimativa)
| Item | Proposta |
|---|---|
| Taxa de franquia | R$ 35.000 (prazo contratual 5 anos) |
| Investimento inicial total | R$ 150–260 mil (taxa + obra/estrutura + equipamentos + capital de giro) |
| Royalties | 6% do faturamento bruto |
| Fundo de marketing | 2% do faturamento bruto |
| Licença da plataforma | incluída nos royalties (definir limite de usuários) |
| Território | exclusividade por município/raio, com meta mínima de matrículas |
| Área | 80–150 m², 2–4 salas + sala prática (NR-35/NR-10 exigem estrutura prática) |
| Equipe | 1 gestor, 1–2 comerciais/atendimento, instrutores habilitados por NR |

## 4. Projeção de unidade madura (ilustrativa)
Faturamento R$ 90 mil/mês: impostos (Simples ~8%) 7,2 · royalties 5,4 · marketing 1,8 · instrutores/custos diretos (~30%) 27 · aluguel 9 · folha 18 · outros 6 = **R$ 74,4 mil** → lucro **~R$ 15,6 mil/mês (~17%)**.
Com ramp-up de ~12 meses, retorno estimado em **24–36 meses**. Sensibilidade: cada 10% a menos de faturamento reduz o lucro em ~R$ 5–6 mil/mês.

## 5. Suporte da franqueadora
Treinamento inicial (operação, comercial, sistema) · manual de operações · modelos de certificado e contrato padronizados · plataforma CAT · marketing central e leads por região · banco de instrutores e conteúdo atualizado das NRs · auditoria de qualidade (importante: a franqueadora responde por falhas de padrão em segurança do trabalho).

## 6. Perfil do franqueado
Capital disponível ≥ R$ 200 mil, dedicação à gestão, perfil comercial B2B (relacionamento com empresas), localização com polo industrial/comercial.

## 7. Exigências legais (Brasil)
- **Lei nº 13.966/2019:** entrega da **COF (Circular de Oferta de Franquia)** ao candidato **no mínimo 10 dias antes** de assinar contrato/pré-contrato ou pagar qualquer taxa. Descumprir permite pedir anulação e devolução dos valores.
- Registro da marca no **INPI** antes de franquear.
- Instrutores com habilitação exigida por cada NR; conformidade com NR-1 e eSocial (S-2245 / comprovação de treinamentos) no conteúdo ofertado.
- Contrato de franquia, pré-contrato e política de territorialidade revisados por advogado especialista.

## 8. Cronograma sugerido
| Fase | Prazo | Entregas |
|---|---|---|
| 1. Validação | 0–2 meses | Unidade-piloto própria, números reais, registro INPI |
| 2. Formatação | 2–5 meses | Manuais, COF, contrato, treinamento do franqueado |
| 3. Site de captação | 4–6 meses | Página pública + formulário que gera Lead (rota/arquivo novo) |
| 4. Primeiras 3 unidades | 6–12 meses | Seleção, implantação e acompanhamento |
| 5. Expansão | 12+ meses | Rede regional, central de suporte |

## 9. Impacto no sistema atual (para decidir antes de codar)
| Mudança futura | Risco | Mitigação |
|---|---|---|
| Página pública de captação | Baixo (arquivo novo em `src/pages`, rota automática) | Não tocar em `Home`/`Layout`; usar entidade `Lead` existente |
| Multi-unidade (cada franqueado só vê seus dados) | **Alto**: permissões, BMM, certificados e financeiro hoje assumem uma operação | Fazer só após o piloto; campo `unidade_id` opcional e filtro por permissão, com testes |
| Cálculo automático de royalties | Médio: toca `LancamentoFinanceiro` | Entidade nova separada, sem alterar as atuais |

## 10. Próximos passos
1. Validar números com a CAT (ticket médio, margem, volume real da unidade atual).
2. Escolher o que construir primeiro: página de captação (baixo risco) ou módulo multi-unidade (alto risco).
3. Contratar advogado para COF e contrato.

## Fontes
- [Lei 13.966/2019 (Planalto)](https://planalto.gov.br/ccivil_03/_Ato2019-2022/2019/Lei/L13966.htm)
- [Microlins](https://www.start-franchising.com/br/franquias/microlins/) · [Prepara Cursos](https://www.franquia.com.br/franquia/prepara-cursos-profissionalizantes) · [Grau Técnico](https://www.listadefranquias.com.br/franquia/grau-tecnico) · [Instituto Mix](https://www.franquia.com.br/franquia/i-m-instituto-mix-de-profissoes) · [All Net](https://www.franquia.com.br/franquia/all-net-nucleo-de-formacao-profissional) · [UC Ultra Cursos](https://www.franquia.com.br/franquia/uc-ultra-cursos-formacao-profissional)
- [NR-1 nas franquias (Migalhas)](https://www.migalhas.com.br/depeso/451440/a-nr-1-nas-franquias-protecao-da-marca-e-o-desafio-do-s-no-esg)
