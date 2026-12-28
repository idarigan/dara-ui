// ========================================
// DARA UI - Main Entry Point
// ========================================

import { startGlowLayer } from "./components/shared/glowLayer";

// ----- Core Components -----
export { Button } from "./components/Button/Button";
export type { ButtonProps } from "./components/Button/Button";

export { IconButton, Toggle } from "./components/IconButton";
export type { IconButtonProps, IconButtonColor } from "./components/IconButton";

export { Badge } from "./components/Badge/Badge";
export type { BadgeProps } from "./components/Badge/Badge";

export { Input } from "./components/Input/Input";
export type { InputProps } from "./components/Input/Input";

export { Textarea } from "./components/Textarea/Textarea";
export type { TextareaProps } from "./components/Textarea/Textarea";

export { Card } from "./components/Card/Card";
export type { CardProps } from "./components/Card/Card";

export { Tabs } from "./components/Tabs/Tabs";
export type { TabsProps, TabItem } from "./components/Tabs/Tabs";

export { Accordion } from "./components/Accordion/Accordion";
export type {
  AccordionProps,
  AccordionItem,
} from "./components/Accordion/Accordion";

export { Dropdown } from "./components/Dropdown/Dropdown";
export type {
  DropdownProps,
  DropdownOption,
} from "./components/Dropdown/Dropdown";

export { Modal } from "./components/Modal/Modal";
export type { ModalProps } from "./components/Modal/Modal";

export { Tag } from "./components/Tag/Tag";
export type { TagProps, TagVariant } from "./components/Tag/Tag";

export { Divider, Separator } from "./components/Divider";
export type { DividerProps } from "./components/Divider";

export { Table } from "./components/Table";
export type {
  TableProps,
  TableColumn,
  TableSort,
  SortDirection,
} from "./components/Table";

// ----- Form Components -----
export { Checkbox } from "./components/Checkbox/Checkbox";
export type { CheckboxProps } from "./components/Checkbox/Checkbox";

export { Switch } from "./components/Switch/Switch";
export type { SwitchProps } from "./components/Switch/Switch";

export { Radio } from "./components/Radio/Radio";
export type { RadioProps } from "./components/Radio/Radio";

export { Range } from "./components/Range/Range";
export type { RangeProps } from "./components/Range/Range";

// ----- Layout Components -----
export { Navbar } from "./components/Navbar";
export type { NavbarProps, NavLink } from "./components/Navbar";

export { Sidebar } from "./components/Sidebar/Sidebar";
export type {
  SidebarProps,
  SidebarItem,
  SidebarGroup,
} from "./components/Sidebar/Sidebar";

export { Footer } from "./components/Footer/Footer";
export type {
  FooterProps,
  FooterColumn,
  FooterVariant,
} from "./components/Footer/Footer";

export { SocialMedia } from "./components/SocialMedia/SocialMedia";
export type {
  SocialMediaProps,
  SocialLink,
} from "./components/SocialMedia/SocialMedia";

export { BackToTop } from "./components/BackToTop/BackToTop";
export type { BackToTopProps } from "./components/BackToTop/BackToTop";

export { Breadcrumbs } from "./components/Breadcrumbs/Breadcrumbs";
export type {
  BreadcrumbsProps,
  BreadcrumbItem,
} from "./components/Breadcrumbs/Breadcrumbs";

export { Pagination } from "./components/Pagination/Pagination";
export type { PaginationProps } from "./components/Pagination/Pagination";

export { SearchDialog, SearchTrigger } from "./components/SearchDialog";
export type {
  SearchDialogProps,
  SearchItem,
  SearchTriggerProps,
} from "./components/SearchDialog";

// ----- Toast -----
export {
  Toast,
  ToastContainer,
  ToastProvider,
  useToast,
  useOptionalToast,
} from "./components/Toast";
export type { ToastProps, ToastType, ToastOptions } from "./components/Toast";

