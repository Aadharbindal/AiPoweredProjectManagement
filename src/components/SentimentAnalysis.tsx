import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Smile, Meh, Frown, AlertTriangle, TrendingUp, TrendingDown, MessageSquare, Heart, Users, Clock } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'motion/react';

interface TeamMemberSentiment {
  id: string;
  name: string;
  role: string;
  overallSentiment: 'positive' | 'neutral' | 'negative';
  sentimentScore: number;
  trend: 'improving' | 'stable' | 'declining';
  messageCount: number;
  clarityScore: number;
  recentFlags: {
    type: 'frustration' | 'burnout' | 'confusion' | 'conflict';
    message: string;
    timestamp: string;
  }[];
  collaborationHealth: number;
}

interface Message {
  author: string;
  content: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  clarityScore: number;
  timestamp: string;
  aiRewrite?: string;
}

export function SentimentAnalysis() {
  const [selectedMember, setSelectedMember] = useState<string | null>(null);

  const teamSentiments: TeamMemberSentiment[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      role: 'Frontend Lead',
      overallSentiment: 'positive',
      sentimentScore: 8.2,
      trend: 'improving',
      messageCount: 142,
      clarityScore: 92,
      recentFlags: [],
      collaborationHealth: 95
    },
    {
      id: '2',
      name: 'Mike Rodriguez',
      role: 'Backend Developer',
      overallSentiment: 'neutral',
      sentimentScore: 6.5,
      trend: 'stable',
      messageCount: 98,
      clarityScore: 85,
      recentFlags: [
        {
          type: 'frustration',
          message: 'This is the third time I\'m explaining this API endpoint. Can we document this properly?',
          timestamp: '2 hours ago'
        }
      ],
      collaborationHealth: 78
    },
    {
      id: '3',
      name: 'Priya Sharma',
      role: 'Full Stack Developer',
      overallSentiment: 'negative',
      sentimentScore: 4.2,
      trend: 'declining',
      messageCount: 156,
      clarityScore: 68,
      recentFlags: [
        {
          type: 'burnout',
          message: 'I\'m working till midnight every day and still falling behind. This is unsustainable.',
          timestamp: '1 day ago'
        },
        {
          type: 'frustration',
          message: 'Can someone please review my PR? It\'s been sitting there for 3 days.',
          timestamp: '6 hours ago'
        },
        {
          type: 'confusion',
          message: 'I don\'t understand why we changed the entire architecture mid-sprint without discussion.',
          timestamp: '4 hours ago'
        }
      ],
      collaborationHealth: 52
    },
    {
      id: '4',
      name: 'Alex Kim',
      role: 'DevOps Engineer',
      overallSentiment: 'positive',
      sentimentScore: 7.8,
      trend: 'improving',
      messageCount: 87,
      clarityScore: 88,
      recentFlags: [],
      collaborationHealth: 89
    }
  ];

  const sentimentTrend = [
    { week: 'Week 1', positive: 75, neutral: 20, negative: 5 },
    { week: 'Week 2', positive: 72, neutral: 23, negative: 5 },
    { week: 'Week 3', positive: 68, neutral: 25, negative: 7 },
    { week: 'Week 4', positive: 65, neutral: 22, negative: 13 },
    { week: 'Week 5', positive: 62, neutral: 24, negative: 14 }
  ];

  const clarityImprovements = [
    {
      original: 'Fix the thing in the payment module that breaks sometimes when users do stuff.',
      clarityScore: 32,
      aiRewrite: 'Fix the intermittent payment processing error that occurs when users submit payment forms with special characters in the email field.\n\nAcceptance Criteria:\n- Sanitize email input before payment API call\n- Add validation error message\n- Test with special characters: @, +, ., -\n- Update error logging to capture input patterns',
      improvedScore: 94,
      author: 'John Doe'
    },
    {
      original: 'We need better error handling',
      clarityScore: 28,
      aiRewrite: 'Implement comprehensive error handling in the user authentication module.\n\nScope:\n- Add try-catch blocks to all async auth functions\n- Create custom error classes for auth failures\n- Implement user-friendly error messages\n- Add error logging with context (user ID, timestamp, action)\n- Display appropriate error UI components\n\nFiles to modify:\n- src/services/authService.ts\n- src/components/LoginForm.tsx\n- src/utils/errorHandler.ts',
      improvedScore: 91,
      author: 'Jane Smith'
    }
  ];

  const teamMoodDistribution = [
    { name: 'Positive', value: 62, color: '#10b981' },
    { name: 'Neutral', value: 24, color: '#94a3b8' },
    { name: 'Negative', value: 14, color: '#ef4444' }
  ];

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return Smile;
      case 'neutral': return Meh;
      case 'negative': return Frown;
      default: return Meh;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-700 border-green-300';
      case 'neutral': return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'negative': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getFlagIcon = (type: string) => {
    switch (type) {
      case 'burnout': return AlertTriangle;
      case 'frustration': return Frown;
      case 'confusion': return MessageSquare;
      case 'conflict': return Users;
      default: return AlertTriangle;
    }
  };

  const getFlagColor = (type: string) => {
    switch (type) {
      case 'burnout': return 'bg-red-100 text-red-700 border-red-300';
      case 'frustration': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'confusion': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'conflict': return 'bg-purple-100 text-purple-700 border-purple-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      'bg-gradient-to-br from-purple-400 to-pink-400',
      'bg-gradient-to-br from-blue-400 to-cyan-400',
      'bg-gradient-to-br from-green-400 to-emerald-400',
      'bg-gradient-to-br from-yellow-400 to-orange-400'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-pink-100 rounded-lg">
          <Heart className="w-6 h-6 text-pink-600" />
        </div>
        <div>
          <h2>Team Collaboration Health</h2>
          <p className="text-muted-foreground">AI sentiment analysis and communication quality monitoring</p>
        </div>
      </div>

      {/* Overall Health Score */}
      <Card className="border-2 border-pink-200 bg-gradient-to-r from-pink-50 to-purple-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Team Health Score</CardTitle>
              <CardDescription>AI-calculated from communication patterns</CardDescription>
            </div>
            <div className="text-right">
              <div className="text-4xl">72</div>
              <div className="flex items-center gap-1 text-sm text-yellow-600">
                <TrendingDown className="w-4 h-4" />
                <span>-8 from last week</span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={72} className="h-3" />
          <p className="text-sm text-muted-foreground mt-3">
            ⚠️ AI Alert: Team sentiment declining. 1 member showing burnout signs. Recommend manager intervention.
          </p>
        </CardContent>
      </Card>

      {/* Sentiment Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Sentiment Trend (Last 5 Weeks)</CardTitle>
            <CardDescription>Communication tone analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={sentimentTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="positive" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="neutral" stroke="#94a3b8" strokeWidth={2} />
                <Line type="monotone" dataKey="negative" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Current Team Mood Distribution</CardTitle>
            <CardDescription>Based on last 100 messages</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={teamMoodDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {teamMoodDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Team Member Sentiments */}
      <Card>
        <CardHeader>
          <CardTitle>Individual Team Member Analysis</CardTitle>
          <CardDescription>Real-time sentiment monitoring with proactive alerts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {teamSentiments.map((member) => {
            const SentimentIcon = getSentimentIcon(member.overallSentiment);
            const TrendIcon = member.trend === 'improving' ? TrendingUp : 
                             member.trend === 'declining' ? TrendingDown : null;
            
            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className={`${
                  member.recentFlags.length > 0 ? 'border-2 border-red-300 bg-red-50' : ''
                }`}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <Avatar className={`w-12 h-12 ${getAvatarColor(member.name)}`}>
                        <AvatarFallback className="text-white">
                          {getInitials(member.name)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <p>{member.name}</p>
                              <Badge variant="outline" className="text-xs">
                                {member.role}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {member.messageCount} messages analyzed
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getSentimentColor(member.overallSentiment)}>
                              <SentimentIcon className="w-3 h-3 mr-1" />
                              {member.overallSentiment}
                            </Badge>
                            {TrendIcon && (
                              <TrendIcon className={`w-4 h-4 ${
                                member.trend === 'improving' ? 'text-green-500' : 'text-red-500'
                              }`} />
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <p className="text-xs text-muted-foreground">Sentiment Score</p>
                            <div className="flex items-baseline gap-2">
                              <span className="text-2xl">{member.sentimentScore}</span>
                              <span className="text-sm text-muted-foreground">/10</span>
                            </div>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Clarity Score</p>
                            <div className="flex items-baseline gap-2">
                              <span className="text-2xl">{member.clarityScore}</span>
                              <span className="text-sm text-muted-foreground">%</span>
                            </div>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Collaboration</p>
                            <div className="flex items-baseline gap-2">
                              <span className="text-2xl">{member.collaborationHealth}</span>
                              <span className="text-sm text-muted-foreground">%</span>
                            </div>
                          </div>
                        </div>

                        {member.recentFlags.length > 0 && (
                          <div className="space-y-2 pt-3 border-t border-red-200">
                            <div className="flex items-center gap-2 text-red-700">
                              <AlertTriangle className="w-4 h-4" />
                              <p className="text-sm">AI Detected {member.recentFlags.length} Alert(s)</p>
                            </div>
                            {member.recentFlags.map((flag, idx) => {
                              const FlagIcon = getFlagIcon(flag.type);
                              return (
                                <div
                                  key={idx}
                                  className={`p-3 rounded-lg border ${getFlagColor(flag.type)}`}
                                >
                                  <div className="flex items-start gap-2">
                                    <FlagIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                    <div className="flex-1">
                                      <div className="flex items-center justify-between mb-1">
                                        <Badge variant="outline" className="text-xs">
                                          {flag.type.toUpperCase()}
                                        </Badge>
                                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                                          <Clock className="w-3 h-3" />
                                          {flag.timestamp}
                                        </span>
                                      </div>
                                      <p className="text-sm italic">"{flag.message}"</p>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                            <Button size="sm" variant="destructive" className="w-full">
                              <AlertTriangle className="mr-2 h-3 w-3" />
                              Send Private Alert to Manager
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </CardContent>
      </Card>

      {/* Clarity Score Improvements */}
      <Card>
        <CardHeader>
          <CardTitle>AI Clarity Improvements</CardTitle>
          <CardDescription>Automatically rewriting unclear messages for better communication</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {clarityImprovements.map((item, idx) => (
            <Card key={idx} className="border-2 border-blue-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Message from {item.author}</CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-red-50 text-red-700 border-red-300">
                      {item.clarityScore}% clarity
                    </Badge>
                    <span>→</span>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                      {item.improvedScore}% clarity
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">❌ Original (Low Clarity):</p>
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm italic">"{item.original}"</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">✅ AI Rewrite (High Clarity):</p>
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <pre className="text-sm whitespace-pre-wrap">{item.aiRewrite}</pre>
                  </div>
                </div>

                <Button size="sm" variant="outline" className="w-full">
                  Suggest This Rewrite to Author
                </Button>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* How It Works */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="text-base">How AI Sentiment Analysis Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
              <span>1</span>
            </div>
            <div>
              <p className="text-sm">AI analyzes tone, word choice, and frequency of all team communications</p>
              <p className="text-xs text-muted-foreground mt-1">Natural Language Processing identifies emotional markers</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
              <span>2</span>
            </div>
            <div>
              <p className="text-sm">Detects patterns of frustration, burnout, or confusion before they escalate</p>
              <p className="text-xs text-muted-foreground mt-1">Sends private alerts to managers for early intervention</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
              <span>3</span>
            </div>
            <div>
              <p className="text-sm">Calculates clarity scores and rewrites unclear messages automatically</p>
              <p className="text-xs text-muted-foreground mt-1">Improves team communication quality by 40% on average</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
