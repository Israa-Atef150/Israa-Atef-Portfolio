import {
  SiJavascript, SiHtml5, SiCss, SiReact, SiReactrouter, SiAxios,
  SiTailwindcss, SiBootstrap, SiJson, SiGit, SiGithub, SiPostman,
  SiVite, SiNpm, SiFigma, SiRedux, SiNodedotjs, SiExpress, SiMongodb,
  SiFirebase, SiJsonwebtokens,
} from 'react-icons/si'
import { Globe, Database, Sparkles } from 'lucide-react'
import useReveal from '../useReveal'

const techStack = [
  { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
  { name: 'HTML5', Icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS3', Icon: SiCss, color: '#1572B6' },
  { name: 'React.js', Icon: SiReact, color: '#61DAFB' },
  { name: 'Redux Toolkit', Icon: SiRedux, color: '#764ABC' },
  { name: 'React Router', Icon: SiReactrouter, color: '#CA4245' },
  { name: 'Axios', Icon: SiAxios, color: '#5A29E4' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38BDF8' },
  { name: 'Bootstrap', Icon: SiBootstrap, color: '#7952B3' },
  { name: 'Vite', Icon: SiVite, color: '#BD34FE' },
  { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'Express.js', Icon: SiExpress, color: '#A0A0A0' },
  { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
  { name: 'Firebase', Icon: SiFirebase, color: '#FFCA28' },
  { name: 'REST APIs', Icon: Globe, color: '#34D399' },
  { name: 'JWT Auth', Icon: SiJsonwebtokens, color: '#EC4899' },
  { name: 'JSON', Icon: SiJson, color: '#F59E0B' },
  { name: 'Local Storage', Icon: Database, color: '#A78BFA' },
  { name: 'Git', Icon: SiGit, color: '#F05032' },
  { name: 'GitHub', Icon: SiGithub, color: '#8b8b95' },
  { name: 'Postman', Icon: SiPostman, color: '#FF6C37' },
  { name: 'npm', Icon: SiNpm, color: '#CB3837' },
  { name: 'Figma', Icon: SiFigma, color: '#F24E1E' },
  { name: 'AI Tools', Icon: Sparkles, color: '#A78BFA' },
]

function TechIcon({ name, Icon, color }) {
  return (
    <div
      className="flex items-center justify-center shrink-0 mx-9 group relative"
      title={name}
    >
      <Icon size={46} color={color} className="transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-110" />
      <span className="absolute -bottom-6 text-[10px] text-muted opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        {name}
      </span>
    </div>
  )
}

export default function TechStack() {
  const ref = useReveal()
  return (
    <section id="stack" className="py-24 border-t border-border overflow-hidden">
      <div ref={ref} className="fade-up max-w-6xl mx-auto px-6 mb-14">
        <div className="text-accent2 text-xs font-semibold tracking-widest uppercase mb-3">Tech Stack</div>
        <h2 className="text-3xl md:text-4xl font-bold">Tools I Work With</h2>
      </div>

      <div className="marquee-row marquee-mask">
        <div className="marquee-track">
          {[...techStack, ...techStack].map((t, i) => (
            <TechIcon key={`${t.name}-${i}`} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}
