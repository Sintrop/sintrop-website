import { docker } from './content/docker';
import { firstSteps } from './content/firstSteps';
import { mine } from './content/mine';
import { runNode } from './content/runNode';
import { runAnRpc } from './content/runAnRpc';

export interface TutorialProps{
    id: string;
    title: string;
    description: string;
    /** Markdown file of a GitHub repository */
    username?: string;
    repo?: string;
    pathFile?: string;
    /** Markdown kept in this site */
    content?: string;
}

const tutorialsListEN: TutorialProps[] = [
    {
        id: 'first-steps',
        title: 'firstSteps',
        description: 'descFirstSteps',
        content: firstSteps.en
    },
    {
        id: 'how-to-run-a-sintrop-node',
        title: 'howToRunASintropNode',
        description: 'descHowToRunASintropNode',
        content: runNode.en
    },
    {
        id: 'how-to-mine-sintrop-alone',
        title: 'howToSoloMineSintrop',
        description: 'descHowToSoloMineSintrop',
        content: mine.en
    },
    {
        id: 'how-to-run-an-rpc',
        title: 'howToRunAnRpc',
        description: 'descHowToRunAnRpc',
        content: runAnRpc.en
    },
    {
        id: 'how-to-run-a-sintrop-node-with-docker',
        title: 'howToRunASintropNodeWithDocker',
        description: 'descHowToRunASintropNodeWithDocker',
        content: docker.en
    },
    {
        id: 'how-to-run-a-bootnode',
        title: 'howToRunABootnode',
        description: 'descHowToRunABootnode',
        username: 'sintrop',
        repo: 'go-sintrop',
        pathFile: '/tutorials/en/nodes/how-to-run-bootnode.md'
    },
    {
        id: 'operation-and-commands',
        title: 'operationAndCommands',
        description: 'descOperationAndCommands',
        username: 'sintrop',
        repo: 'go-sintrop',
        pathFile: '/tutorials/en/nodes/operation-and-commands.md'
    },
];

const tutorialsListPT: TutorialProps[] = [
    {
        id: 'primeiros-passos',
        title: 'firstSteps',
        description: 'descFirstSteps',
        content: firstSteps.pt
    },
    {
        id: 'como-rodar-um-node-na-sintrop',
        title: 'howToRunASintropNode',
        description: 'descHowToRunASintropNode',
        content: runNode.pt
    },
    {
        id: 'como-minerar-solo-sintrop',
        title: 'howToSoloMineSintrop',
        description: 'descHowToSoloMineSintrop',
        content: mine.pt
    },
    {
        id: 'como-criar-um-rpc',
        title: 'howToRunAnRpc',
        description: 'descHowToRunAnRpc',
        content: runAnRpc.pt
    },
    {
        id: 'como-rodar-um-node-da-sintrop-com-docker',
        title: 'howToRunASintropNodeWithDocker',
        description: 'descHowToRunASintropNodeWithDocker',
        content: docker.pt
    },
    {
        id: 'como-rodar-um-bootnode-na-sintrop',
        title: 'howToRunABootnode',
        description: 'descHowToRunABootnode',
        username: 'sintrop',
        repo: 'go-sintrop',
        pathFile: '/tutorials/pt/nodes/como-rodar-um-bootnode.md'
    },
    {
        id: 'comandos-e-operacoes',
        title: 'operationAndCommands',
        description: 'descOperationAndCommands',
        username: 'sintrop',
        repo: 'go-sintrop',
        pathFile: '/tutorials/pt/nodes/comandos-e-operacoes.md'
    },
];

export const tutorialsListPerLanguage = {
    en: tutorialsListEN,
    pt: tutorialsListPT
}

export type LanguagesAvailablesForTutorials = keyof typeof tutorialsListPerLanguage;

/** Route of a tutorial in the language of the page. The ids change with the language. */
export function tutorialPath(title: string, locale: string): string {
    const list = locale === 'pt' ? tutorialsListPT : tutorialsListEN;
    const tutorial = list.find((item) => item.title === title);
    return tutorial ? `/tutorials/${tutorial.id}` : '/tutorials';
}
