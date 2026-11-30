import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { theme } from "./theme";
import { Beat, BoardTrack, VERTICAL } from "./board/Board";
import { Paper } from "./board/Paper";
import { Captions } from "./components/Captions";
import { SH01 } from "./scenes/SH01";
import { SH02 } from "./scenes/SH02";
import { SH03, SH04, SH05, SH06 } from "./scenes/EP3Shorts";
import { SH07, SH08, SH09, SH10 } from "./scenes/EP6Shorts";
import { SH11, SH12, SH13, SH14 } from "./scenes/EP7Shorts";
import { SH15, SH16, SH17, SH18 } from "./scenes/EP8Shorts";
import { SH19, SH20, SH21, SH22 } from "./scenes/EP9Shorts";
import { SH23, SH24, SH25, SH26 } from "./scenes/EP10Shorts";
import { SH27, SH28 } from "./scenes/EP12Shorts";
import { SH29 } from "./scenes/EP13Shorts";
import { SH30, SH31 } from "./scenes/EP14Shorts";
import { TIMING } from "./timing";
import { ShortId } from "./timeline";

const SHORTS: Record<ShortId, { beats: Beat[]; label: string }> = {
  // Teaser ringkasan wawancara The Diary Of A CEO.
  SH01: { beats: SH01, label: "The Diary Of A CEO × Dr. Roman Yampolskiy" },
  // Teaser Episode 2.
  SH02: { beats: SH02, label: "Ex-OpenAI insider · AI 2027" },
  // Episode 3: Robert Greene.
  SH03: { beats: SH03, label: "Robert Greene · the dark side" },
  SH04: { beats: SH04, label: "Robert Greene · seduction" },
  SH05: { beats: SH05, label: "Robert Greene · mastery" },
  SH06: { beats: SH06, label: "Robert Greene · the stroke" },
  // AI & krisis matematika (Lex Fridman Podcast #503).
  SH07: { beats: SH07, label: "Lex Fridman Podcast · AI & math" },
  SH08: { beats: SH08, label: "Lex Fridman Podcast · AI & math" },
  SH09: { beats: SH09, label: "Lex Fridman Podcast · AI & students" },
  SH10: { beats: SH10, label: "Lex Fridman Podcast · AI & your job" },
  // Robert Pape × The Diary of a CEO.
  SH11: { beats: SH11, label: "Diary of a CEO · Robert Pape" },
  SH12: { beats: SH12, label: "Diary of a CEO · Robert Pape" },
  SH13: { beats: SH13, label: "Diary of a CEO · Robert Pape" },
  SH14: { beats: SH14, label: "Diary of a CEO · Robert Pape" },
  SH15: { beats: SH15, label: "Diary of a CEO · Ed Zitron" },
  SH16: { beats: SH16, label: "Diary of a CEO · Ed Zitron" },
  SH17: { beats: SH17, label: "Diary of a CEO · Ed Zitron" },
  SH18: { beats: SH18, label: "Diary of a CEO · Ed Zitron" },
  SH19: { beats: SH19, label: "Diary of a CEO · Mark Cuban" },
  SH20: { beats: SH20, label: "Diary of a CEO · Mark Cuban" },
  SH21: { beats: SH21, label: "Diary of a CEO · Mark Cuban" },
  SH22: { beats: SH22, label: "Diary of a CEO · Mark Cuban" },
  SH23: { beats: SH23, label: "Better Offline · Ed Zitron" },
  SH24: { beats: SH24, label: "Better Offline · Ed Zitron" },
  SH25: { beats: SH25, label: "Better Offline · Ed Zitron" },
  SH26: { beats: SH26, label: "Better Offline · Ed Zitron" },
  SH27: { beats: SH27, label: "Big Technology · Marcus vs Levie" },
  SH28: { beats: SH28, label: "Big Technology · the bull case" },
  SH29: { beats: SH29, label: "Prof G Markets · Aswath Damodaran" },
  SH30: { beats: SH30, label: "Hard Fork · Stephen Witt" },
  SH31: { beats: SH31, label: "Pivot · Scott Galloway" },
};

// YouTube Shorts 1080×1920.
export const ShortsVideo: React.FC<{ id: ShortId }> = ({ id }) => (
  <AbsoluteFill>
    <Paper />
    <Audio src={staticFile(`${id}.mp3`)} />
    <BoardTrack scene={id} timing={TIMING[id]} beats={SHORTS[id].beats} layout={VERTICAL} />
    <div
      style={{
        position: "absolute",
        top: 70,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: theme.hand,
        fontSize: 46,
        color: theme.ink,
      }}
    >
      <span style={{ backgroundColor: `${theme.yellow}cc`, padding: "4px 18px", borderRadius: 8 }}>{SHORTS[id].label}</span>
    </div>
    <Captions timing={TIMING[id]} bottom={420} fontSize={56} maxWidth={940} />
  </AbsoluteFill>
);
