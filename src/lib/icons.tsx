import React from "react";
import {
  Mail,
  Search,
  Menu,
  X,
  Moon,
  Sun,
  Clock,
  Tag,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Layers,
  Calendar,
  User,
  Edit,
  ArrowLeft,
  Share2,
  Bookmark,
  Zap,
  Shield,
  ShieldCheck,
  Heart,
  Filter,
  LayoutGrid,
  List,
  Loader2,
  ShoppingCart,
  Video,
  Film,
  Percent,
  GraduationCap,
  Banknote,
  Code,
  Binary,
  Lock,
  Fingerprint,
  Palette,
  FileText,
  FileUser,
  SearchCheck,
  FormInput,
  Type,
  StickyNote,
  Download,
  Printer,
  Trash2,
  Plus,
  Minus,
  Settings,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Star,
  Cake,
  Briefcase,
  RefreshCcw,
  Save,
  AlertCircle,
  AlertTriangle,
  Home,
  History,
  Scaling,
  QrCode,
  Database,
  Languages,
  Activity,
  Calculator,
  FileJson,
  CaseSensitive,
  Terminal,
  Box,
  Hash,
  Info,
  Copy,
  Check,
  BookOpen,
  Cpu,
  Award,
  Wrench,
  Book,
  Quote,
  Newspaper, Clapperboard, Tv, BookOpenText, LifeBuoy, Files, Scissors, ImagePlus, FileImage,
  LockKeyhole, ListChecks, Ruler, TextCursorInput, ListOrdered, HeartPulse, BadgePercent, ReceiptText,
  FileCode2, FileSearch, MailPlus, Contact, Timer, Link2, Contrast, SquareStack, Paintbrush,
} from "lucide-react";

// Brand icons were removed in lucide-react 1.x.x, so we use SVGs
const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4l11.733 16h4.267l-11.733-16z" />
    <path d="M4 20l6.768-6.768m2.464-2.464L20 4" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

// Fallback icon for missing ones
const Fallback = Sparkles;

export const Icons = {
  github: GithubIcon,
  mail: Mail || Fallback,
  linkedin: LinkedinIcon,
  twitter: XIcon,
  instagram: InstagramIcon,
  search: Search || Fallback,
  menu: Menu || Fallback,
  close: X || Fallback,
  moon: Moon || Fallback,
  sun: Sun || Fallback,
  clock: Clock || Fallback,
  tag: Tag || Fallback,
  arrowUpRight: ArrowUpRight || Fallback,
  arrowRight: ArrowRight || Fallback,
  sparkles: Sparkles || Fallback,
  trendingUp: TrendingUp || Fallback,
  layers: Layers || Fallback,
  calendar: Calendar || Fallback,
  user: User || Fallback,
  arrowLeft: ArrowLeft || Fallback,
  share: Share2 || Fallback,
  bookmark: Bookmark || Fallback,
  zap: Zap || Fallback,
  shield: Shield || Fallback,
  shieldCheck: ShieldCheck || Fallback,
  heart: Heart || Fallback,
  filter: Filter || Fallback,
  grid: LayoutGrid || Fallback,
  list: List || Fallback,
  loader: Loader2 || Fallback,
  shoppingCart: ShoppingCart || Fallback,
  video: Video || Fallback,
  film: Film || Fallback,
  percent: Percent || Fallback,
  graduationCap: GraduationCap || Fallback,
  banknote: Banknote || Fallback,
  code: Code || Fallback,
  binary: Binary || Fallback,
  lock: Lock || Fallback,
  fingerprint: Fingerprint || Fallback,
  palette: Palette || Fallback,
  fileText: FileText || Fallback,
  fileUser: FileUser || Fallback,
  searchCheck: SearchCheck || Fallback,
  formInput: FormInput || Fallback,
  type: Type || Fallback,
  stickyNote: StickyNote || Fallback,
  download: Download || Fallback,
  printer: Printer || Fallback,
  trash: Trash2 || Fallback,
  plus: Plus || Fallback,
  minus: Minus || Fallback,
  settings: Settings || Fallback,
  chevronDown: ChevronDown || Fallback,
  chevronUp: ChevronUp || Fallback,
  chevronRight: ChevronRight || Fallback,
  checkCircle: CheckCircle2 || Fallback,
  xCircle: XCircle || Fallback,
  star: Star || Fallback,
  cake: Cake || Fallback,
  briefcase: Briefcase || Fallback,
  refresh: RefreshCcw || Fallback,
  refreshCcw: RefreshCcw || Fallback,
  save: Save || Fallback,
  alertCircle: AlertCircle || Fallback,
  alertTriangle: AlertTriangle || Fallback,
  home: Home || Fallback,
  history: History || Fallback,
  scaling: Scaling || Fallback,
  qrCode: QrCode || Fallback,
  database: Database || Fallback,
  languages: Languages || Fallback,
  activity: Activity || Fallback,
  calculator: Calculator || Fallback,
  fileJson: FileJson || Fallback,
  alphabetize: CaseSensitive || Fallback,
  terminal: Terminal || Fallback,
  box: Box || Fallback,
  hash: Hash || Fallback,
  info: Info || Fallback,
  copy: Copy || Fallback,
  check: Check || Fallback,
  edit: Edit || Fallback,
  bookOpen: BookOpen || Fallback,
  cpu: Cpu || Fallback,
  award: Award || Fallback,
  book: Book || Fallback,
  quote: Quote || Fallback,
  tool: Wrench || Fallback,
  facebook: FacebookIcon,
  newspaper: Newspaper, movies: Clapperboard, tv: Tv, comics: BookOpenText, support: LifeBuoy,
  files: Files, scissors: Scissors, imagePlus: ImagePlus, fileImage: FileImage,
  lockKeyhole: LockKeyhole, listChecks: ListChecks, ruler: Ruler, textCursor: TextCursorInput,
  listOrdered: ListOrdered, heartPulse: HeartPulse, badgePercent: BadgePercent, receipt: ReceiptText,
  fileCode: FileCode2, fileSearch: FileSearch, mailPlus: MailPlus, contact: Contact, timer: Timer,
  link: Link2, contrast: Contrast, squareStack: SquareStack, paintbrush: Paintbrush,
};

/** Shared visual labels for journal sections; decorative, with adjacent text. */
export function TopicIcon({ topic, size = 16 }: {topic: string; size?: number}) {
  const key = topic.toLowerCase();
  const Icon = key === "ai" ? Icons.cpu : key === "coding" ? Icons.code
    : key === "film" ? Icons.film : key === "drama" ? Icons.video
    : key === "health" ? Icons.heart : key === "shopping" ? Icons.shoppingCart
    : key === "news" ? Icons.fileText : key === "all" ? Icons.grid : Icons.bookOpen;
  return <Icon size={size} aria-hidden="true" />;
}

export function topicLabel(topic: string) {
  const key = topic.toLowerCase();
  return key === "film" ? "Movies" : key === "drama" ? "Web series" : topic;
}
