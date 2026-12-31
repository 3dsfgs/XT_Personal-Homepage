import { profiles } from "./recap-people";
import { recapApril } from "./recap-april";
import { recapBoat } from "./recap-boat";
import { recapFriends, recapTalk } from "./recap-followup";
import { recapGarden } from "./recap-garden";
import { recapTrain } from "./recap-train";

const game = `<svg class="recap-scene-art recap-scene-art-game" viewBox="0 0 560 160" role="img" aria-label="独立游戏的十四天剧情在第十四天停住"><path class="scene-game-path" d="M28 116h360c44 0 44-72 88-72h54"/><g class="scene-game-dots">${Array.from({ length: 14 }, (_, index) => `<circle cx="${42 + index * 25}" cy="116" r="${index === 13 ? 6 : 3}" class="${index === 13 ? "is-last" : ""}" />`).join("")}</g><path class="scene-stop-mark" d="M482 26v56m-13-43 13-13 13 13"/><text class="scene-caption" x="28" y="38">剧情进度 · 第 14 天</text></svg>`;

const illustrations: Record<string, { kind: string; drawing: string }> = {
  "四月：深夜偷溜": { kind: "april", drawing: recapApril },
  "五月：广东之行": { kind: "train", drawing: recapTrain },
  "六月：北海公园的船": { kind: "boat", drawing: recapBoat },
  "十月：朋友来北京": { kind: "friends", drawing: recapFriends },
  "独立游戏": { kind: "game", drawing: game },
  "线下活动": { kind: "talk", drawing: recapTalk },
};

function figure(kind: string, drawing: string) {
  return '<figure class="recap-illustration recap-illustration-' + kind + '">' +
    drawing + "</figure>";
}

// Keep the art in the initial article, including when JavaScript or motion is off.
export function addRecapIllustrations(html: string) {
  return html
    .replace("</h1>", '</h1><svg aria-hidden="true" width="0" height="0" style="position:absolute">' + profiles + "</svg>")
    .replace(/<h3\b[^>]*>([^<]*)<\/h3>/g, (heading, title: string) => {
      const illustration = illustrations[title.trim()];
      if (!illustration) return heading;
      return heading + figure(illustration.kind, illustration.drawing);
    })
    .replace(/<p\b[^>]*>在院子里喝茶、晒太阳、种花、见朋友、听歌/, (start) =>
      figure("garden", recapGarden) + start
    )
    .replace(/<p\b[^>]*>---<\/p>/g, '<hr class="recap-divider">');
}
