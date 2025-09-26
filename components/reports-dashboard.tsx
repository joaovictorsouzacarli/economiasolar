"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { TrendingUp, Sun, Battery, Home, Calculator, FileText, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ReportData {
  economiaSimultanea: number
  economiaCompensada: number
  economiaTotal: number
  geracao: number
  energiaInjetada: number
  consumoTotal: number
  taxasAdicionais: number
  detalheBeneficiarias: Array<{
    name: string
    economia: number
    taxasAdicionais: number
  }>
}

interface ReportsDashboardProps {
  data: ReportData | null
}

export function ReportsDashboard({ data }: ReportsDashboardProps) {
  if (!data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-muted-foreground" />
            <span>Dashboard de Relatórios</span>
          </CardTitle>
          <CardDescription>Execute o cálculo de economia para visualizar os relatórios detalhados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <Calculator className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Nenhum cálculo realizado ainda</p>
            <p className="text-sm">Use a calculadora para gerar relatórios</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Dados para gráficos
  const economyBreakdown = [
    {
      name: "Economia Simultânea",
      value: data.economiaSimultanea,
      color: "#10b981",
    },
    {
      name: "Economia Compensada",
      value: data.economiaCompensada,
      color: "#3b82f6",
    },
  ]

  const energyFlow = [
    {
      name: "Geração",
      value: data.geracao,
      type: "Geração",
    },
    {
      name: "Injetada",
      value: data.energiaInjetada,
      type: "Injetada",
    },
    {
      name: "Autoconsumo",
      value: data.geracao - data.energiaInjetada,
      type: "Autoconsumo",
    },
  ]

  const beneficiaryData = data.detalheBeneficiarias.map((b, index) => ({
    name: `UC ${index + 1}`,
    economia: b.economia,
    taxas: b.taxasAdicionais,
  }))

  const eficienciaAutoconsumo = ((data.geracao - data.energiaInjetada) / data.geracao) * 100
  const percentualEconomia = (data.economiaTotal / (data.economiaTotal + 500)) * 100 // Estimativa base

  return (
    <div className="space-y-6">
      {/* Header do Relatório */}
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2 text-2xl">
                <Sun className="h-6 w-6 text-primary" />
                <span>Relatório de Economia Solar</span>
              </CardTitle>
              <CardDescription className="text-base mt-2">
                Análise completa baseada na metodologia GDash e Lei 14.300/2022
              </CardDescription>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary">R$ {data.economiaTotal.toFixed(2)}</div>
              <Badge variant="secondary" className="mt-1">
                Economia Total
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Métricas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Geração Total</CardTitle>
            <Sun className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.geracao.toFixed(0)} kWh</div>
            <p className="text-xs text-muted-foreground">Sistema solar fotovoltaico</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Autoconsumo</CardTitle>
            <Home className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(data.geracao - data.energiaInjetada).toFixed(0)} kWh</div>
            <p className="text-xs text-muted-foreground">{eficienciaAutoconsumo.toFixed(1)}% da geração</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Energia Injetada</CardTitle>
            <Battery className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.energiaInjetada.toFixed(0)} kWh</div>
            <p className="text-xs text-muted-foreground">Créditos na rede elétrica</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eficiência</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{eficienciaAutoconsumo.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Taxa de autoconsumo</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Breakdown da Economia */}
        <Card>
          <CardHeader>
            <CardTitle>Composição da Economia</CardTitle>
            <CardDescription>Distribuição entre economia simultânea e compensada</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={economyBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: R$ ${value.toFixed(2)}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {economyBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [`R$ ${value.toFixed(2)}`, "Economia"]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fluxo de Energia */}
        <Card>
          <CardHeader>
            <CardTitle>Fluxo de Energia</CardTitle>
            <CardDescription>Distribuição da energia gerada pelo sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={energyFlow}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value: number) => [`${value} kWh`, "Energia"]} />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Economia por Beneficiária */}
      {data.detalheBeneficiarias.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Economia por Unidade Beneficiária</CardTitle>
            <CardDescription>Distribuição da economia compensada entre as unidades consumidoras</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={beneficiaryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  formatter={(value: number, name: string) => [
                    `R$ ${value.toFixed(2)}`,
                    name === "economia" ? "Economia" : "Taxas",
                  ]}
                />
                <Bar dataKey="economia" fill="#10b981" name="economia" />
                <Bar dataKey="taxas" fill="#f59e0b" name="taxas" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Indicadores de Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Indicadores de Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Taxa de Autoconsumo</span>
                <span>{eficienciaAutoconsumo.toFixed(1)}%</span>
              </div>
              <Progress value={eficienciaAutoconsumo} className="h-2" />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Eficiência Energética</span>
                <span>{percentualEconomia.toFixed(1)}%</span>
              </div>
              <Progress value={percentualEconomia} className="h-2" />
            </div>

            <Separator />

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Consumo Total Real</span>
                <span className="font-medium">{data.consumoTotal.toFixed(0)} kWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Energia Compensada</span>
                <span className="font-medium">{data.energiaInjetada.toFixed(0)} kWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Taxas Adicionais</span>
                <span className="font-medium">R$ {data.taxasAdicionais.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Resumo Financeiro</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Economia Simultânea</span>
                <span className="font-medium text-green-600">+ R$ {data.economiaSimultanea.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Economia Compensada</span>
                <span className="font-medium text-blue-600">+ R$ {data.economiaCompensada.toFixed(2)}</span>
              </div>

              {data.taxasAdicionais > 0 && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Taxas Adicionais</span>
                  <span className="font-medium text-orange-600">- R$ {data.taxasAdicionais.toFixed(2)}</span>
                </div>
              )}

              <Separator />

              <div className="flex justify-between items-center text-lg font-bold">
                <span>Economia Total</span>
                <span className="text-primary">R$ {data.economiaTotal.toFixed(2)}</span>
              </div>
            </div>

            <Button className="w-full mt-4 bg-transparent" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Exportar Relatório PDF
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Metodologia */}
      <Card>
        <CardHeader>
          <CardTitle>Metodologia e Conformidade</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Base Legal</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Lei 14.300/2022 - Marco Legal da Geração Distribuída</li>
                <li>• Resolução Normativa ANEEL 482/2012</li>
                <li>• Resolução Normativa ANEEL 687/2015</li>
                <li>• Metodologia GDash para cálculo de economia</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Fórmulas Aplicadas</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Economia Simultânea = (Geração - Injetada) × (TUSD + TE)</li>
                <li>• Economia Compensada = Σ(Consumo Compensado × TE)</li>
                <li>• Consumo Total = Consumo Fatura + Autoconsumo</li>
                <li>• Eficiência = (Autoconsumo / Geração) × 100</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
