import { ArrowRight, FileText, Zap, Users, Star, TrendingUp, CheckCircle, MessageCircle, Play, Award } from 'lucide-react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent"></div>
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-slate-800/50 backdrop-blur-sm border border-purple-500/30 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm text-slate-300">AI 漫剧产业资源平台</span>
            <span className="text-sm text-purple-400">公测中</span>
            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">千人创作中</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              AI接单
            </span>
            <span className="text-white">，从这里开始</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            连接编剧、制作、发行——产业链一站式对接平台
          </p>

          {/* CTA Text */}
          <p className="text-sm text-slate-400 mb-8">你是哪种用户？资源在此等待对接！</p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Card 1 - 编剧/制作方 */}
            <div className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 text-left hover:border-pink-500/50 transition-all duration-300 card-hover">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-pink-500/20 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-pink-400" />
                </div>
                <span className="text-pink-400 font-medium text-sm">编剧 / 制作方</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                让好剧本<br />找到好制作方
              </h3>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-slate-300 text-sm">将写好的剧本提交至平台审核</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-slate-300 text-sm">匹配优质合作方进行制作和分成</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-slate-300 text-sm">获得稿费并享上线后台分成收益</span>
                </li>
              </ul>

              <Link
                to="/scripts"
                className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-medium py-3 px-6 rounded-xl flex items-center justify-center space-x-2 transition-all btn-animate"
              >
                <span>上传剧本</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <p className="text-slate-500 text-xs text-center mt-4">无需费用 · 快速对接</p>
            </div>

            {/* Card 2 - 承接方 */}
            <div className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 text-left hover:border-blue-500/50 transition-all duration-300 card-hover">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-blue-400" />
                </div>
                <span className="text-blue-400 font-medium text-sm">承接方 / 制作</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                用AI能力<br />承接更多项目
              </h3>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-slate-300 text-sm">拥有AI制作技术，承接更多优质项目</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-slate-300 text-sm">发布工作室信息，获取更多合作机会</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-slate-300 text-sm">按制作周期接单，获取稳定项目</span>
                </li>
              </ul>

              <Link
                to="/demands"
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-3 px-6 rounded-xl flex items-center justify-center space-x-2 transition-all btn-animate"
              >
                <span>入驻制作资源池</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <p className="text-slate-500 text-xs text-center mt-4">按需收费 · 灵活对接</p>
            </div>

            {/* Card 3 - 发行方 */}
            <div className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 text-left hover:border-orange-500/50 transition-all duration-300 card-hover">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-orange-400" />
                </div>
                <span className="text-orange-400 font-medium text-sm">发行方 / 需求方</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                找到合适的<br />脚本与团队
              </h3>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-slate-300 text-sm">筛选平台优质，选出符合需求的剧本</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-slate-300 text-sm">匹配优质制作团队进行制作和合作</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-slate-300 text-sm">获取专属定制，快速提升内容质量</span>
                </li>
              </ul>

              <Link
                to="/resources"
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-medium py-3 px-6 rounded-xl flex items-center justify-center space-x-2 transition-all btn-animate"
              >
                <span>发布项目需求</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <p className="text-slate-500 text-xs text-center mt-4">海量资源 · 快速匹配</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">1000+</div>
              <div className="text-slate-400 text-sm">注册创作者</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">500+</div>
              <div className="text-slate-400 text-sm">优质剧本</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-pink-400 mb-2">200+</div>
              <div className="text-slate-400 text-sm">制作团队</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-400 mb-2">98%</div>
              <div className="text-slate-400 text-sm">满意度</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">如何开始</h2>
            <p className="text-slate-400">三步完成对接，开启创作之旅</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-400">1</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">注册账号</h3>
              <p className="text-slate-400 text-sm">快速注册，选择您的身份类型</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-400">2</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">发布/浏览</h3>
              <p className="text-slate-400 text-sm">发布作品或浏览需求大厅</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-400">3</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">开始合作</h3>
              <p className="text-slate-400 text-sm">匹配成功，开启创作合作</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hot Scripts Section */}
      <section className="py-20 bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">热门剧本</h2>
              <p className="text-slate-400">精选优质原创剧本，助力你的创作</p>
            </div>
            <Link
              to="/scripts"
              className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors"
            >
              <span>查看更多</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: '月下长安',
                genre: '古风爱情',
                episodes: 24,
                price: 8888,
                rating: 4.8,
                cover: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
              },
              {
                title: '迷雾重重',
                genre: '悬疑推理',
                episodes: 20,
                price: 6666,
                rating: 4.9,
                cover: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=300&fit=crop',
              },
              {
                title: '星际迷航',
                genre: '科幻冒险',
                episodes: 30,
                price: 12888,
                rating: 4.7,
                cover: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=300&fit=crop',
              },
            ].map((script, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all card-hover"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={script.cover} alt={script.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    ¥{script.price}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs">
                    {script.episodes}集
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-white">{script.title}</h3>
                    <div className="flex items-center text-yellow-400">
                      <Star className="w-4 h-4 fill-current mr-1" />
                      <span className="text-sm">{script.rating}</span>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">{script.genre}</p>
                  <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors btn-animate">
                    查看详情
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Cases */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">成功案例</h2>
            <p className="text-slate-400">看看他们如何通过平台实现创作梦想</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: '李明 - 独立编剧',
                avatar: 'https://ui-avatars.com/api/?name=LM&background=8b5cf6&color=fff&size=128',
                story: '通过平台找到了3个优质制作团队，我的剧本终于有机会被更多人看到。现在每月稳定收入超过2万元。',
                achievement: '3个月完成5部作品',
                icon: Award,
              },
              {
                name: '星辰工作室',
                avatar: 'https://ui-avatars.com/api/?name=XC&background=3b82f6&color=fff&size=128',
                story: '作为制作团队，平台帮我们对接了大量优质剧本资源，业务量增长了300%，团队规模也扩大到了15人。',
                achievement: '承接项目156个',
                icon: TrendingUp,
              },
              {
                name: '王芳 - 配音演员',
                avatar: 'https://ui-avatars.com/api/?name=WF&background=ec4899&color=fff&size=128',
                story: '在这里接到了很多配音项目，从兼职到全职，现在已经是平台的金牌配音师，月收入稳定在3-5万。',
                achievement: '完成312个配音项目',
                icon: Play,
              },
              {
                name: '云端传媒',
                avatar: 'https://ui-avatars.com/api/?name=YD&background=f97316&color=fff&size=128',
                story: '平台的一站式服务让我们节省了大量寻找资源的时间，现在可以专注于内容质量，作品播放量提升了5倍。',
                achievement: '播放量破亿',
                icon: CheckCircle,
              },
            ].map((caseItem, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-purple-500/50 transition-all card-hover"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <img src={caseItem.avatar} alt={caseItem.name} className="w-16 h-16 rounded-full" />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-1">{caseItem.name}</h3>
                    <div className="flex items-center space-x-2">
                      <caseItem.icon className="w-4 h-4 text-purple-400" />
                      <span className="text-sm text-purple-400">{caseItem.achievement}</span>
                    </div>
                  </div>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{caseItem.story}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">用户评价</h2>
            <p className="text-slate-400">来自真实用户的反馈</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: '张导演',
                role: '影视制作人',
                rating: 5,
                comment: '平台资源丰富，对接效率高，大大缩短了我们的项目筹备周期。强烈推荐！',
              },
              {
                name: '刘编剧',
                role: '资深编剧',
                rating: 5,
                comment: '终于找到一个专业的平台，不用再担心剧本石沉大海。客服响应也很及时。',
              },
              {
                name: '陈老板',
                role: '投资方',
                rating: 5,
                comment: '这里的项目质量都很高，已经投资了3个项目，回报率超出预期。',
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-purple-500/50 transition-all card-hover"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm mb-4 leading-relaxed">"{testimonial.comment}"</p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                    <span className="text-purple-400 font-bold">{testimonial.name[0]}</span>
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{testimonial.name}</div>
                    <div className="text-slate-500 text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">合作伙伴</h2>
            <p className="text-slate-400">与行业领先企业共同成长</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['腾讯视频', '爱奇艺', '优酷', 'B站', '抖音', '快手', '小红书', '微博'].map((partner, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 flex items-center justify-center hover:border-purple-500/50 transition-all card-hover"
              >
                <span className="text-xl font-bold text-slate-400">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-800/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">常见问题</h2>
            <p className="text-slate-400">解答你的疑惑</p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: '平台如何保障剧本版权？',
                answer: '我们采用区块链技术存证，所有上传的剧本都会生成唯一的数字指纹，确保版权归属清晰。同时提供法律咨询服务。',
              },
              {
                question: '收费标准是怎样的？',
                answer: '平台对创作者免费开放，仅在交易成功后收取10%的服务费。首次交易还可享受5折优惠。',
              },
              {
                question: '如何提高接单成功率？',
                answer: '完善个人资料、上传优质作品集、及时响应需求、保持良好的服务评价，这些都能显著提高接单成功率。',
              },
              {
                question: '平台提供什么样的支持？',
                answer: '我们提供7x24小时客服支持、专业的法律咨询、项目管理工具、以及定期的行业培训和交流活动。',
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-purple-500/50 transition-all"
              >
                <div className="flex items-start space-x-3">
                  <MessageCircle className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-2">{faq.question}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-12 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white mb-4">准备好开始了吗？</h2>
              <p className="text-purple-100 text-lg mb-8">
                加入AI接单社，开启你的创作之旅
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/scripts"
                  className="px-8 py-4 bg-white text-purple-600 font-bold rounded-xl hover:bg-purple-50 transition-colors btn-animate"
                >
                  上传剧本
                </Link>
                <Link
                  to="/demands"
                  className="px-8 py-4 bg-purple-800 text-white font-bold rounded-xl hover:bg-purple-900 transition-colors btn-animate"
                >
                  浏览需求
                </Link>
              </div>
            </div>
            <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute left-0 bottom-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
