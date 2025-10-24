import {Card, Input, message} from "antd"
import type {RootState} from "../../store.ts"
import {useSelector} from "react-redux"
import {useAnswerStepMutation, useGeneratePlanMutation} from "./stylesApi.ts"

const BriefAnswerSection = () => {
    const {currentQuestion, sessionId, briefId, preset} = useSelector((state: RootState) => state.styles)
    const [sendSessionAnswer] = useAnswerStepMutation()
    const [generatePlan] = useGeneratePlanMutation()

    const sendAnswer = async (answer: string) => {
        if (!sessionId) return
        try {
            const res = await sendSessionAnswer({sessionId, answer})
            console.log(res?.data?.finished && briefId && preset?.id)
            console.log(res?.data?.finished, briefId, preset?.id)
            if (res?.data?.finished && briefId)
                generatePlan({clientId: briefId})
        } catch (err) {
            console.error(err)
            message.error("Ошибка при отправке ответа")
        }
    }

    return (
        <Card title="Создание брифа">
            <h3>Опрос по стилю</h3>
            {currentQuestion && <p><strong>{currentQuestion}</strong></p>}
            <Input.Search
                key={currentQuestion}
                placeholder="Введите ваш ответ"
                enterButton="Отправить"
                onSearch={(value) => {
                    if (value) sendAnswer(value)
                }}
            />
        </Card>
    )
}

export default BriefAnswerSection