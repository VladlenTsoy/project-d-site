import {createSlice, type PayloadAction} from "@reduxjs/toolkit"
import {type ContentPlan, type Preset, stylesApi} from "./stylesApi.ts"

interface StylesState {
    briefId: string | null
    sessionId: string | null;
    currentQuestion: string | null;
    step: number;
    finished: boolean;
    preset?: Preset | null;
    planIsLoading: boolean
    contentPlan: ContentPlan | null
}

const initialState: StylesState = {
    briefId: null,
    sessionId: null,
    currentQuestion: null,
    step: 0,
    finished: false,
    preset: null,
    planIsLoading: false,
    contentPlan: null
}

const stylesSlice = createSlice({
    name: "styles",
    initialState,
    reducers: {
        setSession: (state, action: PayloadAction<{sessionId: string; question: string}>) => {
            state.sessionId = action.payload.sessionId
            state.currentQuestion = action.payload.question
            state.step = 0
        },
        setAnswer: (state, action: PayloadAction<{
            finished: boolean;
            question?: string;
            step?: number;
            preset?: Preset
        }>) => {
            state.finished = action.payload.finished
            if (action.payload.finished) {
                state.preset = action.payload.preset || null
            } else {
                state.currentQuestion = action.payload.question || null
                state.step = action.payload.step ?? state.step
            }
        },
        reset: () => initialState
    },
    extraReducers: builder => {
        builder.addMatcher(stylesApi.endpoints.createBrief.matchFulfilled, (state, action) => {
            state.briefId = action.payload.id
        })
        builder.addMatcher(stylesApi.endpoints.initStyles.matchFulfilled, (state, action) => {
            state.sessionId = action.payload.sessionId
            state.currentQuestion = action.payload.question
        })
        builder.addMatcher(stylesApi.endpoints.answerStep.matchFulfilled, (state, action) => {
            const {finished, question, step, preset} = action.payload
            state.finished = finished

            if (finished) {
                state.preset = preset
                state.currentQuestion = null
            } else {
                state.currentQuestion = question ?? null
                state.step = step ?? state.step
            }
        })
        builder.addMatcher(stylesApi.endpoints.generatePlan.matchPending, (state) => {
            state.planIsLoading = true
            state.contentPlan = null
        })
        builder.addMatcher(stylesApi.endpoints.generatePlan.matchFulfilled, (state, action) => {
            state.contentPlan = action.payload
            state.planIsLoading = false
        })
        builder.addMatcher(stylesApi.endpoints.generatePlan.matchRejected, (state) => {
            state.planIsLoading = false
            state.contentPlan = null
        })
    }
})

export const {setSession, setAnswer, reset} = stylesSlice.actions
export default stylesSlice.reducer
