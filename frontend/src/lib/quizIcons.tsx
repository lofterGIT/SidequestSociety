// Icon-Mapping für Quiz-Antworten – ersetzt die Emojis durch Lucide-Icons
// Mapping basiert auf Antwort-Labels (Keyword-Match), damit das Sanity-Schema
// (das aktuell `emoji` als Feld führt) nicht verändert werden muss.

import {
  Tv, BookOpen, Gamepad2, Palette, Users,
  Library, Brain, Map, Hammer,
  Rocket, Eye, Ruler, Handshake,
  Moon, Mountain, Heart, Sparkles,
  Zap, Calendar, Flame,
  type LucideIcon,
} from 'lucide-react'

const labelToIcon: Array<[RegExp, LucideIcon]> = [
  // Q1: freier Abend
  [/serie|film/i, Tv],
  [/buch|podcast/i, BookOpen],
  [/spielen/i, Gamepad2],
  [/kreativ/i, Palette],
  [/freunde/i, Users],

  // Q2: Faszination
  [/geschichte|charakter/i, Library],
  [/strateg|problem/i, Brain],
  [/welt erkunden|entdecken/i, Map],
  [/erschaffen/i, Hammer],

  // Q3: Lernstil
  [/loslegen|ausprobieren/i, Rocket],
  [/zuschauen|nachmachen/i, Eye],
  [/verstehen/i, Ruler],
  [/anderen.*lernen/i, Handshake],

  // Q4: Motivation
  [/abschalten|alltag/i, Moon],
  [/verbessern|grenzen/i, Mountain],
  [/gemeinsam.*erinner/i, Heart],
  [/kreativität.*lauf/i, Sparkles],

  // Q5: Zeit
  [/spontan/i, Zap],
  [/regelmäßig/i, Calendar],
  [/eintauchen/i, Flame],
]

export function getQuizIcon(label: string): LucideIcon {
  const match = labelToIcon.find(([regex]) => regex.test(label))
  return match?.[1] ?? Sparkles
}
