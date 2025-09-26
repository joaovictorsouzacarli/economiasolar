import { EconomyCalculator } from "@/components/economy-calculator"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">☀</span>
                </div>
                <h1 className="text-2xl font-bold text-foreground">Sistema de Economia Solar</h1>
              </div>
              <div className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                Especialista GD1/GD2
              </div>
            </div>
            <div className="text-sm text-muted-foreground">Metodologia GDash • Lei 14.300/2022</div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <EconomyCalculator />
      </div>
    </div>
  )
}