// ----- Avatar -----
export { Avatar } from "./components/Avatar/Avatar";
export type { AvatarProps } from "./components/Avatar/Avatar";

// ----- Tooltip -----
export { Tooltip } from "./components/Tooltip/Tooltip";
export type {
  TooltipProps,
  TooltipPlacement,
} from "./components/Tooltip/Tooltip";

// ----- Progress -----
export { Progress } from "./components/Progress/Progress";
export type { ProgressProps } from "./components/Progress/Progress";

// ----- Loading & Empty States -----
export {
  Skeleton,
  SkeletonText,
  SkeletonCard,
  SkeletonArticle,
} from "./components/Skeleton";
export type {
  SkeletonProps,
  SkeletonTextProps,
  SkeletonCardProps,
  SkeletonArticleProps,
} from "./components/Skeleton";

export { EmptyState } from "./components/EmptyState";
export type {
  EmptyStateProps,
  EmptyStateVariant,
} from "./components/EmptyState";

// ----- Announcement -----
export { AnnouncementBanner } from "./components/AnnouncementBanner";
export type {
  AnnouncementBannerProps,
  WelcomeModalOptions,
} from "./components/AnnouncementBanner";

// ----- Product & Blog Cards -----
export { ProductCard } from "./components/ProductCard/ProductCard";
export type { ProductCardProps } from "./components/ProductCard/ProductCard";

export { Price } from "./components/Price/Price";
export type { PriceProps, Currency } from "./components/Price/Price";

export { BlogCard } from "./components/BlogCard/BlogCard";
export type { BlogCardProps } from "./components/BlogCard/BlogCard";

// ----- Article Components -----
export { Prose } from "./components/Prose";
export type { ProseProps } from "./components/Prose";

export { CodeBlock } from "./components/CodeBlock";
export type { CodeBlockProps } from "./components/CodeBlock";

export { Callout, Blockquote } from "./components/Callout";
export type { CalloutProps, BlockquoteProps } from "./components/Callout";

export { PostHeader } from "./components/PostHeader";
export type {
  PostHeaderProps,
  PostHeaderAuthor,
  PostHeaderTag,
} from "./components/PostHeader";

export { ReadingProgress } from "./components/ReadingProgress";
export type { ReadingProgressProps } from "./components/ReadingProgress";

export { TableOfContents } from "./components/TableOfContents";
export type {
  TableOfContentsProps,
  TocItem,
} from "./components/TableOfContents";

export { ImageZoom } from "./components/ImageZoom";
export type { ImageZoomProps } from "./components/ImageZoom";

export { ReaderControls } from "./components/ReaderControls";
export type {
  ReaderControlsProps,
  ReaderSettings,
  ReaderWidth,
} from "./components/ReaderControls";

// ----- Engagement Components -----
export { AuthorCard } from "./components/AuthorCard";
export type { AuthorCardProps, AuthorLink } from "./components/AuthorCard";

export { ShareBar } from "./components/ShareBar";
export type { ShareBarProps, SharePlatform } from "./components/ShareBar";

export { PostNav } from "./components/PostNav";
export type { PostNavProps, PostNavLink } from "./components/PostNav";

export { Carousel } from "./components/Carousel";
export type { CarouselProps, CarouselPerView } from "./components/Carousel";

export { Comments } from "./components/Comments";
export type {
  CommentsProps,
  CommentData,
  CommentAuthor,
  CommentSubmit,
} from "./components/Comments";

export { NewsletterCTA } from "./components/NewsletterCTA";
export type { NewsletterCTAProps } from "./components/NewsletterCTA";

export { ReactionBar } from "./components/ReactionBar";
export type {
  ReactionBarProps,
  Reaction,
  ReactionOption,
} from "./components/ReactionBar";

// ----- Theme & Language Changers -----
export {
  ThemeProvider,
  ThemeChanger,
  useTheme,
  BUILT_IN_THEMES,
} from "./components/ThemeChanger";
export type {
  ThemeChangerProps,
  ThemeOption,
  ThemeProviderProps,
  ThemeContextValue,
  BuiltInTheme,
  ThemeInput,
} from "./components/ThemeChanger";

