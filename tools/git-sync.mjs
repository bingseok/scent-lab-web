// 머지 후 로컬 정리: main 최신화 + 원격에서 지워진 브랜치 삭제. 사용: npm run sync
import { execFileSync } from "node:child_process";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();

git("switch", "main");
git("pull", "--prune");
for (const line of git("branch", "-vv").split("\n")) {
  const m = line.match(/^\s+(\S+)\s+\S+\s+\[[^\]]+: gone\]/);
  if (m) {
    git("branch", "-D", m[1]); // squash 머지라 -d 로는 병합 여부를 판단 못 함
    console.log("deleted", m[1]);
  }
}
