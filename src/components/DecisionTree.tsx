import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { GitBranch, CheckCircle2, XCircle, AlertCircle, TrendingUp, TrendingDown, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface DecisionPath {
  id: string;
  title: string;
  description: string;
  probability: number;
  impact: 'high' | 'medium' | 'low';
  risk: 'high' | 'medium' | 'low';
  estimatedDays: number;
  estimatedCost: string;
  pros: string[];
  cons: string[];
  nextActions: string[];
  dependencies: string[];
}

interface MilestoneEvent {
  id: string;
  name: string;
  status: 'completed' | 'current' | 'upcoming';
  date: string;
  decisionMade?: string;
  paths?: DecisionPath[];
}

export function DecisionTree() {
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [currentMilestone, setCurrentMilestone] = useState<string>('milestone-2');

  const milestones: MilestoneEvent[] = [
    {
      id: 'milestone-1',
      name: 'Project Kickoff',
      status: 'completed',
      date: 'Week 1',
      decisionMade: 'Selected Agile methodology with 2-week sprints'
    },
    {
      id: 'milestone-2',
      name: 'Finalize MVP Features',
      status: 'current',
      date: 'Week 5',
      paths: [
        {
          id: 'path-1',
          title: 'Full Feature Set',
          description: 'Include all planned features: payment, notifications, analytics, and social sharing',
          probability: 85,
          impact: 'high',
          risk: 'high',
          estimatedDays: 45,
          estimatedCost: '$80K',
          pros: [
            'Complete product with all differentiators',
            'Higher user satisfaction and retention',
            'Competitive advantage in market'
          ],
          cons: [
            'Longer time to market (3 months delay)',
            'Higher development cost',
            'Increased testing complexity',
            'Risk of scope creep'
          ],
          nextActions: [
            'Break down features into 6 sprints',
            'Hire 2 additional developers',
            'Extend timeline to 16 weeks',
            'Increase budget by 35%'
          ],
          dependencies: [
            'Additional funding approval',
            'Developer hiring complete by Week 6',
            'Extended client agreement'
          ]
        },
        {
          id: 'path-2',
          title: 'Core Features Only',
          description: 'Focus on payment and basic notifications, defer analytics and social features to v2',
          probability: 92,
          impact: 'medium',
          risk: 'low',
          estimatedDays: 25,
          estimatedCost: '$45K',
          pros: [
            'Faster time to market (launch in 10 weeks)',
            'Lower initial cost and risk',
            'Can validate core hypothesis quickly',
            'Easier to maintain and test'
          ],
          cons: [
            'Missing some competitive features',
            'May need v2 shortly after launch',
            'Potential user disappointment'
          ],
          nextActions: [
            'Freeze feature scope immediately',
            'Create v2 roadmap for deferred features',
            'Accelerate testing timeline',
            'Plan v2 release 8 weeks post-launch'
          ],
          dependencies: [
            'Stakeholder buy-in on phased approach',
            'Marketing plan adjusted for reduced features'
          ]
        },
        {
          id: 'path-3',
          title: 'Hybrid Approach',
          description: 'Include payment + notifications + basic analytics, defer social features',
          probability: 88,
          impact: 'high',
          risk: 'medium',
          estimatedDays: 35,
          estimatedCost: '$60K',
          pros: [
            'Good balance of features and speed',
            'Includes data-driven insights',
            'Reasonable time to market',
            'Maintains most competitive advantages'
          ],
          cons: [
            'Still requires scope negotiation',
            'Analytics adds complexity',
            'Moderate timeline extension'
          ],
          nextActions: [
            'Prioritize analytics with MVP metrics only',
            'Use third-party analytics initially',
            'Plan social features for immediate v2',
            'Adjust timeline to 13 weeks'
          ],
          dependencies: [
            'Analytics tool selection by Week 6',
            'Integration with chosen analytics platform'
          ]
        }
      ]
    },
    {
      id: 'milestone-3',
      name: 'Beta Launch',
      status: 'upcoming',
      date: 'Week 11'
    },
    {
      id: 'milestone-4',
      name: 'Public Launch',
      status: 'upcoming',
      date: 'Week 13'
    }
  ];

  const handleSelectPath = async (pathId: string) => {
    setSelectedPath(pathId);
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-green-100 text-green-700 border-green-300';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'low': return 'bg-gray-100 text-gray-700 border-gray-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'bg-red-100 text-red-700 border-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-green-100 rounded-lg">
          <GitBranch className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <h2>Decision Tree & Dependency Mapping</h2>
          <p className="text-muted-foreground">AI-generated decision paths with risk analysis</p>
        </div>
      </div>

      {/* Project Timeline */}
      <Card className="border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <CardTitle>Project Milestone Timeline</CardTitle>
          </div>
          <CardDescription>AI monitors decision points and auto-generates paths</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-6 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-purple-500 to-gray-300" />
            
            {/* Milestones */}
            <div className="relative grid grid-cols-4 gap-4">
              {milestones.map((milestone, idx) => (
                <button
                  key={milestone.id}
                  onClick={() => setCurrentMilestone(milestone.id)}
                  className={`relative text-center ${
                    currentMilestone === milestone.id ? 'scale-105' : ''
                  }`}
                >
                  <div className={`w-12 h-12 mx-auto rounded-full border-4 flex items-center justify-center transition-all ${
                    milestone.status === 'completed' 
                      ? 'bg-green-500 border-green-500 text-white' 
                      : milestone.status === 'current'
                      ? 'bg-purple-500 border-purple-500 text-white animate-pulse'
                      : 'bg-white border-gray-300 text-gray-400'
                  }`}>
                    {milestone.status === 'completed' ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <span>{idx + 1}</span>
                    )}
                  </div>
                  <p className="text-sm mt-2">{milestone.name}</p>
                  <p className="text-xs text-muted-foreground">{milestone.date}</p>
                  {milestone.decisionMade && (
                    <Badge variant="outline" className="mt-2 text-xs">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Decided
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Decision Paths */}
      {milestones.find(m => m.id === currentMilestone)?.paths && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-blue-600" />
            <div>
              <p>
                <strong>AI Decision Point:</strong> You've reached "{milestones.find(m => m.id === currentMilestone)?.name}"
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                AI has analyzed your project and generated {milestones.find(m => m.id === currentMilestone)?.paths?.length} possible paths forward
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {milestones.find(m => m.id === currentMilestone)?.paths?.map((path, idx) => (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.15 }}
              >
                <Card className={`border-2 transition-all hover:shadow-xl ${
                  selectedPath === path.id 
                    ? 'border-purple-500 shadow-lg' 
                    : 'border-gray-200'
                }`}>
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white">
                            {idx + 1}
                          </div>
                          <div>
                            <CardTitle>{path.title}</CardTitle>
                            <CardDescription className="mt-1">{path.description}</CardDescription>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 items-end">
                        <Badge className="bg-purple-100 text-purple-700 border-purple-300">
                          {path.probability}% AI Confidence
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Key Metrics */}
                    <div className="grid grid-cols-4 gap-4 p-4 bg-secondary rounded-lg">
                      <div className="text-center">
                        <p className="text-2xl">{path.estimatedDays}</p>
                        <p className="text-xs text-muted-foreground">Days</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl">{path.estimatedCost}</p>
                        <p className="text-xs text-muted-foreground">Cost</p>
                      </div>
                      <div className="text-center">
                        <Badge className={getImpactColor(path.impact)}>
                          {path.impact.toUpperCase()}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">Impact</p>
                      </div>
                      <div className="text-center">
                        <Badge className={getRiskColor(path.risk)}>
                          {path.risk.toUpperCase()}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">Risk</p>
                      </div>
                    </div>

                    {/* Pros and Cons */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          <p className="text-sm">Pros</p>
                        </div>
                        <ul className="space-y-1.5">
                          {path.pros.map((pro, proIdx) => (
                            <li key={proIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                              <span>{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <TrendingDown className="w-4 h-4 text-red-600" />
                          <p className="text-sm">Cons</p>
                        </div>
                        <ul className="space-y-1.5">
                          {path.cons.map((con, conIdx) => (
                            <li key={conIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                              <span>{con}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Dependencies */}
                    {path.dependencies.length > 0 && (
                      <div className="space-y-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-sm">⚠️ <strong>Dependencies:</strong></p>
                        <ul className="space-y-1">
                          {path.dependencies.map((dep, depIdx) => (
                            <li key={depIdx} className="text-sm text-muted-foreground flex items-start gap-2">
                              <span className="text-yellow-600">•</span>
                              <span>{dep}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* AI Generated Next Actions */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-purple-600" />
                        <p className="text-sm">AI-Generated Next Actions</p>
                      </div>
                      <div className="space-y-2">
                        {path.nextActions.map((action, actionIdx) => (
                          <div
                            key={actionIdx}
                            className="flex items-center gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg"
                          >
                            <div className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs flex-shrink-0">
                              {actionIdx + 1}
                            </div>
                            <span className="text-sm">{action}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t">
                      <Button
                        onClick={() => handleSelectPath(path.id)}
                        className="flex-1"
                        variant={selectedPath === path.id ? 'default' : 'outline'}
                      >
                        {selectedPath === path.id ? (
                          <>
                            <CheckCircle2 className="mr-2 h-4 w-4" />
                            Selected
                          </>
                        ) : (
                          <>
                            Select This Path
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                      <Button variant="ghost">
                        Compare Paths
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {selectedPath && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="border-2 border-green-500 bg-green-50">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <CardTitle className="text-base">Ready to Proceed</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    AI will now automatically generate tasks, assign team members, and update the project timeline based on your selected path.
                  </p>
                  <Button className="w-full">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Auto-Generate Tasks & Timeline
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </motion.div>
      )}

      {/* How It Works */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="text-base">Self-Healing Project Intelligence</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <span>1</span>
            </div>
            <div>
              <p className="text-sm">AI detects decision points in your project timeline</p>
              <p className="text-xs text-muted-foreground mt-1">Analyzes project state, team capacity, and historical data</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <span>2</span>
            </div>
            <div>
              <p className="text-sm">Generates 3-5 possible paths with risk/reward analysis</p>
              <p className="text-xs text-muted-foreground mt-1">Considers dependencies, resources, and project constraints</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <span>3</span>
            </div>
            <div>
              <p className="text-sm">You select a path, AI auto-generates tasks and updates dependencies</p>
              <p className="text-xs text-muted-foreground mt-1">Self-healing: automatically adjusts when delays occur</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
