import { IconType } from "react-icons";

import {
  HiOutlineLink,
  HiArrowTopRightOnSquare,
  HiEnvelope,
  HiCalendarDays,
  HiArrowRight,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineRocketLaunch,
} from "react-icons/hi2";

import {
  PiHouseDuotone,
  PiUserCircleDuotone,
  PiGridFourDuotone,
  PiBookBookmarkDuotone,
  PiImageDuotone,
  PiFileCSharp,
} from "react-icons/pi";

import {
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiPython,
  SiMongodb,
  SiSelenium,
  SiCypress,
} from "react-icons/si";

import {
  FaGithub,
  FaLinkedin,
  FaGears,
  FaCubes,
  FaPuzzlePiece,
  FaSquareRss
} from "react-icons/fa6";

import {
  BiChart,
  BiChat,
  BiCode,
  BiLogoGithub,
  BiLogoJavascript,
  BiLogoTypescript,
  BiServer,
  BiUser,
  BiWifi,
  BiTestTube,
} from "react-icons/bi";

import { BsDatabase } from "react-icons/bs";
import { FaLinux, FaJava, FaRobot } from "react-icons/fa";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { MdTerminal } from "react-icons/md";

export const iconLibrary: Record<string, IconType> = {
  arrowRight: HiArrowRight,
  email: HiEnvelope,
  globe: HiOutlineGlobeAsiaAustralia,
  person: PiUserCircleDuotone,
  grid: PiGridFourDuotone,
  book: PiBookBookmarkDuotone,
  openLink: HiOutlineLink,
  calendar: HiCalendarDays,
  home: PiHouseDuotone,
  gallery: PiImageDuotone,
  github: FaGithub,
  githubAlt: BiLogoGithub,
  linkedin: FaLinkedin,
  arrowUpRightFromSquare: HiArrowTopRightOnSquare,
  rocket: HiOutlineRocketLaunch,
  javascript: BiLogoJavascript,
  typescript: BiLogoTypescript,
  code: BiCode,
  server: BiServer,
  database: BsDatabase,
  linux: FaLinux,
  react: SiReact,
  tailwind: SiTailwindcss,
  nodedotjs: SiNodedotjs,
  python: SiPython,
  mongodb: SiMongodb,
  csharp: PiFileCSharp,
  java: FaJava,
  cypress: SiCypress,
  selenium: SiSelenium,
  test: BiTestTube,
  robot: FaRobot,
  terminal: MdTerminal,
  gears: FaGears,
  wifi: BiWifi,
  cubes: FaCubes,
  user: BiUser,
  chart: BiChart,
  lightning: HiOutlineLightningBolt,
  chat: BiChat,
  puzzle: FaPuzzlePiece,
  rss: FaSquareRss
};

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;
