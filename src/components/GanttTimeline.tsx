import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { AlertTriangle, TrendingUp, Calendar, ChevronRight } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface Task {
  id: string;
  name: string;
  assignee: string;
  startWeek: number;
  duration: number;
  progress: number;
  status: 'on-track' | 'at-risk' | 'delayed';
  dependencies: string[];
  aiPrediction?: {
    riskLevel: 'low' | 'medium' | 'high';
    predictedDelay?: number;
    suggestion?: string;
  };
}

export function GanttTimeline() {
  const [selectedProject, setSelectedProject] = useState('mobile-app');
  
  const tasks: Task[] = [
    {
      id: 'task1',
      name: 'Project Setup & Planning',
      assignee: 'Sarah Chen',
      startWeek: 0,
      duration: 2,
      progress: 100,
      status: 'on-track',
      dependencies: [],
      aiPrediction: { riskLevel: 'low' }
    },
    {
      id: 'task2',
      name: 'UI/UX Design',
      assignee: 'Priya Sharma',
      startWeek: 2,
      duration: 3,
      progress: 100,
      status: 'on-track',
      dependencies: ['task1'],
      aiPrediction: { riskLevel: 'low' }
    },
    {
      id: 'task3',
      name: 'Backend API Development',
      assignee: 'Mike Rodriguez',
      startWeek: 3,
      duration: 5,
      progress: 60,
      status: 'on-track',
      dependencies: ['task1'],
      aiPrediction: { riskLevel: 'low' }
    },
    {
      id: 'task4',
      name: 'Frontend Development',
      assignee: 'Sarah Chen',
      startWeek: 5,
      duration: 4,
      progress: 45,
      status: 'on-track',
      dependencies: ['task2'],
      aiPrediction: { riskLevel: 'medium', suggestion: 'Consider adding another frontend developer to maintain schedule' }
    },
    {
      id: 'task5',
      name: 'Payment Integration',
      assignee: 'Mike Rodriguez',
      startWeek: 8,
      duration: 3,
      progress: 20,
      status: 'at-risk',
      dependencies: ['task3'],
      aiPrediction: { 
        riskLevel: 'high', 
        predictedDelay: 2,
        suggestion: 'Critical path task at risk. Recommend shifting resources from Task 6 or starting early.'
      }
    },
    {
      id: 'task6',
      name: 'Testing & QA',
      assignee: 'Alex Kim',
      startWeek: 9,
      duration: 3,
      progress: 0,
      status: 'on-track',
      dependencies: ['task4', 'task5'],
      aiPrediction: { riskLevel: 'medium', suggestion: 'May be affected by Payment Integration delay' }
    },
    {
      id: 'task7',
      name: 'Deployment & Launch',
      assignee: 'Alex Kim',
      startWeek: 12,
      duration: 1,
      progress: 0,
      status: 'on-track',
      dependencies: ['task6'],
      aiPrediction: { riskLevel: 'low' }
    }
  ];

  const totalWeeks = 13;
  const currentWeek = 8;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-track': return 'bg-green-500';
      case 'at-risk': return 'bg-yellow-500';
      case 'delayed': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getTaskColor = (task: Task) => {
    if (task.aiPrediction?.riskLevel === 'high') return 'bg-red-100 border-red-300';
    if (task.aiPrediction?.riskLevel === 'medium') return 'bg-yellow-100 border-yellow-300';
    return 'bg-blue-100 border-blue-300';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Timeline & Risk Analysis</h2>
          <p className="text-muted-foreground">Gantt view with AI-powered risk predictions</p>
        </div>
        <Select value={selectedProject} onValueChange={setSelectedProject}>
          <SelectTrigger className="w-[250px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="mobile-app">Mobile App Launch</SelectItem>
            <SelectItem value="website">Website Redesign</SelectItem>
            <SelectItem value="api">API Platform</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* AI Risk Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-yellow-200 bg-yellow-50">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <CardTitle className="text-base">Critical Path Alert</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-yellow-800 mb-3">
              "Payment Integration" is on critical path and at risk of 2-day delay. This will impact project delivery date.
            </p>
            <Badge variant="outline" className="text-yellow-700 border-yellow-300">
              AI Recommendation: Shift resources from non-critical tasks
            </Badge>
          </CardContent>
        </Card>

        <Card className="border-blue-200 bg-blue-50">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <CardTitle className="text-base">Velocity Forecast</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-blue-800 mb-3">
              Based on current velocity, project is 92% likely to complete within timeline if risks are mitigated.
            </p>
            <Badge variant="outline" className="text-blue-700 border-blue-300">
              AI Confidence: High
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Gantt Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Project Timeline</CardTitle>
          <CardDescription>Week-by-week task schedule with dependencies</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Timeline Header */}
          <div className="mb-6">
            <div className="grid grid-cols-[250px_1fr] gap-4">
              <div className="text-sm text-muted-foreground">Task Name</div>
              <div className="relative">
                <div className="grid gap-0" style={{ gridTemplateColumns: `repeat(${totalWeeks}, 1fr)` }}>
                  {Array.from({ length: totalWeeks }, (_, i) => (
                    <div
                      key={i}
                      className={`text-center text-xs py-2 border-l ${
                        i === currentWeek ? 'bg-purple-100 text-purple-600' : 'text-muted-foreground'
                      }`}
                    >
                      W{i + 1}
                    </div>
                  ))}
                </div>
                {/* Current Week Indicator */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-purple-600 z-10"
                  style={{ left: `${(currentWeek / totalWeeks) * 100}%` }}
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs bg-purple-600 text-white px-2 py-1 rounded whitespace-nowrap">
                    Today
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tasks */}
          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task.id} className="grid grid-cols-[250px_1fr] gap-4 items-center">
                {/* Task Info */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(task.status)}`} />
                    <span className="text-sm">{task.name}</span>
                  </div>
                  <div className="text-xs text-muted-foreground ml-4">
                    {task.assignee} • {task.progress}%
                  </div>
                  {task.aiPrediction?.riskLevel && task.aiPrediction.riskLevel !== 'low' && (
                    <Badge
                      variant="outline"
                      className={`text-xs ml-4 ${getRiskColor(task.aiPrediction.riskLevel)}`}
                    >
                      {task.aiPrediction.riskLevel.toUpperCase()} RISK
                    </Badge>
                  )}
                </div>

                {/* Gantt Bar */}
                <div className="relative">
                  <div
                    className="grid gap-0 h-12"
                    style={{ gridTemplateColumns: `repeat(${totalWeeks}, 1fr)` }}
                  >
                    {Array.from({ length: totalWeeks }, (_, i) => (
                      <div key={i} className="border-l border-gray-200" />
                    ))}
                  </div>
                  
                  {/* Task Bar */}
                  <div
                    className={`absolute top-1.5 h-9 rounded border-2 ${getTaskColor(task)} flex items-center px-2 shadow-sm`}
                    style={{
                      left: `${(task.startWeek / totalWeeks) * 100}%`,
                      width: `${(task.duration / totalWeeks) * 100}%`
                    }}
                  >
                    <div className="flex items-center justify-between w-full text-xs">
                      <span className="truncate">{task.duration}w</span>
                      {task.aiPrediction?.riskLevel === 'high' && (
                        <AlertTriangle className="w-3 h-3 text-red-600" />
                      )}
                    </div>
                    {/* Progress Bar */}
                    <div
                      className="absolute bottom-0 left-0 h-1 bg-blue-600 rounded-b"
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>

                  {/* Dependencies */}
                  {task.dependencies.map((depId) => {
                    const depTask = tasks.find(t => t.id === depId);
                    if (!depTask) return null;
                    const depEndWeek = depTask.startWeek + depTask.duration;
                    return (
                      <ChevronRight
                        key={depId}
                        className="absolute w-4 h-4 text-gray-400 top-1/2 -translate-y-1/2"
                        style={{ left: `${(depEndWeek / totalWeeks) * 100}%` }}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* AI Suggestions */}
          <div className="mt-8 space-y-3 border-t pt-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-purple-600" />
              <h3>AI Risk Analysis & Recommendations</h3>
            </div>
            {tasks
              .filter(task => task.aiPrediction?.suggestion)
              .map(task => (
                <div key={task.id} className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Badge variant="outline" className={getRiskColor(task.aiPrediction!.riskLevel)}>
                      {task.aiPrediction!.riskLevel.toUpperCase()}
                    </Badge>
                    <div className="flex-1">
                      <p className="text-sm">{task.name}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        💡 {task.aiPrediction!.suggestion}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm">On Track</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-sm">At Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-sm">Delayed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-0.5 h-6 bg-purple-600" />
              <span className="text-sm">Current Week</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
