import { Github, Twitter, Mail } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">AI</span>
              </div>
              <span className="text-xl font-bold text-white">接单社</span>
            </div>
            <p className="text-slate-400 text-sm">
              连接编剧、制作、发行<br />
              一站式AI创作对接平台
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">快速导航</h3>
            <ul className="space-y-2">
              <li>
                <a href="/demands" className="text-slate-400 hover:text-white text-sm transition-colors">
                  需求大厅
                </a>
              </li>
              <li>
                <a href="/scripts" className="text-slate-400 hover:text-white text-sm transition-colors">
                  剧本市场
                </a>
              </li>
              <li>
                <a href="/resources" className="text-slate-400 hover:text-white text-sm transition-colors">
                  制作资源
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">学习资源</h3>
            <ul className="space-y-2">
              <li>
                <a href="/learning" className="text-slate-400 hover:text-white text-sm transition-colors">
                  学习中心
                </a>
              </li>
              <li>
                <a href="/tools" className="text-slate-400 hover:text-white text-sm transition-colors">
                  AI工具箱
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                  帮助文档
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">联系我们</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <Github size={20} className="text-slate-400" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <Twitter size={20} className="text-slate-400" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <Mail size={20} className="text-slate-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 mt-8 pt-8 text-center">
          <p className="text-slate-500 text-sm">
            © 2026 AI接单社. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
