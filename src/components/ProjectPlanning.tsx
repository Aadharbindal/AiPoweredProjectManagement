import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { NeuralOverlay } from './NeuralOverlay';
import { ThinkingDots } from './ThinkingDots';
import { Sparkles, Loader2, CheckCircle2, Users, Calendar, Target, ChevronDown, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function ProjectPlanning() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showThinking, setShowThinking] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(null);
  const [generatedProject, setGeneratedProject] = useState<any>(null);
  const [expandedPhases, setExpandedPhases] = useState<Set<number>>(new Set([0]));
  const [showNeuralOverlay, setShowNeuralOverlay] = useState(false);

  const examplePrompts = [
    "Launch a mobile app for local grocery delivery in 3 months",
    "Build a SaaS platform for team collaboration with 5 developers",
    "Create an e-learning website for coding bootcamp in 6 weeks"
  ];

  useEffect(() => {
    if (prompt.length > 10) {
      if (typingTimeout) clearTimeout(typingTimeout);
      setShowThinking(true);
      const timeout = setTimeout(() => setShowThinking(false), 2000);
      setTypingTimeout(timeout);
    } else {
      setShowThinking(false);
    }
    
    return () => {
      if (typingTimeout) clearTimeout(typingTimeout);
    };
  }, [prompt]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setShowNeuralOverlay(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setGeneratedProject({
      title: "Local Grocery Delivery Mobile App",
      duration: "12 weeks",
      teamSize: 6,
      methodology: "Agile Scrum",
      phases: [
        {
          name: "Planning & Research",
          duration: "2 weeks",
          tasks: [
            { name: "Market research and competitor analysis", assignee: "Product Manager", estimate: "3 days", dependencies: [] },
            { name: "Define user personas and journey maps", assignee: "UX Designer", estimate: "2 days", dependencies: ["Market research"] },
            { name: "Technical architecture planning", assignee: "Tech Lead", estimate: "3 days", dependencies: [] },
            { name: "Create product roadmap and backlog", assignee: "Product Manager", estimate: "2 days", dependencies: ["Market research", "Define user personas"] }
          ]
        },
        {
          name: "Design & Prototyping",
          duration: "3 weeks",
          tasks: [
            { name: "Wireframes for all core screens", assignee: "UX Designer", estimate: "4 days", dependencies: [] },
            { name: "High-fidelity UI designs", assignee: "UI Designer", estimate: "5 days", dependencies: ["Wireframes"] },
            { name: "Interactive prototype", assignee: "UI Designer", estimate: "3 days", dependencies: ["High-fidelity UI"] },
            { name: "User testing sessions", assignee: "UX Designer", estimate: "2 days", dependencies: ["Interactive prototype"] }
          ]
        },
        {
          name: "Development - Sprint 1-4",
          duration: "4 weeks",
          tasks: [
            { name: "Setup development environment and CI/CD", assignee: "DevOps Engineer", estimate: "2 days", dependencies: [] },
            { name: "Implement authentication system", assignee: "Backend Developer", estimate: "4 days", dependencies: ["Setup dev environment"] },
            { name: "Build product catalog and search", assignee: "Backend Developer", estimate: "5 days", dependencies: [] },
            { name: "Develop shopping cart functionality", assignee: "Frontend Developer", estimate: "4 days", dependencies: ["Product catalog"] },
            { name: "Implement payment gateway integration", assignee: "Backend Developer", estimate: "5 days", dependencies: ["Shopping cart"] },
            { name: "Create order management system", assignee: "Backend Developer", estimate: "4 days", dependencies: ["Payment integration"] }
          ]
        },
        {
          name: "Testing & QA",
          duration: "2 weeks",
          tasks: [
            { name: "Unit testing for all modules", assignee: "QA Engineer", estimate: "4 days", dependencies: [] },
            { name: "Integration testing", assignee: "QA Engineer", estimate: "3 days", dependencies: ["Unit testing"] },
            { name: "Performance and load testing", assignee: "DevOps Engineer", estimate: "2 days", dependencies: [] },
            { name: "Bug fixes and refinements", assignee: "Development Team", estimate: "5 days", dependencies: ["Integration testing"] }
          ]
        },
        {
          name: "Launch & Deployment",
          duration: "1 week",
          tasks: [
            { name: "Deploy to production environment", assignee: "DevOps Engineer", estimate: "1 day", dependencies: [] },
            { name: "App store submission (iOS & Android)", assignee: "Product Manager", estimate: "2 days", dependencies: ["Deploy to production"] },
            { name: "Marketing campaign launch", assignee: "Marketing Team", estimate: "3 days", dependencies: [] },
            { name: "Monitor initial user feedback", assignee: "Product Manager", estimate: "2 days", dependencies: ["App store submission"] }
          ]
        }
      ],
      teamRoles: [
        { role: "Product Manager", count: 1, skills: ["Strategy", "Stakeholder Management"] },
        { role: "UX/UI Designer", count: 2, skills: ["Figma", "User Research"] },
        { role: "Frontend Developer", count: 1, skills: ["React Native", "TypeScript"] },
        { role: "Backend Developer", count: 2, skills: ["Node.js", "PostgreSQL", "AWS"] },
        { role: "QA Engineer", count: 1, skills: ["Testing", "Automation"] },
        { role: "DevOps Engineer", count: 1, skills: ["CI/CD", "Cloud Infrastructure"] }
      ],
      milestones: [
        { name: "Design Approval", week: 5 },
        { name: "MVP Completion", week: 9 },
        { name: "Beta Launch", week: 11 },
        { name: "Public Launch", week: 12 }
      ],
      risks: [
        { risk: "Payment gateway integration delays", mitigation: "Start integration early, have backup provider" },
        { risk: "App store approval process", mitigation: "Submit 1 week before deadline, follow guidelines strictly" }
      ]
    });
    
    setIsGenerating(false);
    setShowNeuralOverlay(false);
  };

  const togglePhase = (index: number) => {
    const newExpanded = new Set(expandedPhases);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedPhases(newExpanded);
  };

  return (
    <div className="space-y-6">
      {/* Neural Overlay */}
      <AnimatePresence>
        {showNeuralOverlay && <NeuralOverlay />}
      </AnimatePresence>

      <div className="flex items-center gap-3 mb-6">
        <motion.div
          className="p-2 bg-purple-100 rounded-lg"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles className="w-6 h-6 text-purple-600" />
        </motion.div>
        <div>
          <h2>AI Project Planning</h2>
          <p className="text-muted-foreground">Describe your project and let AI create a complete plan</p>
        </div>
      </div>

      {/* Input Section with Glassmorphism */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="relative overflow-hidden backdrop-blur-xl bg-white/80 border-2 border-purple-200/50 shadow-xl">
          {/* Glassmorphism gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-pink-50/30 to-blue-50/50" />
          
          <CardHeader className="relative z-10">
            <CardTitle>Describe Your Project</CardTitle>
            <CardDescription>Enter a natural language description of what you want to build</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 relative z-10">
            <div className="relative">
              <Textarea
                placeholder="e.g., Launch a mobile app for local grocery delivery in 3 months with a team of 5 developers..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[120px] bg-white/60 backdrop-blur-sm border-purple-200 focus:border-purple-400 transition-all"
              />
              
              {/* Thinking indicator */}
              <AnimatePresence>
                {showThinking && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute -bottom-8 left-0"
                  >
                    <ThinkingDots />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="space-y-2 mt-8">
              <p className="text-sm text-muted-foreground">Try these examples:</p>
              <div className="flex flex-wrap gap-2">
                {examplePrompts.map((example, idx) => (
                  <motion.button
                    key={idx}
                    onClick={() => setPrompt(example)}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="text-sm px-3 py-1.5 rounded-md bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200 transition-all border border-purple-200"
                  >
                    {example}
                  </motion.button>
                ))}
              </div>
            </div>

            <Button 
              onClick={handleGenerate} 
              disabled={!prompt.trim() || isGenerating}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  AI is generating your project plan...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Project Plan
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Generated Project with Cascading Animation */}
      {generatedProject && (
        <div className="space-y-6">
          {/* Project Overview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-2 border-purple-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">{generatedProject.title}</CardTitle>
                    <CardDescription className="mt-2">
                      AI-generated project plan based on industry best practices
                    </CardDescription>
                  </div>
                  <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">AI Generated</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { icon: Calendar, label: 'Duration', value: generatedProject.duration },
                    { icon: Users, label: 'Team Size', value: `${generatedProject.teamSize} members` },
                    { icon: Target, label: 'Methodology', value: generatedProject.methodology }
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + idx * 0.1 }}
                    >
                      <item.icon className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        <p>{item.value}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Team Roles - Cascading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Recommended Team Structure</CardTitle>
                <CardDescription>AI-optimized role distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {generatedProject.teamRoles.map((role: any, idx: number) => (
                    <motion.div
                      key={idx}
                      className="flex items-start gap-3 p-3 border rounded-lg hover:shadow-md transition-shadow"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + idx * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0 text-white">
                        {role.count}
                      </div>
                      <div className="flex-1">
                        <p>{role.role}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {role.skills.map((skill: string, skillIdx: number) => (
                            <Badge key={skillIdx} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Phases and Tasks - Cascading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Project Phases & Tasks</CardTitle>
                <CardDescription>Complete work breakdown structure with dependencies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {generatedProject.phases.map((phase: any, phaseIdx: number) => (
                  <motion.div
                    key={phaseIdx}
                    className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.8 + phaseIdx * 0.15 }}
                  >
                    <button
                      onClick={() => togglePhase(phaseIdx)}
                      className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <motion.div
                          animate={{ rotate: expandedPhases.has(phaseIdx) ? 0 : -90 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-5 h-5" />
                        </motion.div>
                        <div className="text-left">
                          <p>Phase {phaseIdx + 1}: {phase.name}</p>
                          <p className="text-sm text-muted-foreground">{phase.duration} • {phase.tasks.length} tasks</p>
                        </div>
                      </div>
                      <Badge variant="outline">{phase.duration}</Badge>
                    </button>
                    
                    <AnimatePresence>
                      {expandedPhases.has(phaseIdx) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="border-t bg-secondary/20 overflow-hidden"
                        >
                          <div className="p-4 space-y-2">
                            {phase.tasks.map((task: any, taskIdx: number) => (
                              <motion.div
                                key={taskIdx}
                                className="flex items-start gap-3 p-3 bg-background rounded-lg border hover:shadow-sm transition-shadow"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: taskIdx * 0.05 }}
                              >
                                <CheckCircle2 className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                                <div className="flex-1">
                                  <p>{task.name}</p>
                                  <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                      <Users className="w-3 h-3" />
                                      {task.assignee}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Calendar className="w-3 h-3" />
                                      {task.estimate}
                                    </span>
                                    {task.dependencies.length > 0 && (
                                      <span className="text-xs">
                                        Depends on: {task.dependencies.join(', ')}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Milestones */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Key Milestones</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {generatedProject.milestones.map((milestone: any, idx: number) => (
                    <motion.div
                      key={idx}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 2.6 + idx * 0.1 }}
                    >
                      <motion.div
                        className="w-3 h-3 rounded-full bg-purple-600"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
                      />
                      <span>{milestone.name}</span>
                      <Badge variant="outline" className="ml-auto">Week {milestone.week}</Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* AI-Identified Risks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3 }}
          >
            <Card className="border-yellow-200">
              <CardHeader>
                <CardTitle>AI-Identified Risks & Mitigations</CardTitle>
                <CardDescription>Proactive risk analysis based on similar projects</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {generatedProject.risks.map((item: any, idx: number) => (
                  <motion.div
                    key={idx}
                    className="p-3 border border-yellow-200 rounded-lg bg-yellow-50"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 3.1 + idx * 0.1 }}
                  >
                    <p className="text-sm">⚠️ {item.risk}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      <strong>Mitigation:</strong> {item.mitigation}
                    </p>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            className="flex gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.5 }}
          >
            <Button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600">
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Create Project
            </Button>
            <Button variant="outline" onClick={() => setGeneratedProject(null)}>
              Generate New Plan
            </Button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
