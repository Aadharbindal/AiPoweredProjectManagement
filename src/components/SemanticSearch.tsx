import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Search, Sparkles, FileCode, FileText, MessageSquare, Clock, Database, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface SearchResult {
  type: 'code' | 'document' | 'discussion';
  title: string;
  content: string;
  relevanceScore: number;
  project: string;
  timestamp: string;
  tags: string[];
  context?: string;
}

export function SemanticSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [vectorStats, setVectorStats] = useState({
    indexedProjects: 12,
    codeSnippets: 1847,
    documents: 234,
    discussions: 892,
    lastIndexed: '2 minutes ago'
  });

  const exampleQueries = [
    "Implement Stripe payment integration",
    "Fix authentication timeout issue",
    "Optimize database query performance",
    "Setup CI/CD pipeline with Docker"
  ];

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setIsSearching(true);

    // Simulate vector search
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock semantic search results
    const results: SearchResult[] = [
      {
        type: 'code',
        title: 'Stripe Payment Integration - Mobile App Project',
        content: `// Payment service implementation
const createPaymentIntent = async (amount, currency) => {
  const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
  
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // Convert to cents
      currency: currency,
      automatic_payment_methods: { enabled: true }
    });
    
    return paymentIntent;
  } catch (error) {
    logger.error('Payment intent creation failed', error);
    throw new PaymentError(error.message);
  }
};`,
        relevanceScore: 0.94,
        project: 'Mobile App Launch',
        timestamp: '3 weeks ago',
        tags: ['Payment', 'Stripe', 'API', 'Backend'],
        context: 'This code was used successfully in production for 6 months with 10K+ transactions'
      },
      {
        type: 'document',
        title: 'Stripe Integration Best Practices.pdf',
        content: 'Critical considerations for Stripe integration:\n\n1. Always validate webhook signatures\n2. Use idempotency keys for all requests\n3. Implement proper error handling for card declines\n4. Store customer IDs for recurring payments\n5. Test with Stripe test mode cards before production\n\nSecurity Notes:\n- Never expose secret keys in client-side code\n- Use environment variables for API keys\n- Implement rate limiting on payment endpoints',
        relevanceScore: 0.89,
        project: 'Documentation Hub',
        timestamp: '2 months ago',
        tags: ['Documentation', 'Stripe', 'Security', 'Best Practices']
      },
      {
        type: 'discussion',
        title: 'Payment Gateway Selection Discussion',
        content: 'Sarah Chen: We evaluated Stripe, PayPal, and Razorpay. Stripe has the best developer experience and documentation.\n\nMike Rodriguez: Agreed. Stripe also has better webhook reliability and their error messages are more actionable.\n\nDecision: Go with Stripe for payment processing. Start integration next sprint.',
        relevanceScore: 0.82,
        project: 'Mobile App Launch',
        timestamp: '1 month ago',
        tags: ['Discussion', 'Decision', 'Payment', 'Architecture']
      },
      {
        type: 'code',
        title: 'Payment Error Handling Utility',
        content: `// Centralized payment error handler
class PaymentError extends Error {
  constructor(message, code, decline_code) {
    super(message);
    this.code = code;
    this.decline_code = decline_code;
  }
  
  getUserMessage() {
    const messages = {
      'card_declined': 'Your card was declined. Please try another payment method.',
      'insufficient_funds': 'Insufficient funds. Please use a different card.',
      'expired_card': 'Your card has expired. Please update your payment method.'
    };
    return messages[this.decline_code] || 'Payment processing failed. Please try again.';
  }
}`,
        relevanceScore: 0.78,
        project: 'E-commerce Platform',
        timestamp: '5 months ago',
        tags: ['Error Handling', 'Payment', 'Utility']
      }
    ];

    setSearchResults(results);
    setIsSearching(false);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'code': return FileCode;
      case 'document': return FileText;
      case 'discussion': return MessageSquare;
      default: return FileCode;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'code': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'document': return 'bg-green-100 text-green-700 border-green-300';
      case 'discussion': return 'bg-purple-100 text-purple-700 border-purple-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Database className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2>Semantic Knowledge Search</h2>
          <p className="text-muted-foreground">Vector-powered search across code, docs, and discussions</p>
        </div>
      </div>

      {/* Vector DB Stats */}
      <Card className="border-2 border-blue-200 bg-blue-50">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <CardTitle className="text-base">Vector Database Status</CardTitle>
            </div>
            <Badge variant="outline" className="bg-green-100 text-green-700 border-green-300">
              Active
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center">
              <p className="text-2xl text-blue-600">{vectorStats.indexedProjects}</p>
              <p className="text-xs text-muted-foreground">Projects Indexed</p>
            </div>
            <div className="text-center">
              <p className="text-2xl text-blue-600">{vectorStats.codeSnippets}</p>
              <p className="text-xs text-muted-foreground">Code Snippets</p>
            </div>
            <div className="text-center">
              <p className="text-2xl text-blue-600">{vectorStats.documents}</p>
              <p className="text-xs text-muted-foreground">Documents</p>
            </div>
            <div className="text-center">
              <p className="text-2xl text-blue-600">{vectorStats.discussions}</p>
              <p className="text-xs text-muted-foreground">Discussions</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-sm">
                <Clock className="w-3 h-3" />
                <span>{vectorStats.lastIndexed}</span>
              </div>
              <p className="text-xs text-muted-foreground">Last Indexed</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search Bar */}
      <Card>
        <CardHeader>
          <CardTitle>Search Knowledge Base</CardTitle>
          <CardDescription>
            Ask anything - AI will find semantically similar code, docs, and discussions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="e.g., How to implement Stripe payment integration?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !isSearching && searchQuery.trim()) {
                    handleSearch(searchQuery);
                  }
                }}
                className="pl-10"
              />
            </div>
            <Button 
              onClick={() => handleSearch(searchQuery)}
              disabled={!searchQuery.trim() || isSearching}
            >
              {isSearching ? (
                <>
                  <Sparkles className="mr-2 h-4 w-4 animate-pulse" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Search
                </>
              )}
            </Button>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Try these examples:</p>
            <div className="flex flex-wrap gap-2">
              {exampleQueries.map((example, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSearch(example)}
                  className="text-sm px-3 py-1.5 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3>Search Results</h3>
            <Badge variant="outline">
              {searchResults.length} results found
            </Badge>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList>
              <TabsTrigger value="all">
                All ({searchResults.length})
              </TabsTrigger>
              <TabsTrigger value="code">
                <FileCode className="w-4 h-4 mr-2" />
                Code ({searchResults.filter(r => r.type === 'code').length})
              </TabsTrigger>
              <TabsTrigger value="document">
                <FileText className="w-4 h-4 mr-2" />
                Docs ({searchResults.filter(r => r.type === 'document').length})
              </TabsTrigger>
              <TabsTrigger value="discussion">
                <MessageSquare className="w-4 h-4 mr-2" />
                Discussions ({searchResults.filter(r => r.type === 'discussion').length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4 mt-4">
              {searchResults.map((result, idx) => {
                const Icon = getTypeIcon(result.type);
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3 flex-1">
                            <div className={`p-2 rounded-lg border ${getTypeColor(result.type)}`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                              <CardTitle className="text-base">{result.title}</CardTitle>
                              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                <span>{result.project}</span>
                                <span>•</span>
                                <span>{result.timestamp}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-300">
                              {Math.round(result.relevanceScore * 100)}% match
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className={`p-4 rounded-lg border ${
                          result.type === 'code' 
                            ? 'bg-gray-900 text-green-400 font-mono text-sm' 
                            : 'bg-secondary'
                        }`}>
                          <pre className="whitespace-pre-wrap break-words text-sm">
                            {result.content}
                          </pre>
                        </div>

                        {result.context && (
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                            <p className="text-sm text-blue-800">
                              💡 <strong>Context:</strong> {result.context}
                            </p>
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-2 border-t">
                          <div className="flex flex-wrap gap-1">
                            {result.tags.map((tag, tagIdx) => (
                              <Badge key={tagIdx} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <Button variant="ghost" size="sm">
                            Use in Task
                            <ArrowRight className="ml-2 h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </TabsContent>

            {['code', 'document', 'discussion'].map(type => (
              <TabsContent key={type} value={type} className="space-y-4 mt-4">
                {searchResults
                  .filter(r => r.type === type)
                  .map((result, idx) => {
                    const Icon = getTypeIcon(result.type);
                    return (
                      <Card key={idx} className="hover:shadow-lg transition-shadow">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1">
                              <div className={`p-2 rounded-lg border ${getTypeColor(result.type)}`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <div className="flex-1">
                                <CardTitle className="text-base">{result.title}</CardTitle>
                                <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                  <span>{result.project}</span>
                                  <span>•</span>
                                  <span>{result.timestamp}</span>
                                </div>
                              </div>
                            </div>
                            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-300">
                              {Math.round(result.relevanceScore * 100)}% match
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className={`p-4 rounded-lg border ${
                            result.type === 'code' 
                              ? 'bg-gray-900 text-green-400 font-mono text-sm' 
                              : 'bg-secondary'
                          }`}>
                            <pre className="whitespace-pre-wrap break-words text-sm">
                              {result.content}
                            </pre>
                          </div>

                          {result.context && (
                            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                              <p className="text-sm text-blue-800">
                                💡 <strong>Context:</strong> {result.context}
                              </p>
                            </div>
                          )}

                          <div className="flex items-center justify-between pt-2 border-t">
                            <div className="flex flex-wrap gap-1">
                              {result.tags.map((tag, tagIdx) => (
                                <Badge key={tagIdx} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                            <Button variant="ghost" size="sm">
                              Use in Task
                              <ArrowRight className="ml-2 h-3 w-3" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      )}

      {/* How it Works */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="text-base">How Semantic Search Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <span>1</span>
            </div>
            <div>
              <p className="text-sm">Vector embeddings are created for all code, docs, and discussions</p>
              <p className="text-xs text-muted-foreground mt-1">Using state-of-the-art language models</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <span>2</span>
            </div>
            <div>
              <p className="text-sm">Your query is converted to a vector and compared semantically</p>
              <p className="text-xs text-muted-foreground mt-1">Not just keyword matching - understands meaning and context</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <span>3</span>
            </div>
            <div>
              <p className="text-sm">Results are ranked by relevance and automatically embedded in tasks</p>
              <p className="text-xs text-muted-foreground mt-1">Saving hours of manual searching and documentation</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
