import { Search, BookOpen, Video, FileText, Clock, TrendingUp } from 'lucide-react'
import { useState } from 'react'

function Learning() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: '全部课程' },
    { id: 'beginner', label: '入门教程' },
    { id: 'advanced', label: '进阶技巧' },
    { id: 'case', label: '案例分析' },
    { id: 'tools', label: '工具使用' },
  ]

  const courses = [
    {
      id: 1,
      title: 'AI短剧制作完整流程',
      category: 'beginner',
      type: 'video',
      duration: '2小时30分',
      level: '入门',
      students: 1234,
      rating: 4.8,
      cover: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400&h=250&fit=crop',
      description: '从零开始学习AI短剧制作，包括剧本创作、AI工具使用、后期剪辑等全流程...',
      instructor: '张老师',
      tags: ['AI制作', '入门', '实战'],
    },
    {
      id: 2,
      title: '剧本创作的黄金法则',
      category: 'beginner',
      type: 'article',
      duration: '30分钟',
      level: '入门',
      students: 2156,
      rating: 4.9,
      cover: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=250&fit=crop',
      description: '掌握剧本创作的核心技巧，学会构建引人入胜的故事结构...',
      instructor: '李编剧',
      tags: ['剧本', '创作技巧', '理论'],
    },
    {
      id: 3,
      title: 'Midjourney角色设计实战',
      category: 'tools',
      type: 'video',
      duration: '1小时45分',
      level: '进阶',
      students: 987,
      rating: 4.7,
      cover: 'https://images.unsplash.com/photo-1561998338-13ad7883b20f?w=400&h=250&fit=crop',
      description: '深入学习Midjourney的高级技巧，打造独特的角色形象...',
      instructor: '王设计师',
      tags: ['Midjourney', 'AI绘画', '角色设计'],
    },
    {
      id: 4,
      title: '爆款短剧案例拆解',
      category: 'case',
      type: 'video',
      duration: '3小时',
      level: '进阶',
      students: 1567,
      rating: 4.9,
      cover: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=250&fit=crop',
      description: '分析10个爆款短剧的成功要素，学习如何打造吸引人的内容...',
      instructor: '赵导演',
      tags: ['案例分析', '爆款', '运营'],
    },
    {
      id: 5,
      title: 'ChatGPT辅助剧本创作',
      category: 'tools',
      type: 'article',
      duration: '45分钟',
      level: '入门',
      students: 2890,
      rating: 4.6,
      cover: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
      description: '学会使用ChatGPT提升剧本创作效率，生成创意灵感...',
      instructor: '刘老师',
      tags: ['ChatGPT', 'AI写作', '效率'],
    },
    {
      id: 6,
      title: '短视频剪辑进阶技巧',
      category: 'advanced',
      type: 'video',
      duration: '2小时15分',
      level: '进阶',
      students: 1345,
      rating: 4.8,
      cover: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=250&fit=crop',
      description: '掌握专业的剪辑技巧，让你的作品更具吸引力...',
      instructor: '陈剪辑师',
      tags: ['剪辑', '后期', '技巧'],
    },
  ]

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">学习中心</h1>
          <p className="text-slate-400">系统学习AI创作技能，从入门到精通</p>
        </div>

        {/* Featured Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 mb-8 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
              <span className="text-white font-semibold">热门推荐</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">AI短剧创作训练营</h2>
            <p className="text-purple-100 mb-6">7天系统学习，从零到一打造你的第一部AI短剧</p>
            <button className="px-6 py-3 bg-white text-purple-600 font-medium rounded-lg hover:bg-purple-50 transition-colors btn-animate">
              立即报名
            </button>
          </div>
          <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute right-20 bottom-0 w-48 h-48 bg-white/10 rounded-full -mb-24"></div>
        </div>

        {/* Search and Filter */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索课程..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            {/* Category Filter */}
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

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => (
            <div
              key={course.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 card-hover"
            >
              {/* Cover */}
              <div className="relative h-40 bg-slate-700 overflow-hidden">
                <img
                  src={course.cover}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center space-x-2">
                  <span className="bg-purple-600 text-white px-2 py-1 rounded text-xs font-medium">
                    {course.level}
                  </span>
                  {course.type === 'video' ? (
                    <Video className="w-5 h-5 text-white" />
                  ) : (
                    <FileText className="w-5 h-5 text-white" />
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                  {course.title}
                </h3>

                {/* Meta */}
                <div className="flex items-center justify-between mb-3 text-sm text-slate-400">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="w-4 h-4 mr-1" />
                    <span>{course.students}人学习</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {course.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                  <div className="text-sm text-slate-400">
                    讲师: {course.instructor}
                  </div>
                  <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition-colors btn-animate">
                    开始学习
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-20">
            <div className="text-slate-500 text-lg mb-2">暂无匹配的课程</div>
            <p className="text-slate-600 text-sm">尝试调整搜索条件或筛选类别</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Learning
