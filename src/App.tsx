import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { ProjectPlanning } from './components/ProjectPlanning';
import { TaskBoard } from './components/TaskBoard';
import { GanttTimeline } from './components/GanttTimeline';
import { ChatCollaboration } from './components/ChatCollaboration';
import { TeamView } from './components/TeamView';
import { AIHeartbeat } from './components/AIHeartbeat';
import { Button } from './components/ui/button';
import { 
  LayoutDashboard, 
  Sparkles, 
  CheckSquare, 
  Calendar, 
  MessageSquare, 
  Users,
  Menu,
  X,
  Brain
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type View = 'dashboard' | 'planning' | 'tasks' | 'timeline' | 'chat' | 'team';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAIAccelerated, setIsAIAccelerated] = useState(false);

  const handleViewChange = (view: View) => {
    setCurrentView(view);
    
    // Accelerate AI heartbeat for planning and chat views
    if (view === 'planning' || view === 'chat') {
      setIsAIAccelerated(true);
      setTimeout(() => setIsAIAccelerated(false), 2000);
    }
  };

  const navigation = [
    { id: 'dashboard' as View, name: 'Dashboard', icon: LayoutDashboard },
    { id: 'planning' as View, name: 'AI Planning', icon: Sparkles },
    { id: 'tasks' as View, name: 'Task Board', icon: CheckSquare },
    { id: 'timeline' as View, name: 'Timeline', icon: Calendar },
    { id: 'chat' as View, name: 'Collaboration', icon: MessageSquare },
    { id: 'team' as View, name: 'Team', icon: Users }
  ];

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />;
      case 'planning':
        return <ProjectPlanning />;
      case 'tasks':
        return <TaskBoard />;
      case 'timeline':
        return <GanttTimeline />;
      case 'chat':
        return <ChatCollaboration />;
      case 'team':
        return <TeamView />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-[280px] border-r bg-card flex flex-col fixed lg:relative h-full z-50"
          >
            {/* Logo */}
            <div className="p-6 border-b">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl">Team Catalyst</h1>
                  <p className="text-xs text-muted-foreground">AI-Powered PM</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => handleViewChange(item.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all relative overflow-hidden group ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {/* Gradient hover background */}
                    {!isActive && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100"
                        initial={false}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                    
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <Icon className="w-5 h-5 relative z-10" />
                    </motion.div>
                    <span className="relative z-10">{item.name}</span>
                    {item.id === 'planning' && (
                      <Sparkles className="w-4 h-4 ml-auto relative z-10" />
                    )}
                  </motion.button>
                );
              })}
            </nav>

            {/* AI Status - The Heartbeat */}
            <div className="p-4 border-t">
              <AIHeartbeat isAccelerated={isAIAccelerated} />
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden absolute top-4 right-4 p-2 hover:bg-secondary rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="border-b bg-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {!isSidebarOpen && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
            )}
            <div>
              <h2 className="text-sm text-muted-foreground">
                {navigation.find(n => n.id === currentView)?.name}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-purple-50 border border-purple-200 rounded-full">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-purple-700">AI-Powered Platform</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-sm">
              PM
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderView()}
          </motion.div>
        </main>
      </div>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
