import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { RiskRingChart } from './RiskRingChart';
import { AnimatedLineChart } from './AnimatedLineChart';
import { ContextualButton } from './ContextualButton';
import { AlertTriangle, TrendingUp, Users, Clock, Zap, Target, Brain } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';

interface DashboardProps {
  onNavigate: (view: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const [aiInsights] = useState([
    {
      id: 1,
      type: 'risk',
      severity: 'high' as const,
      message: 'Critical path task "API Integration" is at risk of 2-day delay. Recommend shifting Sarah from Task B.',
      project: 'Mobile App Launch',
      action: 'Reassign Resources',
      aiExplanation: 'AI will analyze team availability and draft new task assignments to Sarah Chen, moving non-critical tasks to other team members.'
    },
    {
      id: 2,
      type: 'opportunity',
      severity: 'medium' as const,
      message: 'Team velocity increased 15% this sprint. Consider advancing "Phase 2" timeline by 3 days.',
      project: 'Mobile App Launch',
      action: 'Adjust Timeline',
      aiExplanation: 'AI will recalculate all dependencies and propose a new timeline with advanced milestones while maintaining quality standards.'
    },
    {
      id: 3,
      type: 'suggestion',
      severity: 'low' as const,
      message: 'Backend team has 20% capacity available. AI suggests adding 2 technical debt tasks.',
      project: 'All Projects',
      action: 'View Suggestions',
      aiExplanation: 'AI will prioritize technical debt items from the backlog based on impact analysis and team expertise.'
    }
  ]);

  const projectStats = [
    { name: 'Mobile App', completion: 67, status: 'On Track', tasks: 24, daysLeft: 45 },
    { name: 'Website Redesign', completion: 89, status: 'At Risk', tasks: 12, daysLeft: 8 },
    { name: 'API Platform', completion: 34, status: 'On Track', tasks: 31, daysLeft: 62 }
  ];

  const teamCapacity = [
    { name: 'Sarah Chen', role: 'Frontend', capacity: 85, focusScore: 7.5, tasks: 5 },
    { name: 'Mike Rodriguez', role: 'Backend', capacity: 60, focusScore: 8.2, tasks: 4 },
    { name: 'Priya Sharma', role: 'Design', capacity: 95, focusScore: 6.8, tasks: 6 },
    { name: 'Alex Kim', role: 'DevOps', capacity: 40, focusScore: 9.1, tasks: 3 }
  ];

  const velocityData = [
    { week: 'Week 1', planned: 45, completed: 42 },
    { week: 'Week 2', planned: 50, completed: 48 },
    { week: 'Week 3', planned: 48, completed: 52 },
    { week: 'Week 4', planned: 55, completed: 58 }
  ];

  const taskDistribution = [
    { name: 'In Progress', value: 18, color: '#3b82f6' },
    { name: 'To Do', value: 25, color: '#94a3b8' },
    { name: 'Completed', value: 42, color: '#10b981' },
    { name: 'Blocked', value: 3, color: '#ef4444' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'On Track': return 'bg-green-500';
      case 'At Risk': return 'bg-yellow-500';
      case 'Delayed': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* AI Insights Section */}
      <div className="flex items-center gap-3 mb-4">
        <motion.div
          className="p-2 bg-purple-100 rounded-lg"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Brain className="w-6 h-6 text-purple-600" />
        </motion.div>
        <div>
          <h2>AI-Powered Insights</h2>
          <p className="text-muted-foreground">Proactive recommendations and risk analysis</p>
        </div>
      </div>

      <div className="grid gap-4">
        {aiInsights.map((insight, idx) => (
          <motion.div
            key={insight.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ 
              scale: 1.01,
              boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)'
            }}
          >
            <Card className="border-l-4 border-l-purple-500 relative overflow-hidden">
              {/* Chromatic aberration flash for high risk */}
              {insight.severity === 'high' && (
                <motion.div
                  className="absolute inset-0 bg-red-500"
                  initial={{ opacity: 0.3 }}
                  animate={{ opacity: [0.3, 0, 0.1, 0] }}
                  transition={{ duration: 0.6, times: [0, 0.3, 0.6, 1] }}
                  style={{ mixBlendMode: 'multiply' }}
                />
              )}
              
              {/* Persistent pulse for high risk */}
              {insight.severity === 'high' && (
                <motion.div
                  className="absolute inset-0 bg-red-500/5"
                  animate={{ opacity: [0.05, 0.15, 0.05] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <RiskRingChart severity={insight.severity} size={60} />
                    <div>
                      <div className="flex items-center gap-2">
                        <AlertTriangle className={`w-4 h-4 ${
                          insight.severity === 'high' ? 'text-red-500' : 
                          insight.severity === 'medium' ? 'text-yellow-500' : 
                          'text-blue-500'
                        }`} />
                        <CardTitle className="text-base">{insight.project}</CardTitle>
                      </div>
                      <CardDescription className="mt-1">{insight.message}</CardDescription>
                    </div>
                  </div>
                  <ContextualButton
                    label={insight.action}
                    aiExplanation={insight.aiExplanation}
                  />
                </div>
              </CardHeader>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
        {[
          { icon: Target, label: 'Active Projects', value: '3', sub: '+1 this month', color: 'text-purple-600' },
          { icon: Zap, label: 'Team Velocity', value: '58', sub: '+15% ↑', color: 'text-blue-600' },
          { icon: Clock, label: 'Tasks This Week', value: '24', sub: 'of 30', color: 'text-green-600' },
          { icon: Users, label: 'Team Capacity', value: '70%', sub: 'High load', color: 'text-yellow-600' }
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ 
              y: -4,
              boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'
            }}
          >
            <Card className="transition-all">
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <stat.icon className="w-4 h-4" />
                  {stat.label}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <motion.span
                    className={`text-3xl ${stat.color}`}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 + 0.3, type: "spring" }}
                  >
                    {stat.value}
                  </motion.span>
                  <span className="text-sm text-muted-foreground">{stat.sub}</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.01 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Team Velocity Trend</CardTitle>
              <CardDescription>AI predicts +12% increase next sprint</CardDescription>
            </CardHeader>
            <CardContent>
              <AnimatedLineChart
                data={velocityData}
                dataKey1="planned"
                dataKey2="completed"
                xAxisKey="week"
              />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.01 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Task Distribution</CardTitle>
              <CardDescription>Across all active projects</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={taskDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    animationDuration={1500}
                  >
                    {taskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Projects Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Active Projects</CardTitle>
            <CardDescription>Real-time progress tracking with AI risk analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {projectStats.map((project, idx) => (
              <motion.div
                key={idx}
                className="space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + idx * 0.1 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <motion.div
                      className={`w-2 h-2 rounded-full ${getStatusColor(project.status)}`}
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span>{project.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {project.tasks} tasks
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{project.daysLeft} days left</span>
                    <span>{project.completion}%</span>
                  </div>
                </div>
                <Progress value={project.completion} className="h-2" />
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Team Capacity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Team Capacity & Focus Scores</CardTitle>
            <CardDescription>AI-calculated workload and performance metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {teamCapacity.map((member, idx) => (
              <motion.div
                key={idx}
                className="space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 + idx * 0.1 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div>{member.name}</div>
                      <div className="text-sm text-muted-foreground">{member.role} • {member.tasks} active tasks</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Focus Score</div>
                      <div className="flex items-center gap-1">
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.2 + idx * 0.1 }}
                        >
                          {member.focusScore}/10
                        </motion.span>
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      </div>
                    </div>
                    <div className="text-right min-w-[80px]">
                      <div className="text-sm text-muted-foreground">Capacity</div>
                      <motion.div
                        className={member.capacity > 80 ? 'text-red-500' : member.capacity > 60 ? 'text-yellow-500' : 'text-green-500'}
                        animate={member.capacity > 80 ? { opacity: [1, 0.7, 1] } : {}}
                        transition={member.capacity > 80 ? { duration: 1.5, repeat: Infinity } : {}}
                      >
                        {member.capacity}%
                      </motion.div>
                    </div>
                  </div>
                </div>
                <Progress value={member.capacity} className="h-1.5" />
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
