"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Calculator, Sun, Zap, TrendingUp, Info } from "lucide-react"
import { EconomyReport } from "./economy-report"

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

export function SolarEconomyCalculator() {
  const [step, setStep] = useState(1)
  const [generatorData, setGeneratorData] = useState<GeneratorData>({
    consumption: 0,
    injectedEnergy: 0,
    generation: 0,
    tusdRate: 0,
    teRate: 0,
    totalBill: 0,
  })
  const [consumerUnits, setConsumerUnits] = useState<ConsumerUnit[]>([])
  const [economyResult, setEconomyResult] = useState<EconomyResult | null>(null)

  const addConsumerUnit = () => {
    const newUnit: ConsumerUnit = {
      id: `unit-${Date.now()}`,
      name: `UC ${consumerUnits.length + 1}`,
      compensatedConsumption: 0,
      compensationRate: 0,
    }
    setConsumerUnits([...consumerUnits, newUnit])
  }

  const updateConsumerUnit = (id: string, field: keyof ConsumerUnit, value: string | number) => {
    setConsumerUnits((units) => units.map((unit) => (unit.id === id ? { ...unit, [field]: value } : unit)))
  }

  const removeConsumerUnit = (id: string) => {
    setConsumerUnits((units) => units.filter((unit) => unit.id !== id))
  }

  const calculateEconomy = () => {
    // Economia Simultânea = Geração - Energia Injetada
    const simultaneousEconomy = generatorData.generation - generatorData.injectedEnergy

    // Tarifa cheia = TUSD + TE
    const fullRate = generatorData.tusdRate + generatorData.teRate

    // Economia Simultânea em R$ = Economia Simultânea × Tarifa Cheia
    const simultaneousEconomyValue = simultaneousEconomy * fullRate

    // Economia Compensada em R$ = Σ(Consumo Compensado × Tarifa de Compensação)
    const compensatedEconomyValue = consumerUnits.reduce((total, unit) => {
      return total + unit.compensatedConsumption * unit.compensationRate
    }, 0)

    // Economia Total = Economia Simultânea + Economia Compensada
    const totalEconomy = simultaneousEconomyValue + compensatedEconomyValue

    const result: EconomyResult = {
      simultaneousEconomy,
      simultaneousEconomyValue,
      compensatedEconomyValue,
      totalEconomy,
      consumerUnits: [...consumerUnits],
    }

    setEconomyResult(result)
    setStep(4)
  }

  const resetCalculator = () => {
    setStep(1)
    setGeneratorData({
      consumption: 0,
      injectedEnergy: 0,
      generation: 0,
      tusdRate: 0,
      teRate: 0,
      totalBill: 0,
    })
    setConsumerUnits([])
    setEconomyResult(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <div className="solar-gradient text-primary-foreground">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="p-3 bg-white/20 rounded-full energy-glow">
                <Sun className="h-8 w-8" />
              </div>
              <h1 className="text-4xl font-bold text-balance">Sistema Inteligente de Economia Solar</h1>
            </div>
            <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Calcule com precisão a economia da sua usina solar seguindo a metodologia GDash. Sistema revolucionário
              para o setor de energia renovável.
            </p>
            <div className="flex items-center justify-center gap-6 pt-4">
              <Badge variant="secondary" className="bg-white/20 text-primary-foreground border-white/30">
                <Calculator className="h-4 w-4 mr-2" />
                Metodologia GDash
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-primary-foreground border-white/30">
                <Zap className="h-4 w-4 mr-2" />
                Cálculo Inteligente
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-primary-foreground border-white/30">
                <TrendingUp className="h-4 w-4 mr-2" />
                Relatório Completo
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {economyResult ? (
          <EconomyReport result={economyResult} generatorData={generatorData} onReset={resetCalculator} />
        ) : (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Progress Indicator */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              {[1, 2, 3].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      step >= stepNumber
                        ? "bg-primary text-primary-foreground energy-glow"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {stepNumber}
                  </div>
                  {stepNumber < 3 && (
                    <div className={`w-16 h-1 mx-2 ${step > stepNumber ? "bg-primary" : "bg-muted"}`} />
                  )}
                </div>
              ))}
            </div>

            {/* Step 1: Generator Data */}
            {step === 1 && (
              <Card className="energy-glow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sun className="h-5 w-5 text-primary" />
                    Dados da Unidade Geradora
                  </CardTitle>
                  <CardDescription>Insira os dados da fatura da unidade que possui a usina solar</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="consumption">Consumo (kWh)</Label>
                      <Input
                        id="consumption"
                        type="number"
                        placeholder="Ex: 791"
                        value={generatorData.consumption || ""}
                        onChange={(e) =>
                          setGeneratorData((prev) => ({
                            ...prev,
                            consumption: Number.parseFloat(e.target.value) || 0,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="injectedEnergy">Energia Injetada (kWh)</Label>
                      <Input
                        id="injectedEnergy"
                        type="number"
                        placeholder="Ex: 1500"
                        value={generatorData.injectedEnergy || ""}
                        onChange={(e) =>
                          setGeneratorData((prev) => ({
                            ...prev,
                            injectedEnergy: Number.parseFloat(e.target.value) || 0,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="generation">Geração Total (kWh)</Label>
                      <Input
                        id="generation"
                        type="number"
                        placeholder="Ex: 1836"
                        value={generatorData.generation || ""}
                        onChange={(e) =>
                          setGeneratorData((prev) => ({
                            ...prev,
                            generation: Number.parseFloat(e.target.value) || 0,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="totalBill">Valor Total da Fatura (R$)</Label>
                      <Input
                        id="totalBill"
                        type="number"
                        step="0.01"
                        placeholder="Ex: 781.23"
                        value={generatorData.totalBill || ""}
                        onChange={(e) =>
                          setGeneratorData((prev) => ({
                            ...prev,
                            totalBill: Number.parseFloat(e.target.value) || 0,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Info className="h-4 w-4 text-primary" />
                      <Label className="text-sm font-medium">Tarifas da Fatura</Label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="tusdRate">Tarifa TUSD (R$/kWh)</Label>
                        <Input
                          id="tusdRate"
                          type="number"
                          step="0.00001"
                          placeholder="Ex: 0.50821745"
                          value={generatorData.tusdRate || ""}
                          onChange={(e) =>
                            setGeneratorData((prev) => ({
                              ...prev,
                              tusdRate: Number.parseFloat(e.target.value) || 0,
                            }))
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="teRate">Tarifa TE (R$/kWh)</Label>
                        <Input
                          id="teRate"
                          type="number"
                          step="0.00001"
                          placeholder="Ex: 0.37629583"
                          value={generatorData.teRate || ""}
                          onChange={(e) =>
                            setGeneratorData((prev) => ({
                              ...prev,
                              teRate: Number.parseFloat(e.target.value) || 0,
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button
                      onClick={() => setStep(2)}
                      className="bg-primary hover:bg-primary/90"
                      disabled={!generatorData.generation || !generatorData.injectedEnergy}
                    >
                      Próximo: Unidades Consumidoras
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Consumer Units */}
            {step === 2 && (
              <Card className="energy-glow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    Unidades Consumidoras (Beneficiárias)
                  </CardTitle>
                  <CardDescription>Adicione as unidades que recebem os créditos de energia</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {consumerUnits.map((unit, index) => (
                    <div key={unit.id} className="p-4 border rounded-lg space-y-4">
                      <div className="flex items-center justify-between">
                        <Label className="font-medium">Unidade Consumidora {index + 1}</Label>
                        <Button variant="outline" size="sm" onClick={() => removeConsumerUnit(unit.id)}>
                          Remover
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label>Nome da UC</Label>
                          <Input
                            placeholder="Ex: Residência Principal"
                            value={unit.name}
                            onChange={(e) => updateConsumerUnit(unit.id, "name", e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Consumo Compensado (kWh)</Label>
                          <Input
                            type="number"
                            placeholder="Ex: 450"
                            value={unit.compensatedConsumption || ""}
                            onChange={(e) =>
                              updateConsumerUnit(
                                unit.id,
                                "compensatedConsumption",
                                Number.parseFloat(e.target.value) || 0,
                              )
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Tarifa de Compensação (R$/kWh)</Label>
                          <Input
                            type="number"
                            step="0.00001"
                            placeholder="Ex: 0.37629583"
                            value={unit.compensationRate || ""}
                            onChange={(e) =>
                              updateConsumerUnit(unit.id, "compensationRate", Number.parseFloat(e.target.value) || 0)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  <Button variant="outline" onClick={addConsumerUnit} className="w-full bg-transparent">
                    + Adicionar Unidade Consumidora
                  </Button>

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      Voltar
                    </Button>
                    <Button onClick={() => setStep(3)} className="bg-primary hover:bg-primary/90">
                      Próximo: Revisão
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <Card className="energy-glow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Revisão dos Dados
                  </CardTitle>
                  <CardDescription>Confirme os dados antes de calcular a economia</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Unidade Geradora</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Consumo:</span>
                        <p className="font-medium">{generatorData.consumption} kWh</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Energia Injetada:</span>
                        <p className="font-medium">{generatorData.injectedEnergy} kWh</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Geração:</span>
                        <p className="font-medium">{generatorData.generation} kWh</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">TUSD:</span>
                        <p className="font-medium">R$ {generatorData.tusdRate.toFixed(5)}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">TE:</span>
                        <p className="font-medium">R$ {generatorData.teRate.toFixed(5)}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Total da Fatura:</span>
                        <p className="font-medium">R$ {generatorData.totalBill.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Unidades Consumidoras</h3>
                    {consumerUnits.length === 0 ? (
                      <p className="text-muted-foreground">Nenhuma unidade consumidora adicionada</p>
                    ) : (
                      <div className="space-y-3">
                        {consumerUnits.map((unit, index) => (
                          <div key={unit.id} className="p-3 bg-muted/50 rounded-lg">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                              <div>
                                <span className="text-muted-foreground">Nome:</span>
                                <p className="font-medium">{unit.name}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Consumo Compensado:</span>
                                <p className="font-medium">{unit.compensatedConsumption} kWh</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Tarifa:</span>
                                <p className="font-medium">R$ {unit.compensationRate.toFixed(5)}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setStep(2)}>
                      Voltar
                    </Button>
                    <Button onClick={calculateEconomy} className="bg-primary hover:bg-primary/90">
                      <Calculator className="h-4 w-4 mr-2" />
                      Calcular Economia
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
