import React from "react"
import {Divider, Flex, Typography, Spin} from "antd"
import "@ant-design/v5-patch-for-react-19"
import CreateBriefSection from "./features/styles/CreateBriefSection.tsx"
import {useSelector} from "react-redux"
import type {RootState} from "./store.ts"
import BriefAnswerSection from "./features/styles/BriefAnswerSection.tsx"
import ContentPlanView from "./ContentPlanView.tsx"

const {Title, Text} = Typography

const App: React.FC = () => {
    const {briefId, sessionId, planIsLoading, contentPlan} = useSelector((state: RootState) => state.styles)

    return (
        <div>
            {!contentPlan &&
                <Flex gap="middle" align="center" justify={"center"} vertical style={{padding: "2rem 0"}}>
                    <div style={{maxWidth: "50%", textAlign: "center"}}>
                        <Title level={1}>
                            Добро пожаловать!
                        </Title>
                        <Text type="secondary">
                            Создайте бриф бренда за несколько минут. Ответьте на простые вопросы о характере
                            и стиле — и
                            получите
                            готовый визуальный пресет для вдохновения и генерации идей.
                        </Text>
                        <Divider />
                        {!(briefId && sessionId) && (<CreateBriefSection />)}
                        {!planIsLoading && briefId && sessionId && (<BriefAnswerSection />)}
                        {planIsLoading && <Spin spinning tip="Формирование контента..." size="large"></Spin>}
                    </div>
                </Flex>
            }
            {!planIsLoading && contentPlan && <ContentPlanView plan={contentPlan} />}
        </div>
    )
}

export default App