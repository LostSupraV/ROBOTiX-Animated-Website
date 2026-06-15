import React from 'react'

const Footer = () => {
  return (
    <footer className="mt-24 border-t border-violet-200/20">
      <div className="mx-10 lg:mx-20 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-black font-bold">
                <img src="/img/robotix.png" className='size-full ' alt="" />
              </div>
              <div>
                <h2 className="text-2xl font-circular-web text-violet-200">
                  ROBOTiX
                </h2>
                <p className="text-violet-100/70 text-sm">
                  ROBOTiX Club
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-circular-web text-violet-200 mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-violet-100/70 font-general">
              <li>
                <a href="#team" className="hover:text-violet-200 transition-colors">
                  Team
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-violet-200 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#portal" className="hover:text-violet-200 transition-colors">
                  Member Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xl font-circular-web text-violet-200 mb-4">
              Resources
            </h3>

            <ul className="space-y-3 text-violet-100/70 font-general">
              <li>
                <a href="#" className="hover:text-violet-200 transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-200 transition-colors">
                  Tutorials
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-200 transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xl font-circular-web text-violet-200 mb-4">
              Connect
            </h3>

            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-violet-200/30 flex items-center justify-center text-violet-200 hover:bg-violet-200 hover:text-black transition-all duration-300"
              >
                X
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-violet-200/30 flex items-center justify-center text-violet-200 hover:bg-violet-200 hover:text-black transition-all duration-300"
              >
                G
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-violet-200/30 flex items-center justify-center text-violet-200 hover:bg-violet-200 hover:text-black transition-all duration-300"
              >
                I
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-violet-200/20 mt-10 pt-6">
          <p className="text-center text-violet-100/60 font-general">
            © 2025 ROBOTiX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer