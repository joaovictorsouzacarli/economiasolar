"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Sun, Zap, TrendingUp, Calculator, RotateCcw, Download } from "lucide-react"

interface GeneratorData {
  consumption: number
  injectedEnergy: number
  generation: number
  tusdRate: number
  teRate: number
  totalBill: number
}

interface ConsumerUnit {
  id: string
  name: string
  compensatedConsumption: number
  compensationRate: number
}

interface EconomyResult {
  simultaneousEconomy: number
  simultaneousEconomyValue: number
  compensatedEconomyValue: number
  totalEconomy: number
  consumerUnits: ConsumerUnit[]
}

interface EconomyReportProps {
  result: EconomyResult
  generatorData: GeneratorData
  onReset: () => void
}

export function EconomyReport({ result, generatorData, onReset }: EconomyReportProps) {
  const fullRate = generatorData.tusdRate + generatorData.teRate
  const totalCompensatedConsumption = result.consumerUnits.reduce(
    (total, unit) => total + unit.compensatedConsumption,
    0,
  )

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header with main result */}
      <Card className="energy-glow border-primary/20">
        <CardContent className="p-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="p-4 bg-primary/10 rounded-full">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-balance">Relatório de Economia Solar</h1>
            </div>

            <div className="solar-gradient text-primary-foreground p-8 rounded-xl">
              <p className="text-lg mb-2">Economia Total do Mês</p>
              <p className="text-5xl font-bold mb-4">R$ {result.totalEconomy.toFixed(2)}</p>
              <div className="flex items-center justify-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Sun className="h-4 w-4" />
                  <span>Geração: {generatorData.generation.toLocaleString()} kWh</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  <span>Injetado: {generatorData.injectedEnergy.toLocaleString()} kWh</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calculator className="h-4 w-4" />
                  <span>Consumo: {generatorData.consumption.toLocaleString()} kWh</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Breakdown of Economy */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-primary" />
              Detalhamento da Economia
            </CardTitle>
            <CardDescription>Cálculo baseado na metodologia GDash</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-accent/10 rounded-lg">
                <div>
                  <p className="font-medium">Economia Simultânea</p>
                  <p className="text-sm text-muted-foreground">
                    {result.simultaneousEconomy} kWh × R$ {fullRate.toFixed(5)}
                  </p>
                </div>
                <p className="text-lg font-bold text-accent">R$ {result.simultaneousEconomyValue.toFixed(2)}</p>
              </div>

              <div className="flex justify-between items-center p-4 bg-primary/10 rounded-lg">
                <div>
                  <p className="font-medium">Economia Compensada</p>
                  <p className="text-sm text-muted-foreground">{totalCompensatedConsumption} kWh compensados</p>
                </div>
                <p className="text-lg font-bold text-primary">R$ {result.compensatedEconomyValue.toFixed(2)}</p>
              </div>

              <Separator />

              <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
                <p className="text-lg font-semibold">Total da Economia</p>
                <p className="text-2xl font-bold text-foreground">R$ {result.totalEconomy.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Generator Unit Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sun className="h-5 w-5 text-primary" />
              Unidade Geradora
            </CardTitle>
            <CardDescription>Dados da fatura com usina solar</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Consumo</p>
                <p className="text-lg font-semibold">{generatorData.consumption} kWh</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Geração</p>
                <p className="text-lg font-semibold">{generatorData.generation} kWh</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Energia Injetada</p>
                <p className="text-lg font-semibold">{generatorData.injectedEnergy} kWh</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Economia Simultânea</p>
                <p className="text-lg font-semibold text-accent">{result.simultaneousEconomy} kWh</p>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <p className="font-medium">Tarifas Aplicadas</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">TUSD:</span>
                  <p className="font-medium">R$ {generatorData.tusdRate.toFixed(5)}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">TE:</span>
                  <p className="font-medium">R$ {generatorData.teRate.toFixed(5)}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Tarifa Cheia:</span>
                  <p className="font-medium">R$ {fullRate.toFixed(5)}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Valor da Fatura:</span>
                  <p className="font-medium">R$ {generatorData.totalBill.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Consumer Units */}
      {result.consumerUnits.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              Unidades Consumidoras
            </CardTitle>
            <CardDescription>Detalhamento da economia por unidade beneficiária</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {result.consumerUnits.map((unit, index) => {
                const unitEconomy = unit.compensatedConsumption * unit.compensationRate
                return (
                  <div key={unit.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{unit.name}</h4>
                        <Badge variant="outline" className="mt-1">
                          UC {index + 1}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-primary">R$ {unitEconomy.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">economia</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Consumo Compensado:</span>
                        <p className="font-medium">{unit.compensatedConsumption} kWh</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Tarifa de Compensação:</span>
                        <p className="font-medium">R$ {unit.compensationRate.toFixed(5)}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Methodology Explanation */}
      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="text-lg">Metodologia de Cálculo</CardTitle>
          <CardDescription>Baseado na documentação oficial do GDash</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="space-y-2">
            <p className="font-medium">1. Economia Simultânea:</p>
            <p className="text-muted-foreground pl-4">
              Economia Simultânea = Geração - Energia Injetada
              <br />
              Valor = {result.simultaneousEconomy} kWh × R$ {fullRate.toFixed(5)} = R${" "}
              {result.simultaneousEconomyValue.toFixed(2)}
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-medium">2. Economia Compensada:</p>
            <p className="text-muted-foreground pl-4">
              Valor = Σ(Consumo Compensado × Tarifa de Compensação) = R$ {result.compensatedEconomyValue.toFixed(2)}
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-medium">3. Economia Total:</p>
            <p className="text-muted-foreground pl-4">
              Total = Economia Simultânea + Economia Compensada = R$ {result.totalEconomy.toFixed(2)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-center gap-4">
        <Button variant="outline" onClick={onReset}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Novo Cálculo
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          <Download className="h-4 w-4 mr-2" />
          Exportar Relatório
        </Button>
      </div>
    </div>
  )
}
