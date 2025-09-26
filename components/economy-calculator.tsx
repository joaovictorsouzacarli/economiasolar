"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calculator, Zap, DollarSign, TrendingUp, Plus, Trash2 } from "lucide-react"

interface UnidadeConsumidora {
  id: string
  nome: string
  consumo: number
  consumoCompensado: number
  tarifaTE: number
  tarifaTUSD: number
  valorFaturado: number
  iluminacaoPublica?: number
  bandeiraVermelha?: number
  taxaDisponibilidade?: number
  outrosTributos?: number
}

interface DadosGeradora {
  geracao: number
  energiaInjetada: number
  consumoFatura: number
  tarifaTUSD: number
  tarifaTE: number
  valorFaturado: number
  iluminacaoPublica?: number
  bandeiraVermelha?: number
  taxaDisponibilidade?: number
  outrosTributos?: number
}

export function EconomyCalculator() {
  const [dadosGeradora, setDadosGeradora] = useState<DadosGeradora>({
    geracao: 1836.969,
    energiaInjetada: 734,
    consumoFatura: 1307,
    tarifaTUSD: 0.50821745,
    tarifaTE: 0.37629583,
    valorFaturado: 633.05,
    iluminacaoPublica: 0,
    bandeiraVermelha: 0,
    taxaDisponibilidade: 100,
    outrosTributos: 0,
  })

  const [unidadesConsumidoras, setUnidadesConsumidoras] = useState<UnidadeConsumidora[]>([
    {
      id: "14643154",
      nome: "Unidade 14643154",
      consumo: 791,
      consumoCompensado: 791,
      tarifaTE: 0.37629583,
      tarifaTUSD: 0.50821745,
      valorFaturado: 781.23,
      iluminacaoPublica: 0,
      bandeiraVermelha: 81.58,
      taxaDisponibilidade: 100,
      outrosTributos: 0,
    },
  ])

  const [result, setResult] = useState<{
    economiaSimultanea: number
    economiaCompensada: number
    economiaTotal: number
    consumoTotal: number
    detalhePorUnidade: Array<{
      nome: string
      economiaCompensada: number
      valorSemSolar: number
      valorComSolar: number
      economia: number
    }>
  } | null>(null)

  const adicionarUnidade = () => {
    const novaUnidade: UnidadeConsumidora = {
      id: `UC${Date.now()}`,
      nome: `Unidade ${unidadesConsumidoras.length + 1}`,
      consumo: 0,
      consumoCompensado: 0,
      tarifaTE: 0.37629583,
      tarifaTUSD: 0.50821745,
      valorFaturado: 0,
      iluminacaoPublica: 0,
      bandeiraVermelha: 0,
      taxaDisponibilidade: 100,
      outrosTributos: 0,
    }
    setUnidadesConsumidoras([...unidadesConsumidoras, novaUnidade])
  }

  const removerUnidade = (id: string) => {
    setUnidadesConsumidoras(unidadesConsumidoras.filter((u) => u.id !== id))
  }

  const atualizarUnidade = (id: string, campo: keyof UnidadeConsumidora, valor: any) => {
    setUnidadesConsumidoras((unidades) => unidades.map((u) => (u.id === id ? { ...u, [campo]: valor } : u)))
  }

  const calculateEconomy = () => {
    // 1. Economia Simultânea (energia gerada e consumida no mesmo momento)
    const energiaSimultanea = dadosGeradora.geracao - dadosGeradora.energiaInjetada
    const valorEconomiaSimultanea = energiaSimultanea * (dadosGeradora.tarifaTUSD + dadosGeradora.tarifaTE)

    // 2. Economia por Compensação (energia injetada e compensada nas UCs)
    let economiaCompensadaTotal = 0
    const detalhePorUnidade = unidadesConsumidoras.map((unidade) => {
      // Economia compensada = energia compensada × tarifa TE
      const economiaCompensada = unidade.consumoCompensado * unidade.tarifaTE
      economiaCompensadaTotal += economiaCompensada

      // Valor que pagaria sem solar (consumo total × tarifa cheia + taxas)
      const valorSemSolar =
        unidade.consumo * (unidade.tarifaTUSD + unidade.tarifaTE) +
        (unidade.iluminacaoPublica || 0) +
        (unidade.bandeiraVermelha || 0) +
        (unidade.taxaDisponibilidade || 0) +
        (unidade.outrosTributos || 0)

      // Valor que paga com solar (valor faturado atual)
      const valorComSolar = unidade.valorFaturado

      // Economia total desta unidade
      const economia = valorSemSolar - valorComSolar

      return {
        nome: unidade.nome,
        economiaCompensada,
        valorSemSolar,
        valorComSolar,
        economia,
      }
    })

    // 3. Economia total = Simultânea + Compensada + Economia das faturas
    const economiaFaturas = detalhePorUnidade.reduce((acc, u) => acc + u.economia, 0)
    const economiaTotal = valorEconomiaSimultanea + economiaCompensadaTotal + economiaFaturas

    // 4. Consumo total
    const consumoTotal = dadosGeradora.consumoFatura + energiaSimultanea

    setResult({
      economiaSimultanea: valorEconomiaSimultanea,
      economiaCompensada: economiaCompensadaTotal,
      economiaTotal,
      consumoTotal,
      detalhePorUnidade,
    })
  }

  return (
    <div className="space-y-6">
      {/* Dados da Geradora */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5 text-primary" />
            <span>Dados da Unidade Geradora</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="geracao">Geração Total (kWh)</Label>
              <Input
                id="geracao"
                type="number"
                step="0.001"
                value={dadosGeradora.geracao}
                onChange={(e) => setDadosGeradora((prev) => ({ ...prev, geracao: Number(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="energiaInjetada">Energia Injetada (kWh)</Label>
              <Input
                id="energiaInjetada"
                type="number"
                value={dadosGeradora.energiaInjetada}
                onChange={(e) => setDadosGeradora((prev) => ({ ...prev, energiaInjetada: Number(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="consumoFatura">Consumo da Fatura (kWh)</Label>
              <Input
                id="consumoFatura"
                type="number"
                value={dadosGeradora.consumoFatura}
                onChange={(e) => setDadosGeradora((prev) => ({ ...prev, consumoFatura: Number(e.target.value) }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tarifaTUSD">Tarifa TUSD (R$/kWh)</Label>
              <Input
                id="tarifaTUSD"
                type="number"
                step="0.00001"
                value={dadosGeradora.tarifaTUSD}
                onChange={(e) => setDadosGeradora((prev) => ({ ...prev, tarifaTUSD: Number(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tarifaTE">Tarifa TE (R$/kWh)</Label>
              <Input
                id="tarifaTE"
                type="number"
                step="0.00001"
                value={dadosGeradora.tarifaTE}
                onChange={(e) => setDadosGeradora((prev) => ({ ...prev, tarifaTE: Number(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="valorFaturado">Valor Faturado (R$)</Label>
              <Input
                id="valorFaturado"
                type="number"
                step="0.01"
                value={dadosGeradora.valorFaturado}
                onChange={(e) => setDadosGeradora((prev) => ({ ...prev, valorFaturado: Number(e.target.value) }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ilumPublicaGer">Iluminação Pública (R$)</Label>
              <Input
                id="ilumPublicaGer"
                type="number"
                step="0.01"
                value={dadosGeradora.iluminacaoPublica || 0}
                onChange={(e) => setDadosGeradora((prev) => ({ ...prev, iluminacaoPublica: Number(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bandeiraGer">Bandeira Vermelha (R$)</Label>
              <Input
                id="bandeiraGer"
                type="number"
                step="0.01"
                value={dadosGeradora.bandeiraVermelha || 0}
                onChange={(e) => setDadosGeradora((prev) => ({ ...prev, bandeiraVermelha: Number(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="taxaDispGer">Taxa Disponibilidade (R$)</Label>
              <Input
                id="taxaDispGer"
                type="number"
                step="0.01"
                value={dadosGeradora.taxaDisponibilidade || 0}
                onChange={(e) => setDadosGeradora((prev) => ({ ...prev, taxaDisponibilidade: Number(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="outrosTribGer">Outros Tributos (R$)</Label>
              <Input
                id="outrosTribGer"
                type="number"
                step="0.01"
                value={dadosGeradora.outrosTributos || 0}
                onChange={(e) => setDadosGeradora((prev) => ({ ...prev, outrosTributos: Number(e.target.value) }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Unidades Consumidoras */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-primary" />
              <span>Unidades Consumidoras Beneficiárias</span>
            </div>
            <Button onClick={adicionarUnidade} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Adicionar UC
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {unidadesConsumidoras.map((unidade, index) => (
            <div key={unidade.id} className="p-4 border rounded-lg space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">Unidade {index + 1}</h4>
                {unidadesConsumidoras.length > 1 && (
                  <Button onClick={() => removerUnidade(unidade.id)} size="sm" variant="destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Nome/Código da UC</Label>
                  <Input value={unidade.nome} onChange={(e) => atualizarUnidade(unidade.id, "nome", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Consumo Total (kWh)</Label>
                  <Input
                    type="number"
                    value={unidade.consumo}
                    onChange={(e) => atualizarUnidade(unidade.id, "consumo", Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Consumo Compensado (kWh)</Label>
                  <Input
                    type="number"
                    value={unidade.consumoCompensado}
                    onChange={(e) => atualizarUnidade(unidade.id, "consumoCompensado", Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Tarifa TUSD (R$/kWh)</Label>
                  <Input
                    type="number"
                    step="0.00001"
                    value={unidade.tarifaTUSD}
                    onChange={(e) => atualizarUnidade(unidade.id, "tarifaTUSD", Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Tarifa TE (R$/kWh)</Label>
                  <Input
                    type="number"
                    step="0.00001"
                    value={unidade.tarifaTE}
                    onChange={(e) => atualizarUnidade(unidade.id, "tarifaTE", Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Valor Faturado Atual (R$)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={unidade.valorFaturado}
                    onChange={(e) => atualizarUnidade(unidade.id, "valorFaturado", Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Iluminação Pública (R$)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={unidade.iluminacaoPublica || 0}
                    onChange={(e) => atualizarUnidade(unidade.id, "iluminacaoPublica", Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Bandeira Vermelha (R$)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={unidade.bandeiraVermelha || 0}
                    onChange={(e) => atualizarUnidade(unidade.id, "bandeiraVermelha", Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Taxa Disponibilidade (R$)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={unidade.taxaDisponibilidade || 0}
                    onChange={(e) => atualizarUnidade(unidade.id, "taxaDisponibilidade", Number(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Outros Tributos (R$)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={unidade.outrosTributos || 0}
                    onChange={(e) => atualizarUnidade(unidade.id, "outrosTributos", Number(e.target.value))}
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Button onClick={calculateEconomy} className="w-full" size="lg">
        <Calculator className="h-4 w-4 mr-2" />
        Calcular Economia Total
      </Button>

      {result && (
        <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-primary">
              <DollarSign className="h-5 w-5" />
              <span>Relatório de Economia Solar</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-card rounded-lg border">
                <Zap className="h-8 w-8 mx-auto mb-2 text-accent" />
                <p className="text-sm text-muted-foreground">Economia Simultânea</p>
                <p className="text-2xl font-bold text-accent">R$ {result.economiaSimultanea.toFixed(2)}</p>
              </div>

              <div className="text-center p-4 bg-card rounded-lg border">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-chart-3" />
                <p className="text-sm text-muted-foreground">Economia Compensada</p>
                <p className="text-2xl font-bold text-chart-3">R$ {result.economiaCompensada.toFixed(2)}</p>
              </div>

              <div className="text-center p-4 bg-primary/10 rounded-lg border border-primary/20">
                <DollarSign className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm text-muted-foreground">Economia Total</p>
                <p className="text-3xl font-bold text-primary">R$ {result.economiaTotal.toFixed(2)}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Detalhamento por Unidade:</h4>
              {result.detalhePorUnidade.map((unidade, index) => (
                <div key={index} className="p-4 bg-muted/50 rounded-lg">
                  <h5 className="font-medium mb-2">{unidade.nome}</h5>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Sem Solar</p>
                      <p className="font-semibold">R$ {unidade.valorSemSolar.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Com Solar</p>
                      <p className="font-semibold">R$ {unidade.valorComSolar.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Economia Compensada</p>
                      <p className="font-semibold text-chart-3">R$ {unidade.economiaCompensada.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Economia Total</p>
                      <p className="font-semibold text-primary">R$ {unidade.economia.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <h4 className="font-semibold text-foreground mb-2">Metodologia de Cálculo GDash:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>
                  • <strong>Economia Simultânea:</strong> (Geração - Energia Injetada) × (TUSD + TE)
                </li>
                <li>
                  • <strong>Economia Compensada:</strong> Σ(Consumo Compensado × TE) de todas as UCs
                </li>
                <li>
                  • <strong>Economia por Fatura:</strong> (Valor sem solar - Valor com solar) por UC
                </li>
                <li>
                  • <strong>Economia Total:</strong> Simultânea + Compensada + Economia das Faturas
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
