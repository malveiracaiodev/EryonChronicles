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
          src?: string;
          caption?: string;
      };

export interface SceneData {
    id: string;
    sceneCode: string;
    sceneLabel: string;
    sceneTitle: string;
    paragraphs: string[];
    videoSrc?: string;
    videoCaption: string;
    blocks?: SceneBlock[];
}

export interface ChapterData {
    id: string;
    number: number;
    title: string;
    scenes: SceneData[];
}
