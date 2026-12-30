import { marked } from "marked";
import { getContentMDFromGitHub } from "@/src/services/github";
import { TutorialProps, tutorialsListPerLanguage } from "./tutorialsList";

const ALL = Object.values(tutorialsListPerLanguage).flat();

/** Links between the files of the repository become links between the tutorials of the site. */
function siteLinks(html: string): string {
  return html.replace(/href="[^"]*?([^"/]+\.md)"/g, (match, file) => {
    const target = ALL.find((item) => item.pathFile?.endsWith(`/${file}`));
    return target ? `href="/tutorials/${target.id}"` : match;
  });
}

export async function getTutorialHtml(tutorial: TutorialProps): Promise<string> {
  const { content, username, repo, pathFile } = tutorial;
  if (content) return marked(content);
  if (!username || !repo || !pathFile) return "";
  return siteLinks(await getContentMDFromGitHub({ username, repo, pathFile }));
}
