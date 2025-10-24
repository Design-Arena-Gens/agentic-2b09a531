import { useState } from 'react'
import './App.css'
import { BookOpen, Brain, Code, Zap, MessageSquare, Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'

function App() {
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set())

  const toggleTopic = (topicId: string) => {
    const newCompleted = new Set(completedTopics)
    if (newCompleted.has(topicId)) {
      newCompleted.delete(topicId)
    } else {
      newCompleted.add(topicId)
    }
    setCompletedTopics(newCompleted)
  }

  const learningPath = [
    {
      id: 'fundamentals',
      title: 'GenAI Fundamentals',
      icon: Brain,
      color: 'bg-blue-500',
      topics: [
        {
          id: 'what-is-genai',
          title: 'What is Generative AI?',
          description: 'Understanding the basics of AI that creates content',
          keyPoints: [
            'GenAI creates new content (text, images, code, audio, video)',
            'Different from traditional AI that classifies or predicts',
            'Uses patterns learned from training data',
            'Examples: ChatGPT, DALL-E, Midjourney, GitHub Copilot'
          ]
        },
        {
          id: 'llms',
          title: 'Large Language Models (LLMs)',
          description: 'The foundation of modern text-based AI',
          keyPoints: [
            'Models trained on massive text datasets',
            'Understand and generate human-like text',
            'Key models: GPT-4, Claude, Gemini, Llama',
            'Measured by parameters (billions of numbers)',
            'Context window: how much text they can process at once'
          ]
        },
        {
          id: 'prompting',
          title: 'Prompt Engineering',
          description: 'The art of communicating with AI',
          keyPoints: [
            'How you ask determines what you get',
            'Be specific and clear in your instructions',
            'Use examples (few-shot prompting)',
            'Chain of thought: ask AI to think step-by-step',
            'System prompts vs user prompts',
            'Temperature and other parameters control randomness'
          ]
        }
      ]
    },
    {
      id: 'apis',
      title: 'Working with AI APIs',
      icon: Code,
      color: 'bg-purple-500',
      topics: [
        {
          id: 'api-basics',
          title: 'API Fundamentals',
          description: 'How to integrate AI into applications',
          keyPoints: [
            'REST APIs: HTTP requests to AI services',
            'Authentication: API keys and tokens',
            'Rate limits and pricing models',
            'Streaming vs batch responses',
            'Error handling and retries'
          ]
        },
        {
          id: 'popular-apis',
          title: 'Popular AI APIs',
          description: 'Major platforms and their offerings',
          keyPoints: [
            'OpenAI API: GPT models, DALL-E, Whisper',
            'Anthropic Claude: Strong reasoning and safety',
            'Google Gemini: Multimodal capabilities',
            'Hugging Face: Open-source models',
            'Replicate: Easy model deployment',
            'Stability AI: Image generation'
          ]
        },
        {
          id: 'sdk-usage',
          title: 'SDKs and Libraries',
          description: 'Tools to simplify AI integration',
          keyPoints: [
            'Official SDKs: Python, JavaScript, etc.',
            'LangChain: Framework for LLM applications',
            'LlamaIndex: Data framework for LLMs',
            'Vercel AI SDK: Streaming and UI helpers',
            'OpenAI Python/Node libraries'
          ]
        }
      ]
    },
    {
      id: 'techniques',
      title: 'Advanced Techniques',
      icon: Zap,
      color: 'bg-orange-500',
      topics: [
        {
          id: 'rag',
          title: 'RAG (Retrieval Augmented Generation)',
          description: 'Giving AI access to your data',
          keyPoints: [
            'Combine LLMs with external knowledge',
            'Vector databases store embeddings',
            'Semantic search finds relevant information',
            'Popular tools: Pinecone, Weaviate, ChromaDB',
            'Use cases: chatbots with custom knowledge'
          ]
        },
        {
          id: 'embeddings',
          title: 'Embeddings',
          description: 'Converting text to numbers',
          keyPoints: [
            'Numerical representations of text',
            'Similar meanings = similar vectors',
            'Used for search, clustering, recommendations',
            'Models: OpenAI embeddings, sentence-transformers',
            'Dimension sizes: 384, 768, 1536, etc.'
          ]
        },
        {
          id: 'function-calling',
          title: 'Function Calling & Tools',
          description: 'Letting AI take actions',
          keyPoints: [
            'AI can call external functions/APIs',
            'Define function schemas for the model',
            'Use cases: booking, calculations, data retrieval',
            'Agentic workflows: AI decides what to do',
            'Tool use in Claude, GPT-4, etc.'
          ]
        },
        {
          id: 'fine-tuning',
          title: 'Fine-tuning (Overview)',
          description: 'Customizing models for specific tasks',
          keyPoints: [
            'Adapt pre-trained models to your use case',
            'Requires labeled training data',
            'More expensive but better performance',
            'Alternative: prompt engineering + RAG often sufficient',
            'OpenAI, Anthropic offer fine-tuning services'
          ]
        }
      ]
    },
    {
      id: 'applications',
      title: 'Building Applications',
      icon: MessageSquare,
      color: 'bg-green-500',
      topics: [
        {
          id: 'chatbots',
          title: 'Chatbots & Assistants',
          description: 'Conversational AI applications',
          keyPoints: [
            'Maintain conversation history/context',
            'System prompts define personality/behavior',
            'Handle multi-turn conversations',
            'Memory management for long chats',
            'Frameworks: LangChain, Rasa, Botpress'
          ]
        },
        {
          id: 'content-generation',
          title: 'Content Generation',
          description: 'Creating text, images, and more',
          keyPoints: [
            'Text: articles, summaries, translations',
            'Images: DALL-E, Midjourney, Stable Diffusion',
            'Code: GitHub Copilot, Cursor, Replit AI',
            'Audio: speech synthesis, music generation',
            'Video: emerging tools like Runway, Pika'
          ]
        },
        {
          id: 'agents',
          title: 'AI Agents',
          description: 'Autonomous AI systems',
          keyPoints: [
            'AI that can plan and execute tasks',
            'Use tools to interact with the world',
            'ReAct pattern: Reason + Act',
            'Examples: AutoGPT, BabyAGI, LangChain agents',
            'Challenges: reliability, cost, safety'
          ]
        }
      ]
    },
    {
      id: 'practical',
      title: 'Practical Skills',
      icon: BookOpen,
      color: 'bg-pink-500',
      topics: [
        {
          id: 'evaluation',
          title: 'Evaluation & Testing',
          description: 'Measuring AI performance',
          keyPoints: [
            'Create test datasets with expected outputs',
            'Metrics: accuracy, relevance, coherence',
            'Human evaluation still important',
            'A/B testing different prompts',
            'Monitor production performance'
          ]
        },
        {
          id: 'costs',
          title: 'Cost Management',
          description: 'Keeping AI affordable',
          keyPoints: [
            'Pricing: per token (input + output)',
            'Caching: reuse responses when possible',
            'Choose right model for the task',
            'Smaller models for simple tasks',
            'Monitor usage with analytics'
          ]
        },
        {
          id: 'ethics',
          title: 'Ethics & Safety',
          description: 'Responsible AI development',
          keyPoints: [
            'Bias in training data affects outputs',
            'Privacy: don\'t send sensitive data to APIs',
            'Content moderation and filtering',
            'Transparency: disclose AI usage',
            'Hallucinations: AI can make things up',
            'Human oversight for critical decisions'
          ]
        }
      ]
    },
    {
      id: 'resources',
      title: 'Learning Resources',
      icon: Sparkles,
      color: 'bg-indigo-500',
      topics: [
        {
          id: 'courses',
          title: 'Recommended Courses',
          description: 'Structured learning paths',
          keyPoints: [
            'DeepLearning.AI: ChatGPT Prompt Engineering',
            'Andrew Ng\'s Generative AI courses',
            'OpenAI Cookbook: practical examples',
            'LangChain documentation and tutorials',
            'YouTube: AI Explained, Matt Wolfe, AI Jason'
          ]
        },
        {
          id: 'communities',
          title: 'Communities & Forums',
          description: 'Connect with other learners',
          keyPoints: [
            'Reddit: r/LocalLLaMA, r/OpenAI, r/MachineLearning',
            'Discord: LangChain, OpenAI, Hugging Face',
            'Twitter/X: Follow AI researchers and builders',
            'Hacker News: AI discussions',
            'GitHub: Explore open-source projects'
          ]
        },
        {
          id: 'practice',
          title: 'Hands-on Practice',
          description: 'Build to learn',
          keyPoints: [
            'Start with simple chatbot using OpenAI API',
            'Build a RAG system with your documents',
            'Create a content generator for your niche',
            'Experiment with different prompting techniques',
            'Contribute to open-source AI projects',
            'Share your projects and get feedback'
          ]
        }
      ]
    }
  ]

  const totalTopics = learningPath.reduce((sum, section) => sum + section.topics.length, 0)
  const completedCount = completedTopics.size
  const progress = Math.round((completedCount / totalTopics) * 100)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-12 h-12 text-blue-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              GenAI Learning Guide
            </h1>
          </div>
          <p className="text-xl text-slate-600 mb-6">
            Master Generative AI without learning ML/DL fundamentals
          </p>
          <div className="flex items-center justify-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {completedCount} / {totalTopics} Topics Completed
            </Badge>
            <Badge variant="outline" className="text-lg px-4 py-2">
              {progress}% Progress
            </Badge>
          </div>
        </header>

        <Tabs defaultValue="fundamentals" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 mb-8 h-auto">
            {learningPath.map((section) => {
              const Icon = section.icon
              return (
                <TabsTrigger
                  key={section.id}
                  value={section.id}
                  className="flex flex-col items-center gap-2 py-3"
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs lg:text-sm">{section.title}</span>
                </TabsTrigger>
              )
            })}
          </TabsList>

          {learningPath.map((section) => {
            const Icon = section.icon
            return (
              <TabsContent key={section.id} value={section.id} className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`${section.color} p-3 rounded-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-800">{section.title}</h2>
                    <p className="text-slate-600">
                      {section.topics.length} topics to master
                    </p>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {section.topics.map((topic) => {
                    const isCompleted = completedTopics.has(topic.id)
                    return (
                      <Card
                        key={topic.id}
                        className={`transition-all hover:shadow-lg cursor-pointer ${
                          isCompleted ? 'border-green-500 border-2' : ''
                        }`}
                        onClick={() => toggleTopic(topic.id)}
                      >
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <CardTitle className="flex items-center gap-2 text-xl">
                                {topic.title}
                                {isCompleted && (
                                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                                )}
                              </CardTitle>
                              <CardDescription className="mt-2">
                                {topic.description}
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {topic.keyPoints.map((point, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                                <ChevronRight className="w-4 h-4 mt-0.5 text-blue-500 flex-shrink-0" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>
            )
          })}
        </Tabs>

        <footer className="mt-16 text-center text-slate-600 border-t pt-8">
          <p className="text-lg mb-4">
            🚀 Start with <strong>GenAI Fundamentals</strong> and work your way through each section
          </p>
          <p className="text-sm">
            Click on any topic card to mark it as completed and track your progress
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
