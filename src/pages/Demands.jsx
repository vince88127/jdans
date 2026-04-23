import { Search, Filter, Clock, DollarSign, Tag } from 'lucide-react'
import { useState } from 'react'

function Demands() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: '全部需求' },
    { id: 'script', label: '剧本创作' },
    { id: 'production', label: '视频制作' },
    { id: 'voice', label: '配音需求' },
    { id: 'design', label: '美术设计' },
  ]

  const demands = [
    {
      id: 1,
      title: '寻找古风短剧剧本创作者',
      category: 'script',
      budget: '5000-8000',
      deadline: '7天后',
      tags: ['古风', '短剧', '爱情'],
      description: '需要一个20集左右的古风短剧剧本，要求剧情紧凑，人物性格鲜明...',
      publisher: '星辰影视',
      publishTime: '2小时前',
    },
    {
      id: 2,
      title: 'AI短视频制作团队招募',
      category: 'production',
      budget: '10000-15000',
      deadline: '15天后',
      tags: ['AI制作', '短视频', '批量'],
      description: '需要有AI视频制作经验的团队，批量制作短视频内容...',
      publisher: '云端传媒',
      publishTime: '5小时前',
    },
    {
      id: 3,
      title: '都市情感剧配音演员',
      category: 'voice',
      budget: '3000-5000',
      deadline: '10天后',
      tags: ['配音', '情感', '女声'],
      description: '寻找声音甜美的女配音演员，为都市情感短剧配音...',
      publisher: '梦想工作室',
      publishTime: '1天前',
    },
    {
      id: 4,
      title: '科幻题材角色设计',
      category: 'design',
      budget: '8000-12000',
      deadline: '20天后',
      tags: ['角色设计', '科幻', '原创'],
      description: '需要设计5-8个科幻题材的主要角色，要求风格统一...',
      publisher: '未来影像',
      publishTime: '2天前',
    },
    {
      id: 5,
      title: '悬疑推理剧本征集',
      category: 'script',
      budget: '6000-10000',
      deadline: '12天后',
      tags: ['悬疑', '推理', '烧脑'],
      description: '征集高质量悬疑推理剧本，要求逻辑严密，反转精彩...',
      publisher: '探案工作室',
      publishTime: '3天前',
    },
    {
      id: 6,
      title: 'AI动画短片制作',
      category: 'production',
      budget: '15000-20000',
      deadline: '30天后',
      tags: ['AI动画', '3D', '创意'],
      description: '寻找擅长AI动画制作的团队，制作3-5分钟创意短片...',
      publisher: '创意动画社',
      publishTime: '4天前',
    },
  ]

  const filteredDemands = demands.filter(demand => {
    const matchesCategory = selectedCategory === 'all' || demand.category === selectedCategory
    const matchesSearch = demand.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         demand.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">需求大厅</h1>
          <p className="text-slate-400">浏览最新项目需求，找到适合你的合作机会</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索需求标题或描述..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="text-slate-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Demands Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDemands.map(demand => (
            <div
              key={demand.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300 card-hover"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-white flex-1">{demand.title}</h3>
              </div>

              {/* Meta Info */}
              <div className="flex items-center space-x-4 mb-4 text-sm">
                <div className="flex items-center text-slate-400">
                  <DollarSign className="w-4 h-4 mr-1" />
                  <span>{demand.budget}</span>
                </div>
                <div className="flex items-center text-slate-400">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{demand.deadline}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {demand.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-md"
                  >
                    <Tag className="w-3 h-3 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                {demand.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                <div className="text-sm">
                  <div className="text-slate-300 font-medium">{demand.publisher}</div>
                  <div className="text-slate-500 text-xs">{demand.publishTime}</div>
                </div>
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition-colors btn-animate">
                  查看详情
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredDemands.length === 0 && (
          <div className="text-center py-20">
            <div className="text-slate-500 text-lg mb-2">暂无匹配的需求</div>
            <p className="text-slate-600 text-sm">尝试调整搜索条件或筛选类别</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Demands
