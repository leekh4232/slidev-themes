// 「메밀꽃 필 무렵」 장면 묶음: 달 · 언덕 · 메밀꽃 · 가지 · 나귀 · 물방앗간 · 개울
import type { Scenes } from './scenes'
import { BLUE, GREEN, INK, ORANGE, PINK, SKY, WHITE, YELLOW, bloom, buckwheat, cut, donkey, frond, leaf, mill, moon, pane, person, strip, tent } from './pieces'

export default {
  cover: { bg: 'blue', art: [
    ['up', moon(935, 232, 172, YELLOW)],
    ['down', cut('M573 720C627 533 800 440 973 496S1200 440 1280 387V720z', PINK)],
    ['down', cut('M693 720C747 603 920 560 1067 603S1227 587 1280 560V720z', ORANGE)],
    ['down', frond(765, 735, 350, -10, GREEN)],
    ['down', frond(1180, 735, 420, 8, WHITE)],
    ['down', frond(985, 735, 240, -4, BLUE)],
    ['left', bloom(650, 612, 56, WHITE, YELLOW, 10)],
    ['down', bloom(872, 640, 46, WHITE, YELLOW, 30)],
    ['right', bloom(1066, 432, 50, WHITE, BLUE, 5)],
  ] },
  section1: { bg: 'pink', art: [
    ['up', moon(905, 285, 205, WHITE)],
    ['down', cut('M0 612C180 540 420 566 640 534S1060 500 1280 556V720H0z', ORANGE)],
    ['left', donkey(880, 556, 1.14, BLUE, YELLOW, INK)],
    ['down', cut('M0 684C220 636 520 690 760 652S1120 640 1280 668V720H0z', GREEN)],
    ['down', buckwheat(1170, 712, 230, 6, INK, BLUE)],
    ['down', buckwheat(560, 712, 170, -8, INK, BLUE)],
    ['left', bloom(170, 640, 38, WHITE, YELLOW, 12)],
    ['left', bloom(330, 676, 28, YELLOW, ORANGE, 40)],
  ] },
  section2: { bg: 'orange', art: [
    ['up', moon(915, 270, 200, YELLOW)],
    ['down', cut('M0 676C200 630 460 664 640 640S1040 622 1280 650V720H0z', PINK)],
    ['down', frond(860, 520, 300, -44, PINK)],
    ['down', frond(960, 520, 310, 40, WHITE)],
    ['down', frond(905, 520, 420, -5, GREEN)],
    ['down', cut('M612 612L632 424 1188 424 1208 614C1080 586 960 598 906 650 850 598 740 586 612 612z', BLUE)
      + cut('M904 622C846 574 750 562 634 580L650 408C746 390 846 402 904 452z', WHITE)
      + cut('M908 622C964 574 1066 562 1186 582L1170 410C1068 390 964 402 908 452z', WHITE)
      + strip('M690 452C750 446 810 454 856 480M690 492C750 486 810 494 856 520M960 480C1010 454 1066 446 1126 454M960 520C1010 494 1066 486 1100 490', SKY, 12)],
    ['right', bloom(1120, 200, 46, WHITE, BLUE, 12)],
    ['left', bloom(720, 235, 38, YELLOW, BLUE, 30)],
    ['down', bloom(240, 672, 36, WHITE, ORANGE, 5)],
  ] },
  side: { bg: 'paper', art: [
    ['right', cut('M838-10C826 150 850 300 834 470S846 650 838 730H1290V-10z', YELLOW)],
    ['up', moon(1160, 98, 82, ORANGE)],
    ['up', bloom(950, 112, 46, WHITE, BLUE, 8)],
    ['down', cut('M837 652C930 576 1060 610 1150 580S1250 566 1290 548V730H838z', PINK)],
    ['down', frond(925, 740, 210, -6, GREEN)],
    ['down', buckwheat(1080, 735, 200, 3, INK, BLUE)],
    ['down', frond(1215, 740, 230, 7, BLUE)],
    ['left', cut('M0 672C120 646 260 694 400 676S640 668 760 730H0z', SKY)],
    ['left', bloom(110, 668, 34, ORANGE, WHITE, 20)],
  ] },
  road: { bg: 'sky', art: [
    ['up', moon(742, 528, 42, YELLOW)],
    ['down', cut('M0 612C140 566 300 592 470 576S760 540 930 600 1150 566 1280 588V720H0z', GREEN)],
    ['down', cut('M812 582C850 620 790 660 752 720H966C980 680 926 640 902 594z', BLUE) + strip('M826 630C846 622 862 640 890 630M806 676C832 666 852 688 896 674', WHITE, 7)],
    ['left', tent(180, 650, 0.95, PINK, WHITE, INK)],
    ['left', donkey(368, 654, 0.5, BLUE, YELLOW, INK)],
    ['down', mill(612, 652, 0.82, WHITE, ORANGE, INK)],
    ['down', cut('M0 672C200 636 380 676 560 660S700 672 756 720H0zM962 720C1040 690 1180 668 1280 680V720z', ORANGE)],
    ['right', cut('M968 720C1010 670 1092 652 1080 584L1098 582C1134 650 1096 690 1090 720z', WHITE)],
    ['down', frond(1180, 735, 215, -4, BLUE)],
    ['down', buckwheat(1122, 714, 110, 4, INK, BLUE)],
  ] },
  people: { bg: 'yellow', art: [
    ['up', moon(1175, 8, 118, WHITE)],
    ['left', cut('M96 296C170 270 390 270 452 296z', GREEN) + mill(256, 288, 0.66, WHITE, ORANGE, BLUE)],
    ['right', cut('M905 566C980 546 1140 546 1204 566z', GREEN) + donkey(1030, 560, 0.38, BLUE, ORANGE, INK)],
    ['left', frond(170, 580, 150, -10, GREEN) + bloom(262, 520, 34, PINK, WHITE, 10) + bloom(336, 552, 24, WHITE, ORANGE, 30)],
    ['down', cut('M0 690C200 660 420 700 640 680S1060 664 1280 684V720H0z', PINK)],
    ['down', bloom(1120, 680, 28, WHITE, BLUE, 12)],
  ] },
  quote: { bg: 'paper', art: [
    ['up', cut('M0-20H1280V117C1147 75 1067 171 933 152S747 45 600 88 333 171 200 117 53 147 0 117z', PINK)],
    ['right', moon(1118, 540, 134, YELLOW)],
    ['down', frond(1022, 745, 210, -8, GREEN)],
    ['down', frond(1206, 745, 290, 8, BLUE)],
    ['down', bloom(1100, 650, 52, ORANGE, WHITE)],
    ['up', bloom(853, 58, 44, WHITE, BLUE, 8)],
    ['up', bloom(160, 52, 38, YELLOW, WHITE, 20)],
  ] },
  cards: { bg: 'paper', art: [
    ['left', pane(88, 150, 339, 170, YELLOW, moon(248, 78, 58, WHITE) + frond(76, 180, 168, -5, GREEN) + bloom(172, 134, 34, WHITE, ORANGE, 8))],
    ['up', pane(471, 150, 339, 170, PINK, cut('M96 176C126 74 164 54 166 14L206 17C208 58 252 80 276 176z', BLUE) + bloom(66, 58, 34, WHITE, YELLOW, 5) + frond(306, 180, 128, 8, GREEN))],
    ['right', pane(853, 150, 339, 170, SKY, cut('M-5 150C60 96 140 124 200 116S300 84 345 92V175H-5z', ORANGE) + moon(58, 48, 30, YELLOW) + donkey(170, 136, 0.36, BLUE, WHITE, INK) + frond(304, 178, 118, 6, GREEN))],
    ['up', bloom(1150, 74, 36, ORANGE, WHITE, 14) + leaf(1092, 104, 74, -50, GREEN)],
  ] },
  pair: { bg: 'paper', art: [
    ['left', pane(88, 150, 552, 410, SKY, person(428, 336, 1.15, ORANGE, WHITE) + person(396, 304, 0.86, YELLOW, WHITE, -14)
      + cut('M0 290C70 262 130 312 210 284S360 262 430 290 520 272 556 284V414H0z', BLUE) + strip('M50 340C90 324 120 356 166 338M250 368C296 350 330 384 384 364M420 332C450 320 480 344 520 330', WHITE, 9) + moon(92, 394, 26, GREEN) + moon(226, 402, 18, ORANGE))],
    ['right', pane(640, 150, 552, 410, PINK, cut('M-4 330C100 262 220 300 330 276S480 250 556 262V414H-4z', WHITE)
      + person(420, 330, 1.15, BLUE, YELLOW) + person(486, 334, 0.72, GREEN, YELLOW) + strip('M344 352h12M300 370h12M250 366h12M206 384h12M156 380h12', SKY, 10)
      + [[340, 60, 9], [410, 118, 7], [470, 46, 10], [520, 130, 8], [380, 190, 7], [516, 204, 6]].map(([x, y, r]) => moon(x, y, r, WHITE)).join(''))],
    ['up', bloom(1140, 78, 38, ORANGE, WHITE, 10) + leaf(1086, 112, 78, -52, GREEN)],
    ['down', cut('M0 700C240 672 520 704 760 690S1120 676 1280 690V720H0z', YELLOW)],
  ] },
  finish: { bg: 'blue', art: [
    ['up', moon(1100, 190, 128, YELLOW)],
    ['down', cut('M808 720C860 596 960 552 1080 566S1230 530 1290 508V730H808z', PINK)],
    ['right', donkey(1050, 590, 0.68, WHITE, ORANGE, INK)],
    ['down', cut('M880 720C960 646 1080 628 1160 646S1260 628 1290 618V730H880z', ORANGE)],
    ['down', frond(905, 735, 200, -8, GREEN)],
    ['down', buckwheat(1190, 725, 190, 5, INK, BLUE)],
    ['down', bloom(1016, 676, 34, WHITE, YELLOW, 15)],
  ] },
  page: { bg: 'paper', art: [
    ['up', cut('M940-10C980 60 1080 40 1140 78S1250 104 1290 84V-10z', YELLOW)],
    ['up', bloom(1196, 52, 38, WHITE, BLUE, 8)],
    ['down', cut('M0 700C240 676 520 704 760 690S1120 672 1280 684V720H0z', PINK)],
  ] },
} satisfies Scenes
