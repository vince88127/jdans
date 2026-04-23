import { Search, Star, Eye, DollarSign, BookOpen } from 'lucide-react'
import { useState } from 'react'

function Scripts() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('all')

  const genres = [
    { id: 'all', label: '全部类型' },
    { id: 'romance', label: '爱情' },
    { id: 'suspense', label: '悬疑' },
    { id: 'fantasy', label: '古风' },
    { id: 'scifi', label: '科幻' },
    { id: 'comedy', label: '喜剧' },
  ]

  const scripts = [
    {
      id: 1,
      title: '月下长安',
      author: '墨染流年',
      genre: 'fantasy',
      episodes: 24,
      price: 8888,
      rating: 4.8,
      views: 1234,
      cover: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      description: '盛唐长安，一段跨越千年的爱恋。女主角穿越到唐朝，与才华横溢的诗人相遇...',
      tags: ['古风', '穿越', '爱情'],
    },
    {
      id: 2,
      title: '迷雾重重',
      author: '推理大师',
      genre: 'suspense',
      episodes: 20,
      price: 6666,
      rating: 4.9,
      views: 2156,
      cover: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=300&fit=crop',
      description: '一座孤岛上的连环谋杀案，每个人都有不可告人的秘密...',
      tags: ['悬疑', '推理', '烧脑'],
    },
    {
      id: 3,
      title: '星际迷航之新纪元',
      author: '未来作家',
      genre: 'scifi',
      episodes: 30,
      price: 12888,
      rating: 4.7,
      views: 987,
      cover: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=300&fit=crop',
      description: '2150年，人类首次踏上火星殖民之旅，却发现了远古文明的遗迹...',
      tags: ['科幻', '太空', '冒险'],
    },
    {
      id: 4,
      title: '都市爱情故事',
      author: '情感作者',
      genre: 'romance',
      episodes: 18,
      price: 5888,
      rating: 4.6,
      views: 3421,
      cover: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&h=300&fit=crop',
      description: '现代都市中，两个陌生人因为一次意外相识，展开了一段温馨的爱情...',
      tags: ['都市', '爱情', '治愈'],
    },
    {
      id: 5,
      title: '欢乐一家人',
      author: '喜剧编剧',
      genre: 'comedy',
      episodes: 40,
      price: 9999,
      rating: 4.5,
      views: 2789,
      cover: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=300&fit=crop',
      description: '一个普通家庭的日常生活，充满了欢笑与温情...',
      tags: ['喜剧', '家庭', '轻松'],
    },
    {
      id: 6,
      title: '江湖恩仇录',
      author: '武侠大师',
      genre: 'fantasy',
      episodes: 36,
      price: 10888,
      rating: 4.8,
      views: 1876,
      cover: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=400&h=300&fit=crop',
      description: '江湖风云再起，一代侠客的成长之路...',
      tags: ['武侠', '古风', '热血'],
    },
  ]

  const filteredScripts = scripts.filter(script => {
    const matchesGenre = selectedGenre === 'all' || script.genre === selectedGenre
    const matchesSearch = script.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         script.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesGenre && matchesSearch
  })

  return (
    <div className="min-h-screen bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">剧本市场</h1>
          <p className="text-slate-400">发现优质原创剧本，为你的项目找到完美故事</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索剧本名称或描述..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            {/* Genre Filter */}
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
            >
              {genres.map(genre => (
                <option key={genre.id} value={genre.id}>{genre.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Scripts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredScripts.map(script => (
            <div
              key={script.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 card-hover"
            >
              {/* Cover Image */}
              <div className="relative h-48 bg-slate-700 overflow-hidden">
                <img
                  src={script.cover}
                  alt={script.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  ¥{script.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{script.title}</h3>
                
                {/* Author and Stats */}
                <div className="flex items-center justify-between mb-3 text-sm">
                  <span className="text-slate-400">作者: {script.author}</span>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center text-yellow-400">
                      <Star className="w-4 h-4 mr-1 fill-current" />
                      <span>{script.rating}</span>
                    </div>
                    <div className="flex items-center text-slate-400">
                      <Eye className="w-4 h-4 mr-1" />
                      <span>{script.views}</span>
                    </div>
                  </div>
                </div>

                {/* Episodes */}
                <div className="flex items-center text-slate-400 text-sm mb-3">
                  <BookOpen className="w-4 h-4 mr-1" />
                  <span>{script.episodes}集</span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {script.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {script.description}
                </p>

                {/* Actions */}
                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium rounded-lg transition-colors">
                    预览
                  </button>
                  <button className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition-colors btn-animate">
                    购买
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredScripts.length === 0 && (
          <div className="text-center py-20">
            <div className="text-slate-500 text-lg mb-2">暂无匹配的剧本</div>
            <p className="text-slate-600 text-sm">尝试调整搜索条件或筛选类别</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Scripts
