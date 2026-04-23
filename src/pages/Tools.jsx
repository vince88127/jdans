import { Search, Sparkles, Image, Video, Music, FileText, Wand2, Palette } from 'lucide-react'
import { useState } from 'react'

function Tools() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: '全部工具', icon: Sparkles },
    { id: 'image', label: '图像生成', icon: Image },
    { id: 'video', label: '视频制作', icon: Video },
    { id: 'audio', label: '音频处理', icon: Music },
    { id: 'text', label: '文本创作', icon: FileText },
  ]

  const tools = [
    {
      id: 1,
      name: 'Midjourney',
      category: 'image',
      icon: '🎨',
      description: '强大的AI图像生成工具，可以根据文字描述创建高质量的艺术作品和角色设计',
      features: ['文生图', '角色设计', '场景绘制', '风格迁移'],
      difficulty: '中级',
      price: '付费',
      rating: 4.9,
      users: '10M+',
      link: 'https://midjourney.com',
    },
    {
      id: 2,
      name: 'ChatGPT',
      category: 'text',
      icon: '💬',
      description: 'OpenAI开发的强大对话AI，可以辅助剧本创作、故事构思、对话生成等',
      features: ['剧本创作', '对话生成', '故事构思', '文案优化'],
      difficulty: '入门',
      price: '免费/付费',
      rating: 4.8,
      users: '100M+',
      link: 'https://chat.openai.com',
    },
    {
      id: 3,
      name: 'Runway Gen-2',
      category: 'video',
      icon: '🎬',
      description: '先进的AI视频生成工具，支持文生视频、图生视频等多种创作方式',
      features: ['文生视频', '图生视频', '视频编辑', '特效生成'],
      difficulty: '中级',
      price: '付费',
      rating: 4.7,
      users: '5M+',
      link: 'https://runwayml.com',
    },
    {
      id: 4,
      name: 'ElevenLabs',
      category: 'audio',
      icon: '🎙️',
      description: '专业的AI语音合成工具，可以生成自然流畅的多语言配音',
      features: ['语音合成', '声音克隆', '多语言', '情感表达'],
      difficulty: '入门',
      price: '免费/付费',
      rating: 4.8,
      users: '3M+',
      link: 'https://elevenlabs.io',
    },
    {
      id: 5,
      name: 'Stable Diffusion',
      category: 'image',
      icon: '🖼️',
      description: '开源的AI图像生成模型，支持本地部署，自由度高',
      features: ['文生图', '图生图', 'ControlNet', 'LoRA训练'],
      difficulty: '高级',
      price: '免费',
      rating: 4.6,
      users: '8M+',
      link: 'https://stability.ai',
    },
    {
      id: 6,
      name: 'Pika Labs',
      category: 'video',
      icon: '🎥',
      description: '简单易用的AI视频生成工具，适合快速制作短视频内容',
      features: ['文生视频', '动画生成', '镜头控制', '风格化'],
      difficulty: '入门',
      price: '免费/付费',
      rating: 4.5,
      users: '2M+',
      link: 'https://pika.art',
    },
    {
      id: 7,
      name: 'Suno AI',
      category: 'audio',
      icon: '🎵',
      description: 'AI音乐生成工具,可以根据描述创作完整的歌曲',
      features: ['音乐生成', '歌词创作', '多风格', '高质量'],
      difficulty: '入门',
      price: '免费/付费',
      rating: 4.7,
      users: '1M+',
      link: 'https://suno.ai',
    },
    {
      id: 8,
      name: 'Claude',
      category: 'text',
      icon: '📝',
      description: 'Anthropic开发的AI助手，擅长长文本创作和深度分析',
      features: ['长文创作', '剧本分析', '角色设定', '情节构思'],
      difficulty: '入门',
      price: '免费/付费',
      rating: 4.8,
      users: '5M+',
      link: 'https://claude.ai',
    },
    {
      id: 9,
      name: 'Leonardo AI',
      category: 'image',
      icon: '🎭',
      description: '专注于游戏和动漫风格的AI图像生成工具',
      features: ['角色生成', '场景设计', '游戏素材', '动漫风格'],
      difficulty: '中级',
      price: '免费/付费',
      rating: 4.6,
      users: '4M+',
      link: 'https://leonardo.ai',
    },
  ]

  const filteredTools = tools.filter(tool => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tool.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case '入门': return 'text-green-400 bg-green-500/20'
      case '中级': return 'text-yellow-400 bg-yellow-500/20'
      case '高级': return 'text-red-400 bg-red-500/20'
      default: return 'text-slate-400 bg-slate-500/20'
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">AI工具箱</h1>
          <p className="text-slate-400">精选最实用的AI创作工具，提升你的创作效率</p>
        </div>

        {/* Search */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="搜索AI工具..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map(cat => {
            const Icon = cat.icon
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            )
          })}
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map(tool => (
            <div
              key={tool.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300 card-hover"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-4xl">{tool.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{tool.name}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded ${getDifficultyColor(tool.difficulty)}`}>
                        {tool.difficulty}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-400">
                        {tool.price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm mb-4">
                {tool.description}
              </p>

              {/* Features */}
              <div className="mb-4">
                <div className="text-sm text-slate-500 mb-2">核心功能:</div>
                <div className="flex flex-wrap gap-2">
                  {tool.features.map((feature, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between mb-4 text-sm text-slate-400">
                <div className="flex items-center">
                  <Sparkles className="w-4 h-4 mr-1 text-yellow-400" />
                  <span>{tool.rating}</span>
                </div>
                <div className="flex items-center">
                  <Wand2 className="w-4 h-4 mr-1" />
                  <span>{tool.users} 用户</span>
                </div>
              </div>

              {/* Action */}
              <a
                href={tool.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg text-center transition-colors btn-animate"
              >
                访问工具
              </a>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTools.length === 0 && (
          <div className="text-center py-20">
            <div className="text-slate-500 text-lg mb-2">暂无匹配的工具</div>
            <p className="text-slate-600 text-sm">尝试调整搜索条件或选择其他分类</p>
          </div>
        )}

        {/* Tips Section */}
        <div className="mt-16 bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-2xl p-8">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Palette className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">使用建议</h3>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li>• 入门用户建议从ChatGPT、Pika Labs等简单工具开始</li>
                <li>• 图像生成推荐Midjourney，质量高且易上手</li>
                <li>• 视频制作可以组合使用多个工具，发挥各自优势</li>
                <li>• 大部分工具都提供免费试用，建议先体验再决定付费</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tools
