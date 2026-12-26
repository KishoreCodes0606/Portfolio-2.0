import { FaJava } from 'react-icons/fa6'
import {
  SiAngular, SiC, SiCss, SiExpress, SiFigma, SiFirebase, SiFlask, SiGit, SiGithub, SiHtml5, SiJavascript,
  SiMongodb, SiMysql, SiNodedotjs, SiPostgresql, SiPostman, SiPython, SiReact, SiSqlite, SiTailwindcss, SiTypescript, SiVuedotjs,
} from 'react-icons/si'
import { TbApi, TbSql } from 'react-icons/tb'
import { VscVscode } from 'react-icons/vsc'

const icons = {
  HTML5: SiHtml5, CSS3: SiCss, JavaScript: SiJavascript, TypeScript: SiTypescript, 'React.js': SiReact,
  Angular: SiAngular, 'Node.js': SiNodedotjs, 'Express.js': SiExpress, 'REST APIs': TbApi,
  MongoDB: SiMongodb, PostgreSQL: SiPostgresql, MySQL: SiMysql, SQL: TbSql, Java: FaJava, C: SiC,
  Python: SiPython, Git: SiGit, GitHub: SiGithub, 'VS Code': VscVscode, Postman: SiPostman,
  'Vue.js': SiVuedotjs, 'Tailwind CSS': SiTailwindcss, Flask: SiFlask,
  SQLite: SiSqlite, Firebase: SiFirebase, Figma: SiFigma, 'MongoDB Compass': SiMongodb,
}

export const iconFor = (name) => icons[name]
