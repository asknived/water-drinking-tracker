"use client"

import { useEffect, useState } from "react"
import { Droplet, History, Plus, Minus, Award, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"

export default function WaterTracker() {
  const { toast } = useToast()
  const [waterCount, setWaterCount] = useState(0)
  const [goal, setGoal] = useState(3)
  const [history, setHistory] = useState<{ date: string; count: number }[]>([])

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedWaterCount = localStorage.getItem("waterCount")
    const savedGoal = localStorage.getItem("waterGoal")
    const savedHistory = localStorage.getItem("waterHistory")

    if (savedWaterCount) setWaterCount(Number.parseFloat(savedWaterCount))
    if (savedGoal) setGoal(Number.parseInt(savedGoal))
    if (savedHistory) setHistory(JSON.parse(savedHistory))
  }, [])

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("waterCount", waterCount.toString())
    localStorage.setItem("waterGoal", goal.toString())
    localStorage.setItem("waterHistory", JSON.stringify(history))
  }, [waterCount, goal, history])

  // Add water
  const addWater = () => {
    setWaterCount((prev) => Math.round((prev + 0.25) * 100) / 100)
    if (waterCount + 0.25 >= goal) {
      toast({
        title: "Goal reached! 🎉",
        description: "You've reached your daily water intake goal!",
      })
    }
  }

  // Remove water
  const removeWater = () => {
    if (waterCount >= 0.25) {
      setWaterCount((prev) => Math.round((prev - 0.25) * 100) / 100)
    }
  }

  // Reset counter and save to history
  const resetCounter = () => {
    const today = new Date().toLocaleDateString()
    setHistory((prev) => [...prev, { date: today, count: waterCount }])
    setWaterCount(0)
    toast({
      title: "Daily record saved",
      description: `You drank ${waterCount} liters of water today.`,
    })
  }

  // Calculate progress percentage
  const progressPercentage = Math.min((waterCount / goal) * 100, 100)

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-sky-50 to-white">
      <header className="border-b bg-white">
        <div className="container flex h-16 items-center px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Droplet className="h-6 w-6 text-sky-500" />
            <h1 className="text-lg font-semibold">WaterTracker</h1>
          </div>
        </div>
      </header>
      <main className="flex-1 py-8">
        <div className="container grid gap-6 px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="tracker" className="w-full max-w-3xl mx-auto">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="tracker">Today</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>
            <TabsContent value="tracker" className="mt-6">
              <Card className="border-sky-100 shadow-md">
                <CardHeader className="pb-4">
                  <CardTitle className="text-center text-2xl">Daily Water Intake</CardTitle>
                  <CardDescription className="text-center">Track your hydration throughout the day</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="relative flex h-48 w-48 items-center justify-center rounded-full border-4 border-sky-100 bg-sky-50">
                      <div className="text-center">
                        <span className="text-5xl font-bold text-sky-600">{waterCount}</span>
                        <p className="text-sm text-muted-foreground">of {goal} liters</p>
                      </div>
                    </div>
                    <div className="w-full max-w-md space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{Math.round(progressPercentage)}%</span>
                      </div>
                      <Progress value={progressPercentage} className="h-3" />
                    </div>
                  </div>
                  <div className="flex justify-center gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={removeWater}
                      disabled={waterCount < 0.25}
                      className="h-12 w-12 rounded-full border-2"
                      title="Remove 0.25L"
                    >
                      <Minus className="h-6 w-6" />
                    </Button>
                    <Button
                      size="icon"
                      onClick={addWater}
                      className="h-12 w-12 rounded-full bg-sky-500 hover:bg-sky-600"
                      title="Add 0.25L"
                    >
                      <Plus className="h-6 w-6" />
                    </Button>
                  </div>
                  <div className="text-center text-sm text-muted-foreground mt-2">0.25L per click</div>
                </CardContent>
                <CardFooter className="flex justify-center pb-6">
                  <Button variant="outline" onClick={resetCounter} className="border-sky-200 text-sky-700">
                    End Day & Save Record
                  </Button>
                </CardFooter>
              </Card>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <Card className="border-sky-100">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Daily Goal</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-amber-500" />
                      <span className="text-2xl font-semibold">{goal} liters</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-sky-100">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Remaining</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <Droplet className="h-5 w-5 text-sky-500" />
                      <span className="text-2xl font-semibold">{Math.max(goal - waterCount, 0).toFixed(2)} liters</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-sky-100 sm:col-span-1 col-span-2">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Settings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => {
                        const newGoal = prompt("Enter your daily water goal (liters):", goal.toString())
                        if (newGoal && !isNaN(Number.parseInt(newGoal)) && Number.parseInt(newGoal) > 0) {
                          setGoal(Number.parseInt(newGoal))
                        }
                      }}
                    >
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Set Goal</span>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            <TabsContent value="history" className="mt-6">
              <Card className="border-sky-100 shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <History className="h-5 w-5" />
                    Drinking History
                  </CardTitle>
                  <CardDescription>Your water intake over time</CardDescription>
                </CardHeader>
                <CardContent>
                  {history.length > 0 ? (
                    <div className="space-y-4">
                      {history
                        .slice()
                        .reverse()
                        .map((entry, index) => (
                          <div key={index} className="flex items-center justify-between border-b pb-2">
                            <div className="font-medium">{entry.date}</div>
                            <div className="flex items-center">
                              <Droplet className="mr-1 h-4 w-4 text-sky-500" />
                              <span>{entry.count} liters</span>
                            </div>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center text-muted-foreground">
                      <History className="mx-auto mb-2 h-10 w-10 opacity-20" />
                      <p>No history yet. Complete a day to see your records.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <footer className="border-t bg-white py-4">
        <div className="container px-4 text-center text-sm text-muted-foreground">
          WaterTracker - Stay hydrated, stay healthy
        </div>
      </footer>
    </div>
  )
}
