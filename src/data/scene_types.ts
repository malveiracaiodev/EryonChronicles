export type SceneBlock =
    | {
          id: string;
          type: "text";
          paragraphs: string[];
      }
    | {
          id: string;
          type: "video";
          sceneLabel: string;
          title: string;
          src: string;
          caption?: string;
      };

export interface SceneNavItem {
    label: string;
    route: string;
}

export interface SceneData {
    id: string;
    sceneCode: string;
    sceneLabel: string;
    sceneTitle: string;
    paragraphs: string[];
    videoSrc?: string;
    videoCaption?: string;
    blocks?: SceneBlock[];
    prevScene?: SceneNavItem | null;
    nextScene?: SceneNavItem | null;
}

export interface ChapterData {
    id: string;
    number: number;
    title: string;
    scenes: SceneData[];
}
