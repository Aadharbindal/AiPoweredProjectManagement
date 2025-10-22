import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus, Sparkles, Clock, User, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface Task {
  id: string;
  title: string;
  description: string;
  assignee: string;
  priority: 'low' | 'medium' | 'high';
  estimate: string;
  tags: string[];
  status: 'todo' | 'in-progress' | 'review' | 'done';
  aiEnhanced?: boolean;
}

export function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Implement user authentication',
      description: 'Build JWT-based authentication system with email/password and social login options. Include password reset functionality.',
      assignee: 'Sarah Chen',
      priority: 'high',
      estimate: '5 days',
      tags: ['Backend', 'Security'],
      status: 'in-progress',
      aiEnhanced: true
    },
    {
      id: '2',
      title: 'Design product catalog UI',
      description: 'Create responsive grid layout for product cards with filters, search, and sorting capabilities.',
      assignee: 'Mike Rodriguez',
      priority: 'medium',
      estimate: '3 days',
      tags: ['Frontend', 'Design'],
      status: 'in-progress',
      aiEnhanced: true
    },
    {
      id: '3',
      title: 'Setup CI/CD pipeline',
      description: 'Configure automated testing and deployment using GitHub Actions with staging and production environments.',
      assignee: 'Alex Kim',
      priority: 'high',
      estimate: '2 days',
      tags: ['DevOps'],
      status: 'review',
      aiEnhanced: true
    },
    {
      id: '4',
      title: 'API documentation',
      description: 'Document all REST endpoints using OpenAPI/Swagger specification',
      assignee: 'Priya Sharma',
      priority: 'low',
      estimate: '2 days',
      tags: ['Documentation'],
      status: 'todo'
    }
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isAiRefining, setIsAiRefining] = useState(false);
  const [refinedTask, setRefinedTask] = useState<Partial<Task> | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAiRefine = async () => {
    if (!newTaskTitle.trim()) return;
    
    setIsAiRefining(true);
    
    // Simulate AI refinement
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate AI-enhanced task details
    const aiRefinement: Partial<Task> = {
      title: newTaskTitle,
      description: `Complete implementation of "${newTaskTitle}" feature. This includes:\n\n✓ Acceptance Criteria:\n- User can successfully complete the action\n- Edge cases are handled gracefully\n- Unit tests achieve >80% coverage\n- Performance benchmarks are met\n\n✓ Technical Considerations:\n- Follow existing code patterns\n- Update documentation\n- Review security implications`,
      assignee: 'Sarah Chen', // AI suggests based on skills
      priority: 'medium',
      estimate: '3 days',
      tags: ['Frontend', 'Feature'],
      status: 'todo',
      aiEnhanced: true
    };
    
    setRefinedTask(aiRefinement);
    setIsAiRefining(false);
  };

  const handleCreateTask = () => {
    if (refinedTask) {
      const newTask: Task = {
        id: Date.now().toString(),
        ...refinedTask as Task
      };
      setTasks([...tasks, newTask]);
      setNewTaskTitle('');
      setRefinedTask(null);
      setIsDialogOpen(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo': return 'bg-gray-100 border-gray-300';
      case 'in-progress': return 'bg-blue-50 border-blue-300';
      case 'review': return 'bg-yellow-50 border-yellow-300';
      case 'done': return 'bg-green-50 border-green-300';
      default: return 'bg-gray-100 border-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  const columns = [
    { id: 'todo', title: 'To Do', icon: AlertCircle },
    { id: 'in-progress', title: 'In Progress', icon: Loader2 },
    { id: 'review', title: 'Review', icon: Clock },
    { id: 'done', title: 'Done', icon: CheckCircle2 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Task Board</h2>
          <p className="text-muted-foreground">AI-powered task management with smart assignments</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Task</DialogTitle>
              <DialogDescription>
                Enter a brief description and let AI enhance it with details
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Task Title</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="e.g., Fix login page bug"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !isAiRefining) {
                        handleAiRefine();
                      }
                    }}
                  />
                  <Button 
                    onClick={handleAiRefine} 
                    disabled={!newTaskTitle.trim() || isAiRefining}
                    variant="secondary"
                  >
                    {isAiRefining ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {refinedTask && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 p-4 border-2 border-purple-200 rounded-lg bg-purple-50"
                >
                  <div className="flex items-center gap-2 text-sm text-purple-600">
                    <Sparkles className="w-4 h-4" />
                    <span>AI-Enhanced Task Details</span>
                  </div>

                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      value={refinedTask.description}
                      onChange={(e) => setRefinedTask({ ...refinedTask, description: e.target.value })}
                      className="min-h-[200px] bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Suggested Assignee</Label>
                      <Select
                        value={refinedTask.assignee}
                        onValueChange={(value) => setRefinedTask({ ...refinedTask, assignee: value })}
                      >
                        <SelectTrigger className="bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Sarah Chen">Sarah Chen (Frontend Expert)</SelectItem>
                          <SelectItem value="Mike Rodriguez">Mike Rodriguez (Backend Lead)</SelectItem>
                          <SelectItem value="Priya Sharma">Priya Sharma (Full Stack)</SelectItem>
                          <SelectItem value="Alex Kim">Alex Kim (DevOps)</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground">
                        ✨ AI selected based on skills & capacity
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label>Priority</Label>
                      <Select
                        value={refinedTask.priority}
                        onValueChange={(value: any) => setRefinedTask({ ...refinedTask, priority: value })}
                      >
                        <SelectTrigger className="bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Time Estimate</Label>
                      <Input
                        value={refinedTask.estimate}
                        onChange={(e) => setRefinedTask({ ...refinedTask, estimate: e.target.value })}
                        className="bg-white"
                      />
                      <p className="text-xs text-muted-foreground">
                        ✨ AI estimated from similar tasks
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label>Tags</Label>
                      <div className="flex flex-wrap gap-1">
                        {refinedTask.tags?.map((tag, idx) => (
                          <Badge key={idx} variant="secondary">{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button onClick={handleCreateTask} className="flex-1">
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Create Task
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setRefinedTask(null)}
                    >
                      Reset
                    </Button>
                  </div>
                </motion.div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {columns.map((column) => {
          const columnTasks = tasks.filter(task => task.status === column.id);
          const Icon = column.icon;
          
          return (
            <div key={column.id} className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  <span>{column.title}</span>
                </div>
                <Badge variant="outline">{columnTasks.length}</Badge>
              </div>

              <div className="space-y-3 min-h-[400px]">
                {columnTasks.map((task) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`p-4 border-2 rounded-lg ${getStatusColor(task.status)} cursor-pointer hover:shadow-md transition-shadow`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <p className="flex-1">{task.title}</p>
                        {task.aiEnhanced && (
                          <Sparkles className="w-4 h-4 text-purple-600 flex-shrink-0" />
                        )}
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {task.description}
                      </p>

                      <div className="flex flex-wrap gap-1">
                        {task.tags.map((tag, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <User className="w-3 h-3" />
                          <span className="text-xs">{task.assignee.split(' ')[0]}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span className="text-xs">{task.estimate}</span>
                          </div>
                          <Badge variant={getPriorityColor(task.priority)} className="text-xs">
                            {task.priority}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
