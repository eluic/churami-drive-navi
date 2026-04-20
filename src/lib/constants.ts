// カラーパレット
export const COLORS = {
  turquoise: '#0ABAB5',
  coral: '#FF6B6B',
  sand: '#FFF5E6',
  palm: '#2D8B4E',
  sunset: '#FFB347',
  white: '#FFFFFF',
  dark: '#1A1A2E',
  gray: '#6B7280',
  lightGray: '#F3F4F6',
} as const

// スポットカテゴリ
export const SPOT_CATEGORIES = [
  { id: 'all', label: 'すべて', emoji: '🌴' },
  { id: 'beach', label: 'ビーチ', emoji: '🏖️' },
  { id: 'nature', label: '自然', emoji: '🌿' },
  { id: 'food', label: 'グルメ', emoji: '🍽️' },
  { id: 'culture', label: '文化', emoji: '🏛️' },
  { id: 'activity', label: 'アクティビティ', emoji: '🤿' },
  { id: 'view', label: '絶景', emoji: '📸' },
] as const

// エリア
export const AREAS = [
  { id: 'all', label: 'すべて' },
  { id: 'north', label: '北部' },
  { id: 'central', label: '中部' },
  { id: 'south', label: '南部' },
  { id: 'island', label: '離島' },
] as const

// オプション品カテゴリ
export const OPTION_CATEGORIES = [
  { id: 'all', label: 'すべて', emoji: '📦' },
  { id: 'cooling', label: '冷感', emoji: '❄️' },
  { id: 'baby', label: 'ベビー', emoji: '👶' },
  { id: 'outdoor', label: 'アウトドア', emoji: '⛺' },
  { id: 'gadget', label: 'ガジェット', emoji: '📱' },
  { id: 'car', label: '車内', emoji: '🚗' },
  { id: 'other', label: 'その他', emoji: '🎁' },
] as const

// コースタイプ
export const COURSE_TYPES = [
  { id: 'classic', label: '王道コース', emoji: '👑', color: '#FFB347' },
  { id: 'scenic', label: '絶景コース', emoji: '🌊', color: '#0ABAB5' },
  { id: 'gourmet', label: 'グルメコース', emoji: '🍜', color: '#FF6B6B' },
  { id: 'family', label: 'ファミリー', emoji: '👨‍👩‍👧‍👦', color: '#2D8B4E' },
] as const
