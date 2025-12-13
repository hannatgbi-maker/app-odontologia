"use client"

import { useState, useEffect } from "react"
import { CheckCircle2, Circle, TrendingUp, MessageSquare, ExternalLink, Award, BookOpen, Users, Target, Trash2, Save, X, ChevronDown, ChevronUp, Plus, HelpCircle, Lock, Unlock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Types
interface Skill {
  id: string
  name: string
  category: "soft" | "hard"
  area?: string
  completed: boolean
  date?: string
}

interface Feedback {
  id: string
  mentor: string
  date: string
  content: string
  rating: number
}

interface ProgressData {
  date: string
  softSkills: number
  hardSkills: number
}

interface SkillArea {
  name: string
  skills: string[]
}

interface Question {
  id: string
  subject: string
  content: string
  isPublic: boolean
  date: string
  studentName: string
  answers: Answer[]
}

interface Answer {
  id: string
  content: string
  date: string
  author: string
}

export default function Home() {
  // State Management
  const [skills, setSkills] = useState<Skill[]>([])
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([])
  const [progressHistory, setProgressHistory] = useState<ProgressData[]>([])
  const [newFeedback, setNewFeedback] = useState({ mentor: "", content: "", rating: 5 })
  const [isAddingFeedback, setIsAddingFeedback] = useState(false)
  const [expandedAreas, setExpandedAreas] = useState<{ [key: string]: boolean }>({})
  const [isAddingSoftSkill, setIsAddingSoftSkill] = useState(false)
  const [newSoftSkillName, setNewSoftSkillName] = useState("")
  
  // Questions State
  const [questions, setQuestions] = useState<Question[]>([])
  const [isAddingQuestion, setIsAddingQuestion] = useState(false)
  const [newQuestion, setNewQuestion] = useState({
    subject: "",
    content: "",
    isPublic: true,
    studentName: ""
  })
  const [expandedQuestions, setExpandedQuestions] = useState<{ [key: string]: boolean }>({})
  const [answerInputs, setAnswerInputs] = useState<{ [key: string]: string }>({})

  // Subjects for questions
  const questionSubjects = [
    "Clínica Geral",
    "Cirurgia",
    "Periodontia",
    "Prótese",
    "Dentística",
    "Endodontia",
    "Implantodontia",
    "Odontopediatria",
    "Ortodontia",
    "Radiologia",
    "Farmacologia",
    "Anatomia",
    "Outros"
  ]

  // Hard Skills por área
  const hardSkillsAreas: SkillArea[] = [
    {
      name: "Clínica Geral",
      skills: [
        "Raspagem supragengival e profilaxia de sucesso",
        "Clareamento caseiro",
        "Clareamento de consultório",
        "Avaliação e diagnóstico assertivo"
      ]
    },
    {
      name: "Cirurgia",
      skills: [
        "Extração de dentes simples",
        "Extração de dentes inclusos",
        "Cirurgia de tecidos moles",
        "Biópsias",
        "Suturas: em x, ponto simples, donatti vertical",
        "Anestesias: infiltrativas locais e as regionais"
      ]
    },
    {
      name: "Periodontia",
      skills: [
        "Quais cremes dentais receitar",
        "Raspagem e alisamento radicular",
        "Uso do ultrassom e suas pontas",
        "Sondagem",
        "Manutenção periodontal de Sucesso",
        "Aumento de Coroa Clínica"
      ]
    },
    {
      name: "Prótese",
      skills: [
        "Moldagem para prótese removível",
        "Moldagem para prótese fixa",
        "Ajuste de próteses",
        "Reparos em próteses",
        "Cimentação de coroas"
      ]
    },
    {
      name: "Dentística",
      skills: [
        "Classe 1",
        "Classe 2 que não infiltra",
        "Classe 3",
        "Classe 4 que não mancha",
        "Classe 5 que não cai",
        "Facetas"
      ]
    },
    {
      name: "Endodontia",
      skills: [
        "Tratamento de canal de anteriores",
        "Urgência (alivio de dor)",
        "Diagnóstico de dor pulpar"
      ]
    },
    {
      name: "Implantodontia",
      skills: [
        "Conhecer conexões",
        "Conhecer parafusos",
        "Saber fechar orificios",
        "Saber apertar o parafuso certo"
      ]
    },
    {
      name: "Odontopediatria",
      skills: [
        "Atendimento infantil",
        "Educação em higiene oral",
        "Técnica endodôntica com CTZ"
      ]
    }
  ]

  // Soft Skills predefinidas
  const defaultSoftSkillsList = [
    "Comunicação com Pacientes",
    "Empatia e Acolhimento",
    "Trabalho em Equipe",
    "Gestão de Tempo",
    "Tomada de Decisão Clínica",
    "Ética Profissional",
    "Resiliência e Controle Emocional",
    "Liderança",
    "Aprender a conquistar clientes",
    "Organizar redes sociais",
    "Controle de ansiedade",
    "Fazer uma anamnese inesquecível"
  ]

  // Load data from localStorage
  useEffect(() => {
    const savedSkills = localStorage.getItem("dentalSkills")
    const savedFeedbacks = localStorage.getItem("dentalFeedbacks")
    const savedProgress = localStorage.getItem("dentalProgress")
    const savedQuestions = localStorage.getItem("dentalQuestions")

    if (savedSkills) {
      setSkills(JSON.parse(savedSkills))
    } else {
      setSkills(getDefaultSkills())
    }

    if (savedFeedbacks) setFeedbacks(JSON.parse(savedFeedbacks))
    if (savedProgress) setProgressHistory(JSON.parse(savedProgress))
    if (savedQuestions) setQuestions(JSON.parse(savedQuestions))

    // Initialize expanded areas - todas fechadas por padrão
    const initialExpanded: { [key: string]: boolean } = {}
    hardSkillsAreas.forEach(area => {
      initialExpanded[area.name] = false
    })
    setExpandedAreas(initialExpanded)
  }, [])

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (skills.length > 0) {
      localStorage.setItem("dentalSkills", JSON.stringify(skills))
      updateProgressHistory()
    }
  }, [skills])

  useEffect(() => {
    if (feedbacks.length > 0) {
      localStorage.setItem("dentalFeedbacks", JSON.stringify(feedbacks))
    }
  }, [feedbacks])

  useEffect(() => {
    if (questions.length > 0) {
      localStorage.setItem("dentalQuestions", JSON.stringify(questions))
    }
  }, [questions])

  // Default skills
  const getDefaultSkills = (): Skill[] => {
    const hardSkills: Skill[] = []
    let idCounter = 1

    // Generate hard skills from areas
    hardSkillsAreas.forEach(area => {
      area.skills.forEach(skillName => {
        hardSkills.push({
          id: `hard-${idCounter++}`,
          name: skillName,
          category: "hard",
          area: area.name,
          completed: false
        })
      })
    })

    // Generate soft skills
    const softSkills: Skill[] = defaultSoftSkillsList.map((skillName, index) => ({
      id: `soft-${index + 1}`,
      name: skillName,
      category: "soft",
      completed: false
    }))

    return [...hardSkills, ...softSkills]
  }

  // Toggle skill completion
  const toggleSkill = (id: string) => {
    setSkills(skills.map(skill => 
      skill.id === id 
        ? { ...skill, completed: !skill.completed, date: !skill.completed ? new Date().toISOString() : undefined }
        : skill
    ))
  }

  // Toggle area expansion
  const toggleArea = (areaName: string) => {
    setExpandedAreas(prev => ({
      ...prev,
      [areaName]: !prev[areaName]
    }))
  }

  // Add soft skill
  const addSoftSkill = () => {
    if (newSoftSkillName.trim()) {
      const newSkill: Skill = {
        id: `soft-${Date.now()}`,
        name: newSoftSkillName.trim(),
        category: "soft",
        completed: false
      }
      setSkills([...skills, newSkill])
      setNewSoftSkillName("")
      setIsAddingSoftSkill(false)
    }
  }

  // Delete soft skill
  const deleteSoftSkill = (id: string) => {
    setSkills(skills.filter(skill => skill.id !== id))
  }

  // Add feedback
  const addFeedback = () => {
    if (newFeedback.mentor.trim() && newFeedback.content.trim()) {
      const feedback: Feedback = {
        id: Date.now().toString(),
        mentor: newFeedback.mentor,
        date: new Date().toLocaleDateString("pt-BR"),
        content: newFeedback.content,
        rating: newFeedback.rating
      }
      setFeedbacks([feedback, ...feedbacks])
      setNewFeedback({ mentor: "", content: "", rating: 5 })
      setIsAddingFeedback(false)
    }
  }

  // Delete feedback
  const deleteFeedback = (id: string) => {
    setFeedbacks(feedbacks.filter(fb => fb.id !== id))
  }

  // Add question
  const addQuestion = () => {
    if (newQuestion.subject && newQuestion.content.trim() && newQuestion.studentName.trim()) {
      const question: Question = {
        id: Date.now().toString(),
        subject: newQuestion.subject,
        content: newQuestion.content,
        isPublic: newQuestion.isPublic,
        date: new Date().toLocaleDateString("pt-BR"),
        studentName: newQuestion.studentName,
        answers: []
      }
      setQuestions([question, ...questions])
      setNewQuestion({ subject: "", content: "", isPublic: true, studentName: "" })
      setIsAddingQuestion(false)
    }
  }

  // Delete question
  const deleteQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id))
  }

  // Toggle question expansion
  const toggleQuestion = (id: string) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  // Add answer to question
  const addAnswer = (questionId: string) => {
    const answerContent = answerInputs[questionId]
    if (answerContent && answerContent.trim()) {
      const answer: Answer = {
        id: Date.now().toString(),
        content: answerContent.trim(),
        date: new Date().toLocaleDateString("pt-BR"),
        author: "Mentor"
      }
      setQuestions(questions.map(q => 
        q.id === questionId 
          ? { ...q, answers: [...q.answers, answer] }
          : q
      ))
      setAnswerInputs(prev => ({ ...prev, [questionId]: "" }))
    }
  }

  // Update progress history
  const updateProgressHistory = () => {
    const softSkills = skills.filter(s => s.category === "soft")
    const hardSkills = skills.filter(s => s.category === "hard")
    
    const softProgress = softSkills.length > 0 ? (softSkills.filter(s => s.completed).length / softSkills.length) * 100 : 0
    const hardProgress = hardSkills.length > 0 ? (hardSkills.filter(s => s.completed).length / hardSkills.length) * 100 : 0

    const today = new Date().toLocaleDateString("pt-BR")
    const existingIndex = progressHistory.findIndex(p => p.date === today)

    if (existingIndex >= 0) {
      const updated = [...progressHistory]
      updated[existingIndex] = { date: today, softSkills: softProgress, hardSkills: hardProgress }
      setProgressHistory(updated)
      localStorage.setItem("dentalProgress", JSON.stringify(updated))
    } else {
      const updated = [...progressHistory, { date: today, softSkills: softProgress, hardSkills: hardProgress }]
      setProgressHistory(updated)
      localStorage.setItem("dentalProgress", JSON.stringify(updated))
    }
  }

  // Calculate statistics
  const softSkills = skills.filter(s => s.category === "soft")
  const hardSkills = skills.filter(s => s.category === "hard")
  const completedSoft = softSkills.filter(s => s.completed).length
  const completedHard = hardSkills.filter(s => s.completed).length
  const softProgress = softSkills.length > 0 ? (completedSoft / softSkills.length) * 100 : 0
  const hardProgress = hardSkills.length > 0 ? (completedHard / hardSkills.length) * 100 : 0
  const overallProgress = skills.length > 0 ? (skills.filter(s => s.completed).length / skills.length) * 100 : 0

  // Filter public questions
  const publicQuestions = questions.filter(q => q.isPublic)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-teal-500 p-2 sm:p-3 rounded-xl">
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">OdontoSkills</h1>
                <p className="text-sm text-gray-600">Aprenda habilidades que fazem você ser contratado.</p>
              </div>
            </div>
            <Button 
              className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white shadow-lg w-full sm:w-auto"
              onClick={() => window.open("https://mentoriamolar.com.br/", "_blank")}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Mentoria Molar
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 sm:py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 sm:mb-8">
          <Card className="border-l-4 border-l-blue-500 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <Target className="w-4 h-4" />
                Progresso Geral
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{overallProgress.toFixed(0)}%</div>
              <Progress value={overallProgress} className="mt-2 h-2" />
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-teal-500 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Hard Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{completedHard}/{hardSkills.length}</div>
              <Progress value={hardProgress} className="mt-2 h-2 [&>div]:bg-teal-500" />
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <Users className="w-4 h-4" />
                Soft Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{completedSoft}/{softSkills.length}</div>
              <Progress value={softProgress} className="mt-2 h-2 [&>div]:bg-purple-500" />
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Feedbacks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{feedbacks.length}</div>
              <p className="text-sm text-gray-600 mt-2">Avaliações recebidas</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="skills" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white shadow-sm p-1 h-auto">
            <TabsTrigger value="skills" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-teal-500 data-[state=active]:text-white py-2 sm:py-3">
              <Target className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Habilidades</span>
              <span className="sm:hidden">Skills</span>
            </TabsTrigger>
            <TabsTrigger value="questions" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-teal-500 data-[state=active]:text-white py-2 sm:py-3">
              <HelpCircle className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Dúvidas</span>
              <span className="sm:hidden">Q&A</span>
            </TabsTrigger>
            <TabsTrigger value="feedback" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-teal-500 data-[state=active]:text-white py-2 sm:py-3">
              <MessageSquare className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Feedback</span>
              <span className="sm:hidden">FB</span>
            </TabsTrigger>
            <TabsTrigger value="progress" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-teal-500 data-[state=active]:text-white py-2 sm:py-3">
              <TrendingUp className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Evolução</span>
              <span className="sm:hidden">Graf</span>
            </TabsTrigger>
          </TabsList>

          {/* Skills Tab */}
          <TabsContent value="skills" className="space-y-6">
            {/* Hard Skills por Área */}
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-teal-50 to-blue-50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <BookOpen className="w-5 h-5 text-teal-600" />
                      Hard Skills - Técnicas Odontológicas
                    </CardTitle>
                    <CardDescription className="mt-1">
                      Habilidades técnicas organizadas por especialidade
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="text-lg px-3 py-1">
                    {completedHard}/{hardSkills.length}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {hardSkillsAreas.map((area) => {
                    const areaSkills = skills.filter(s => s.area === area.name)
                    const completedInArea = areaSkills.filter(s => s.completed).length
                    const progressInArea = areaSkills.length > 0 ? (completedInArea / areaSkills.length) * 100 : 0

                    return (
                      <div key={area.name} className="border border-gray-200 rounded-lg overflow-hidden">
                        {/* Area Header */}
                        <div 
                          className="flex items-center justify-between p-4 bg-gradient-to-r from-teal-50 to-blue-50 cursor-pointer hover:from-teal-100 hover:to-blue-100 transition-colors"
                          onClick={() => toggleArea(area.name)}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-3">
                              <h3 className="font-semibold text-gray-900">{area.name}</h3>
                              <Badge variant="outline" className="text-xs">
                                {completedInArea}/{areaSkills.length}
                              </Badge>
                            </div>
                            <Progress value={progressInArea} className="mt-2 h-2 [&>div]:bg-teal-500" />
                          </div>
                          {expandedAreas[area.name] ? (
                            <ChevronUp className="w-5 h-5 text-gray-600 ml-4" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-600 ml-4" />
                          )}
                        </div>

                        {/* Area Skills */}
                        {expandedAreas[area.name] && (
                          <div className="p-4 space-y-2 bg-white">
                            {areaSkills.map((skill) => (
                              <div
                                key={skill.id}
                                className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-teal-300 hover:bg-teal-50/50 transition-all cursor-pointer"
                                onClick={() => toggleSkill(skill.id)}
                              >
                                {skill.completed ? (
                                  <CheckCircle2 className="w-5 h-5 text-teal-500 flex-shrink-0" />
                                ) : (
                                  <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" />
                                )}
                                <div className="flex-1 min-w-0">
                                  <span className={`text-sm ${skill.completed ? "line-through text-gray-500" : "text-gray-900"}`}>
                                    {skill.name}
                                  </span>
                                  {skill.completed && skill.date && (
                                    <p className="text-xs text-gray-500 mt-1">
                                      Concluído em {new Date(skill.date).toLocaleDateString("pt-BR")}
                                    </p>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Soft Skills */}
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <Users className="w-5 h-5 text-purple-600" />
                      Soft Skills - Competências Interpessoais
                    </CardTitle>
                    <CardDescription className="mt-1">
                      Habilidades comportamentais e relacionais
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="text-lg px-3 py-1">
                    {completedSoft}/{softSkills.length}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                {/* Add Soft Skill Button */}
                {!isAddingSoftSkill ? (
                  <Button
                    onClick={() => setIsAddingSoftSkill(true)}
                    className="w-full mb-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Nova Soft Skill
                  </Button>
                ) : (
                  <div className="mb-4 p-4 border border-purple-300 rounded-lg bg-purple-50/50">
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor="newSoftSkill">Nome da Habilidade</Label>
                        <Input
                          id="newSoftSkill"
                          placeholder="Ex: Gestão de conflitos"
                          value={newSoftSkillName}
                          onChange={(e) => setNewSoftSkillName(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && addSoftSkill()}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={addSoftSkill} className="bg-purple-500 hover:bg-purple-600">
                          <Save className="w-4 h-4 mr-2" />
                          Salvar
                        </Button>
                        <Button onClick={() => { setIsAddingSoftSkill(false); setNewSoftSkillName("") }} variant="outline">
                          <X className="w-4 h-4 mr-2" />
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  {softSkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex items-center gap-3 p-3 sm:p-4 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50/50 transition-all group"
                    >
                      <div 
                        className="flex items-center gap-3 flex-1 cursor-pointer"
                        onClick={() => toggleSkill(skill.id)}
                      >
                        {skill.completed ? (
                          <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500 flex-shrink-0" />
                        ) : (
                          <Circle className="w-5 h-5 sm:w-6 sm:h-6 text-gray-300 flex-shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <span className={`text-sm sm:text-base ${skill.completed ? "line-through text-gray-500" : "text-gray-900"}`}>
                            {skill.name}
                          </span>
                          {skill.completed && skill.date && (
                            <p className="text-xs text-gray-500 mt-1">
                              Concluído em {new Date(skill.date).toLocaleDateString("pt-BR")}
                            </p>
                          )}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                        onClick={() => deleteSoftSkill(skill.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Questions Tab */}
          <TabsContent value="questions">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <HelpCircle className="w-5 h-5 text-indigo-600" />
                  Área de Dúvidas
                </CardTitle>
                <CardDescription className="mt-1">
                  Tire suas dúvidas sobre qualquer assunto da odontologia
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {!isAddingQuestion ? (
                  <Button
                    onClick={() => setIsAddingQuestion(true)}
                    className="w-full mb-6 bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Fazer Nova Pergunta
                  </Button>
                ) : (
                  <div className="mb-6 p-4 sm:p-6 border border-indigo-300 rounded-lg bg-indigo-50/50">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="studentName">Seu Nome</Label>
                        <Input
                          id="studentName"
                          placeholder="Digite seu nome"
                          value={newQuestion.studentName}
                          onChange={(e) => setNewQuestion({ ...newQuestion, studentName: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="subject">Assunto</Label>
                        <Select
                          value={newQuestion.subject}
                          onValueChange={(value) => setNewQuestion({ ...newQuestion, subject: value })}
                        >
                          <SelectTrigger id="subject">
                            <SelectValue placeholder="Selecione o assunto" />
                          </SelectTrigger>
                          <SelectContent>
                            {questionSubjects.map((subject) => (
                              <SelectItem key={subject} value={subject}>
                                {subject}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="questionContent">Sua Dúvida</Label>
                        <Textarea
                          id="questionContent"
                          placeholder="Descreva sua dúvida em detalhes..."
                          value={newQuestion.content}
                          onChange={(e) => setNewQuestion({ ...newQuestion, content: e.target.value })}
                          rows={4}
                        />
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200">
                        <div className="flex-1">
                          <Label className="text-sm font-medium">Visibilidade da Dúvida</Label>
                          <p className="text-xs text-gray-600 mt-1">
                            {newQuestion.isPublic 
                              ? "Sua dúvida será pública e outros alunos poderão ver" 
                              : "Sua dúvida será privada, apenas você e os mentores verão"}
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setNewQuestion({ ...newQuestion, isPublic: !newQuestion.isPublic })}
                          className={newQuestion.isPublic ? "border-green-500 text-green-600" : "border-orange-500 text-orange-600"}
                        >
                          {newQuestion.isPublic ? (
                            <>
                              <Unlock className="w-4 h-4 mr-2" />
                              Pública
                            </>
                          ) : (
                            <>
                              <Lock className="w-4 h-4 mr-2" />
                              Privada
                            </>
                          )}
                        </Button>
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={addQuestion} className="bg-indigo-500 hover:bg-indigo-600">
                          <Save className="w-4 h-4 mr-2" />
                          Enviar Dúvida
                        </Button>
                        <Button 
                          onClick={() => { 
                            setIsAddingQuestion(false); 
                            setNewQuestion({ subject: "", content: "", isPublic: true, studentName: "" }) 
                          }} 
                          variant="outline"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Questions List */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-lg">Dúvidas Públicas</h3>
                    <Badge variant="secondary">{publicQuestions.length} perguntas</Badge>
                  </div>

                  {publicQuestions.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      <HelpCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p>Nenhuma dúvida pública ainda.</p>
                      <p className="text-sm mt-1">Seja o primeiro a fazer uma pergunta!</p>
                    </div>
                  ) : (
                    publicQuestions.map((question) => (
                      <div key={question.id} className="border border-gray-200 rounded-lg overflow-hidden hover:border-indigo-300 hover:shadow-md transition-all">
                        {/* Question Header */}
                        <div 
                          className="p-4 bg-gradient-to-r from-indigo-50 to-blue-50 cursor-pointer hover:from-indigo-100 hover:to-blue-100 transition-colors"
                          onClick={() => toggleQuestion(question.id)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline" className="text-xs">
                                  {question.subject}
                                </Badge>
                                <Badge variant="secondary" className="text-xs">
                                  <Unlock className="w-3 h-3 mr-1" />
                                  Pública
                                </Badge>
                              </div>
                              <h4 className="font-semibold text-gray-900 mb-1">{question.content.substring(0, 100)}{question.content.length > 100 ? "..." : ""}</h4>
                              <div className="flex items-center gap-3 text-xs text-gray-600">
                                <span>Por: {question.studentName}</span>
                                <span>•</span>
                                <span>{question.date}</span>
                                <span>•</span>
                                <span>{question.answers.length} resposta(s)</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {expandedQuestions[question.id] ? (
                                <ChevronUp className="w-5 h-5 text-gray-600" />
                              ) : (
                                <ChevronDown className="w-5 h-5 text-gray-600" />
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Question Details */}
                        {expandedQuestions[question.id] && (
                          <div className="p-4 bg-white space-y-4">
                            <div className="p-4 bg-gray-50 rounded-lg">
                              <p className="text-gray-900">{question.content}</p>
                            </div>

                            {/* Answers */}
                            {question.answers.length > 0 && (
                              <div className="space-y-3">
                                <h5 className="font-semibold text-sm text-gray-700">Respostas:</h5>
                                {question.answers.map((answer) => (
                                  <div key={answer.id} className="p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                                    <div className="flex items-center gap-2 mb-2">
                                      <Badge variant="secondary" className="text-xs">
                                        {answer.author}
                                      </Badge>
                                      <span className="text-xs text-gray-600">{answer.date}</span>
                                    </div>
                                    <p className="text-sm text-gray-900">{answer.content}</p>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Add Answer */}
                            <div className="space-y-2">
                              <Label htmlFor={`answer-${question.id}`} className="text-sm">Adicionar Resposta</Label>
                              <Textarea
                                id={`answer-${question.id}`}
                                placeholder="Digite sua resposta..."
                                value={answerInputs[question.id] || ""}
                                onChange={(e) => setAnswerInputs(prev => ({ ...prev, [question.id]: e.target.value }))}
                                rows={3}
                              />
                              <div className="flex gap-2">
                                <Button 
                                  size="sm" 
                                  onClick={() => addAnswer(question.id)}
                                  className="bg-indigo-500 hover:bg-indigo-600"
                                >
                                  <Save className="w-4 h-4 mr-2" />
                                  Responder
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => deleteQuestion(question.id)}
                                  className="text-red-500 hover:text-red-600"
                                >
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Excluir
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Feedback Tab */}
          <TabsContent value="feedback">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-yellow-50">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <MessageSquare className="w-5 h-5 text-orange-600" />
                  Feedbacks e Avaliações dos Mentores
                </CardTitle>
                <CardDescription className="mt-1">
                  Registre observações e orientações recebidas
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {!isAddingFeedback ? (
                  <Button
                    onClick={() => setIsAddingFeedback(true)}
                    className="w-full mb-6 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Adicionar Novo Feedback
                  </Button>
                ) : (
                  <div className="mb-6 p-4 sm:p-6 border border-orange-300 rounded-lg bg-orange-50/50">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="mentor">Nome do Mentor</Label>
                        <Input
                          id="mentor"
                          placeholder="Ex: Dr. João Silva"
                          value={newFeedback.mentor}
                          onChange={(e) => setNewFeedback({ ...newFeedback, mentor: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="rating">Avaliação (1-5)</Label>
                        <Input
                          id="rating"
                          type="number"
                          min="1"
                          max="5"
                          value={newFeedback.rating}
                          onChange={(e) => setNewFeedback({ ...newFeedback, rating: parseInt(e.target.value) || 5 })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="content">Feedback</Label>
                        <Textarea
                          id="content"
                          placeholder="Descreva as observações e orientações recebidas..."
                          value={newFeedback.content}
                          onChange={(e) => setNewFeedback({ ...newFeedback, content: e.target.value })}
                          rows={4}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={addFeedback} className="bg-orange-500 hover:bg-orange-600">
                          <Save className="w-4 h-4 mr-2" />
                          Salvar Feedback
                        </Button>
                        <Button onClick={() => { setIsAddingFeedback(false); setNewFeedback({ mentor: "", content: "", rating: 5 }) }} variant="outline">
                          <X className="w-4 h-4 mr-2" />
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  {feedbacks.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p>Nenhum feedback registrado ainda.</p>
                      <p className="text-sm mt-1">Adicione suas primeiras avaliações!</p>
                    </div>
                  ) : (
                    feedbacks.map((feedback) => (
                      <div key={feedback.id} className="p-4 sm:p-6 border border-gray-200 rounded-lg hover:border-orange-300 hover:shadow-md transition-all group">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-gray-900">{feedback.mentor}</h3>
                              <div className="flex gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Award
                                    key={i}
                                    className={`w-4 h-4 ${i < feedback.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-sm text-gray-500">{feedback.date}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => deleteFeedback(feedback.id)}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                        <p className="text-gray-700 leading-relaxed">{feedback.content}</p>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Evolução das Habilidades
                </CardTitle>
                <CardDescription className="mt-1">
                  Acompanhe seu progresso ao longo do tempo
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {/* Current Progress */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <div className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-teal-900">Hard Skills</h3>
                      <BookOpen className="w-5 h-5 text-teal-600" />
                    </div>
                    <div className="text-4xl font-bold text-teal-900 mb-2">{hardProgress.toFixed(0)}%</div>
                    <Progress value={hardProgress} className="h-3 [&>div]:bg-teal-600" />
                    <p className="text-sm text-teal-700 mt-2">{completedHard} de {hardSkills.length} concluídas</p>
                  </div>

                  <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-purple-900">Soft Skills</h3>
                      <Users className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="text-4xl font-bold text-purple-900 mb-2">{softProgress.toFixed(0)}%</div>
                    <Progress value={softProgress} className="h-3 [&>div]:bg-purple-600" />
                    <p className="text-sm text-purple-700 mt-2">{completedSoft} de {softSkills.length} concluídas</p>
                  </div>
                </div>

                {/* Progress History */}
                <Separator className="my-6" />
                
                <div>
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    Histórico de Progresso
                  </h3>
                  
                  {progressHistory.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      <TrendingUp className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p>Continue praticando para ver sua evolução!</p>
                      <p className="text-sm mt-1">Seus dados serão registrados automaticamente.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {progressHistory.slice(-10).reverse().map((record, index) => (
                        <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50/50 transition-all">
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-medium text-gray-900">{record.date}</span>
                            <Badge variant="outline" className="text-xs">
                              Média: {((record.softSkills + record.hardSkills) / 2).toFixed(0)}%
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            <div>
                              <div className="flex items-center justify-between text-sm mb-1">
                                <span className="text-teal-700">Hard Skills</span>
                                <span className="font-medium text-teal-900">{record.hardSkills.toFixed(0)}%</span>
                              </div>
                              <Progress value={record.hardSkills} className="h-2 [&>div]:bg-teal-500" />
                            </div>
                            <div>
                              <div className="flex items-center justify-between text-sm mb-1">
                                <span className="text-purple-700">Soft Skills</span>
                                <span className="font-medium text-purple-900">{record.softSkills.toFixed(0)}%</span>
                              </div>
                              <Progress value={record.softSkills} className="h-2 [&>div]:bg-purple-500" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600">
          <p className="text-sm">
            DentalSkills - Desenvolvido para acadêmicos de odontologia
          </p>
          <p className="text-xs mt-2">
            Todos os dados são armazenados localmente no seu dispositivo
          </p>
        </div>
      </footer>
    </div>
  )
}
