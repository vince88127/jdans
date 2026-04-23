import { Search, Star, Briefcase, Users, Award } from 'lucide-react'
import { useState } from 'react'

function Resources() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')

  const types = [
    { id: 'all', label: '全部资源' },
    { id: 'team', label: '制作团队' },
    { id: 'individual', label: '个人创作者' },
    { id: 'studio', label: '工作室' },
  ]

  const resources = [
    {
      id: 1,
      name: '星辰制作工作室',
      type: 'studio',
      avatar: 'https://ui-avatars.com/api/?name=XC&background=8b5cf6&color=fff&size=128',
      rating: 4.9,
      projects: 156,
      members: 12,
      skills: ['AI视频制作', '剧本改编', '后期剪辑'],
      description: '专业的AI视频制作团队，拥有5年行业经验，擅长各类题材的短剧制作...',
      portfolio: ['古风短剧', '都市情感', '悬疑推理'],
      verified: true,
    },
    {
      id: 2,
      name: '李明 - 资深编剧',
      type: 'individual',
      avatar: 'https://ui-avatars.com/api/?name=LM&background=3b82f6&color=fff&size=128',
      rating: 4.8,
      projects: 89,
      members: 1,
      skills: ['剧本创作', '故事策划', '人物设定'],
      description: '10年编剧经验，擅长都市情感和悬疑题材，作品多次获奖...',
      portfolio: ['都市爱情', '职场励志', '家庭伦理'],
      verified: true,
    },
    {
      id: 3,
      name: '云端动画团队',
      type: 'team',
      avatar: 'https://ui-avatars.com/api/?name=YD&background=f97316&color=fff&size=128',
      rating: 4.7,
      projects: 234,
      members: 8,
      skills: ['3D动画', 'AI动画', '角色设计'],
      description: '专注于AI动画制作，使用最新技术打造高质量动画内容...',
      portfolio: ['科幻动画', '儿童动画', '广告动画'],
      verified: true,
    },
    {
      id: 4,
      name: '王芳 - 配音演员',
      type: 'individual',
      avatar: 'https://ui-avatars.com/api/?name=WF&background=ec4899&color=fff&size=128',
      rating: 4.9,
      projects: 312,
      members: 1,
      skills: ['女声配音', '多角色', '情感演绎'],
      description: '专业配音演员，声线多变，擅长各类角色配音...',
      portfolio: ['古风女主', '都市白领', '少女角色'],
      verified: true,
    },
    {
      id: 5,
      name: '梦想影视制作',
      type: 'studio',
      avatar: 'https://ui-avatars.com/api/?name=MX&background=10b981&color=fff&size=128',
      rating: 4.6,
      projects: 178,
      members: 15,
      skills: ['全流程制作', '特效制作', '音效设计'],
      description: '一站式影视制作服务，从剧本到成片全程把控...',
      portfolio: ['商业短剧', '广告片', 'MV制作'],
      verified: false,
    },
    {
      id: 6,
      name: '创意设计工作室',
      type: 'studio',
      avatar: 'https://ui-avatars.com/api/?name=CY&background=6366f1&color=fff&size=128',
      rating: 4.8,
      projects: 145,
      members: 6,
      skills: ['角色设计', '场景设计', 'UI设计'],
      description: '专业的美术设计团队，为您的作品提供视觉支持...',
      portfolio: ['角色原画', '场景概念图', '宣传海报'],
      verified: true,
    },
  ]

  const filteredResources = resources.filter(resource => {
    const matchesType = selectedType === 'all' || resource.type === selectedType
    const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesType && matchesSearch
  })

  return (
    <div className="min-h-screen bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">制作资源</h1>
          <p className="text-slate-400">寻找专业的制作团队和创作者，让你的项目更出色</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索团队或创作者..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            {/* Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
            >
              {types.map(type => (
                <option key={type.id} value={type.id}>{type.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResources.map(resource => (
            <div
              key={resource.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300 card-hover"
            >
              {/* Header */}
              <div className="flex items-start space-x-4 mb-4">
                <img
                  src={resource.avatar}
                  alt={resource.name}
                  className="w-16 h-16 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="text-xl font-bold text-white">{resource.name}</h3>
                    {resource.verified && (
                      <Award className="w-5 h-5 text-blue-400" title="已认证" />
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-slate-400">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                      <span>{resource.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-1" />
                      <span>{resource.projects}个项目</span>
                    </div>
                    {resource.members > 1 && (
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        <span>{resource.members}人</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {resource.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-purple-500/20 text-purple-300 text-sm rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm mb-4">
                {resource.description}
              </p>

              {/* Portfolio */}
              <div className="mb-4">
                <div className="text-sm text-slate-500 mb-2">擅长领域:</div>
                <div className="flex flex-wrap gap-2">
                  {resource.portfolio.map((item, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4 border-t border-slate-700">
                <button className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium rounded-lg transition-colors">
                  查看作品
                </button>
                <button className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition-colors btn-animate">
                  联系合作
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredResources.length === 0 && (
          <div className="text-center py-20">
            <div className="text-slate-500 text-lg mb-2">暂无匹配的资源</div>
            <p className="text-slate-600 text-sm">尝试调整搜索条件或筛选类别</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Resources
