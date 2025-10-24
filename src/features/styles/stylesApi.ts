import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react"

export type Preset = {
    id: string;
    clientId: string;
    description: string;
    basePromptTemplate: string;
    examples: string[];
    createdAt: string;
}

export interface BriefResponse {
    id: string;
    clientId: string;
}

export interface BriefProps {
    clientName: string
    data: {
        productType: string
        brandPersonality: string
        brandEmotion: string
        styleWords: string[]
    }
}

export interface InitResponse {
    sessionId: string;
    question: string;
}

export interface AnswerResponse {
    finished: boolean;
    question?: string;
    step?: number;
    preset?: Preset;
}

type ContentItem = {
    id: string;
    date: string;
    type: "post" | "story" | "reel";
    topic: string;
    caption: string;
    hashtags: string[];
    image_url: string;
};

export type ContentPlan = {
    id: string;
    clientId: string;
    month: string;
    items: ContentItem[];
};

export const stylesApi = createApi({
    reducerPath: "stylesApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3000"
    }),
    endpoints: (builder) => ({
        createBrief: builder.mutation<BriefResponse, BriefProps>({
            query: (body) => ({
                url: "/brief",
                method: "POST",
                body
            })
        }),
        initStyles: builder.mutation<InitResponse, {briefId: string}>({
            query: ({briefId}) => ({
                url: `/styles/init/${briefId}`,
                method: "POST"
            })
        }),
        answerStep: builder.mutation<AnswerResponse, {sessionId: string; answer: string}>({
            query: ({sessionId, answer}) => ({
                url: `/styles/answer/${sessionId}`,
                method: "POST",
                body: {answer}
            })
        }),
        generatePlan: builder.mutation<ContentPlan, {clientId: string}>({
            query: ({clientId}) => ({
                url: `/content-plans/${clientId}/generate`,
                method: "POST"
            })
        })
    })
})

export const {
    useCreateBriefMutation,
    useInitStylesMutation,
    useAnswerStepMutation,
    useGeneratePlanMutation
} = stylesApi