export {
  LanguageChanger,
  I18nProvider,
  useI18n,
  DEFAULT_LANGUAGES,
} from "./components/LanguageChanger";
export type {
  LanguageChangerProps,
  LanguageOption,
  I18nProviderProps,
  I18nContextValue,
} from "./components/LanguageChanger";

export { translations } from "./translations";

// ----- RPG/Specialty Components -----
export { CharacterCard } from "./components/CharacterCard/CharacterCard";
export type {
  CharacterCardProps,
  CharacterStat,
} from "./components/CharacterCard/CharacterCard";

export { QuestCard } from "./components/QuestCard/QuestCard";
export type { QuestCardProps } from "./components/QuestCard/QuestCard";

export { StatsWidget } from "./components/StatsWidget/StatsWidget";
export type {
  StatsWidgetProps,
  StatsWidgetData,
} from "./components/StatsWidget/StatsWidget";

export { XPBar } from "./components/XPBar/XPBar";
export type { XPBarProps, RankTier } from "./components/XPBar/XPBar";

// ----- Visual Effects -----
export { Particles } from "./components/Particles/Particles";
export type { ParticlesProps } from "./components/Particles/Particles";

export { Rain } from "./components/Rain/Rain";
export type { RainProps } from "./components/Rain/Rain";

export { Tetris } from "./components/Tetris/Tetris";
export type { TetrisProps } from "./components/Tetris/Tetris";

export { Matrix } from "./components/Matrix/Matrix";
export type { MatrixProps } from "./components/Matrix/Matrix";

export { Globe } from "./components/Globe/Globe";
export type { GlobeProps } from "./components/Globe/Globe";

export { Topography } from "./components/Topography/Topography";
export type { TopographyProps } from "./components/Topography/Topography";

export { GlowBackdrop } from "./components/GlowBackdrop/GlowBackdrop";
export type { GlowBackdropProps } from "./components/GlowBackdrop/GlowBackdrop";

export { AuroraBlobs } from "./components/AuroraBlobs/AuroraBlobs";
export type { AuroraBlobsProps } from "./components/AuroraBlobs/AuroraBlobs";

export { GradientRing } from "./components/GradientRing/GradientRing";
export type { GradientRingProps } from "./components/GradientRing/GradientRing";

export { NoiseOverlay } from "./components/NoiseOverlay/NoiseOverlay";
export type { NoiseOverlayProps } from "./components/NoiseOverlay/NoiseOverlay";

// ----- Custom Cursor -----
export { CustomCursor } from "./components/CustomCursor/CustomCursor";
export type {
  CustomCursorProps,
  CursorImage,
} from "./components/CustomCursor/CustomCursor";

// ----- Scroll Reveal & Page Loader -----
export { ScrollReveal, useScrollReveal } from "./components/ScrollReveal";
export type {
  ScrollRevealProps,
  ScrollRevealAnimation,
  UseScrollRevealOptions,
} from "./components/ScrollReveal";

export {
  PageLoader,
  PageLoaderProvider,
  usePageLoader,
} from "./components/PageLoader";
export type {
  PageLoaderProps,
  LoaderShape,
  PageLoaderOptions,
} from "./components/PageLoader";

// ----- Hooks -----
export { default as useDirection } from "./hooks/useDirection";
export type { Direction } from "./hooks/useDirection";

// ----- Glow Layer -----
export { default as useGlowLayer } from "./hooks/useGlowLayer";
export {
  startGlowLayer,
  refreshGlowLayer,
} from "./components/shared/glowLayer";

startGlowLayer();

// ----- Default Favicon -----
export { applyDefaultFavicon } from "./components/shared/defaultFavicon";

// ----- Metadata -----
export const version: string = __DARA_VERSION__;

// ----- Deafult Icons -----
export * from "./components/Icons";
