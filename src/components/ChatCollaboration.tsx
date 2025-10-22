import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Send, Sparkles, FileText, CheckSquare } from 'lucide-react';
import { motion } from 'motion/react';

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: Date;
  isUser: boolean;
}

interface ActionItem {
  text: string;
  assignee: string;
}

interface Decision {
  text: string;
}

interface AiSummary {
  summary: string;
  actionItems: ActionItem[];
  decisions: Decision[];
  keyTopics: string[];
}

export function ChatCollaboration() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'Sarah Chen',
      content: "Hey team, we need to discuss the API integration timeline. I think we should prioritize the payment gateway first.",
      timestamp: new Date(Date.now() - 3600000),
      isUser: false
    },
    {
      id: '2',
      sender: 'Mike Rodriguez',
      content: "Agreed. The payment integration is critical path. I can start on it tomorrow if we finalize the provider selection today.",
      timestamp: new Date(Date.now() - 3500000),
      isUser: false
    },
    {
      id: '3',
      sender: 'Priya Sharma',
      content: "I've evaluated Stripe and PayPal. Stripe has better developer experience and documentation. Should we go with Stripe?",
      timestamp: new Date(Date.now() - 3400000),
      isUser: false
    },
    {
      id: '4',
      sender: 'You',
      content: "Yes, let's go with Stripe. Mike, can you create a spike task to test the integration? Target completion by Friday.",
      timestamp: new Date(Date.now() - 3300000),
      isUser: true
    },
    {
      id: '5',
      sender: 'Mike Rodriguez',
      content: "Perfect, I'll create the task and start working on it. I'll need the Stripe API keys from the product team.",
      timestamp: new Date(Date.now() - 3200000),
      isUser: false
    },
    {
      id: '6',
      sender: 'Alex Kim',
      content: "I'll set up the environment variables in our staging environment today. Sarah, can you coordinate with the product team for the API keys?",
      timestamp: new Date(Date.now() - 3100000),
      isUser: false
    }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [aiSummary, setAiSummary] = useState<AiSummary | null>(null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      sender: 'You',
      content: newMessage,
      timestamp: new Date(),
      isUser: true
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const handleGenerateSummary = async () => {
    setIsGeneratingSummary(true);

    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2500));

    const summary: AiSummary = {
      summary: "Team discussed API integration priorities and decided to proceed with Stripe payment gateway integration. Mike will lead the integration work with support from Alex on environment setup. Target completion is Friday.",
      actionItems: [
        { text: "Create spike task for Stripe integration testing", assignee: "Mike Rodriguez" },
        { text: "Coordinate with product team to obtain Stripe API keys", assignee: "Sarah Chen" },
        { text: "Setup environment variables in staging environment", assignee: "Alex Kim" },
        { text: "Complete Stripe integration spike by Friday", assignee: "Mike Rodriguez" }
      ],
      decisions: [
        { text: "Selected Stripe as payment gateway provider over PayPal" },
        { text: "Payment integration is confirmed as critical path priority" }
      ],
      keyTopics: [
        "Payment Gateway Selection",
        "API Integration Timeline",
        "Environment Setup",
        "Task Assignment"
      ]
    };

    setAiSummary(summary);
    setIsGeneratingSummary(false);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      'bg-blue-500',
      'bg-purple-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-pink-500',
      'bg-indigo-500'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Team Collaboration</h2>
          <p className="text-muted-foreground">Real-time chat with AI-powered summaries</p>
        </div>
        <Button
          onClick={handleGenerateSummary}
          disabled={isGeneratingSummary}
          variant="outline"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          {isGeneratingSummary ? 'Generating...' : 'Generate AI Summary'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Section */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Project Chat - Mobile App Launch</CardTitle>
            <CardDescription>6 team members online</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Messages */}
            <div className="space-y-4 h-[500px] overflow-y-auto pr-4">
              {messages.map((message, idx) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`flex gap-3 ${message.isUser ? 'flex-row-reverse' : ''}`}
                >
                  <Avatar className={`${getAvatarColor(message.sender)} flex-shrink-0`}>
                    <AvatarFallback className="text-white">
                      {getInitials(message.sender)}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`flex-1 ${message.isUser ? 'text-right' : ''}`}>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-sm">{message.sender}</span>
                      <span className="text-xs text-muted-foreground">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div className={`inline-block p-3 rounded-lg ${
                      message.isUser 
                        ? 'bg-purple-600 text-white' 
                        : 'bg-secondary'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="flex gap-2 pt-4 border-t">
              <Input
                placeholder="Type your message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
              />
              <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* AI Summary Section */}
        <div className="space-y-6">
          {aiSummary ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <Card className="border-purple-200">
                <CardHeader className="pb-3 bg-purple-50">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    <CardTitle className="text-base">AI Meeting Summary</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-sm text-muted-foreground">{aiSummary.summary}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <CheckSquare className="w-5 h-5 text-green-600" />
                    <CardTitle className="text-base">Action Items</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {aiSummary.actionItems.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm">
                      <input type="checkbox" className="mt-1" />
                      <div className="flex-1">
                        <p>{item.text}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Assigned to: {item.assignee}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <CardTitle className="text-base">Key Decisions</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {aiSummary.decisions.map((decision, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm">
                      <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                      <p>{decision.text}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Topics Discussed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {aiSummary.keyTopics.map((topic, idx) => (
                      <Badge key={idx} variant="secondary">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Button className="w-full" variant="outline">
                <FileText className="mr-2 h-4 w-4" />
                Export Summary Report
              </Button>
            </motion.div>
          ) : (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <Sparkles className="w-12 h-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground mb-2">
                  No summary generated yet
                </p>
                <p className="text-xs text-muted-foreground">
                  Click "Generate AI Summary" to analyze the conversation and extract key insights
                </p>
              </CardContent>
            </Card>
          )}

          {/* Team Members */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Team Members</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {['Sarah Chen', 'Mike Rodriguez', 'Priya Sharma', 'Alex Kim', 'John Doe', 'Jane Smith'].map((member, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className={`${getAvatarColor(member)} w-8 h-8`}>
                      <AvatarFallback className="text-white text-xs">
                        {getInitials(member)}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${
                      idx < 4 ? 'bg-green-500' : 'bg-gray-400'
                    }`} />
                  </div>
                  <span className="text-sm">{member}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
