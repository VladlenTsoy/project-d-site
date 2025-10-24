import {Button, Form, Input, Select, message, Card, Divider} from "antd"
import {useState} from "react"
import {useCreateBriefMutation, useInitStylesMutation} from "./stylesApi.ts"

const {TextArea} = Input

const brandTypes = [{
    name: "Одежда", val: "clothing"
}, {
    name: "Косметика", val: "cosmetics"
}]

interface FormDataProps {
    clientName: string
    productType: string
    brandPersonality: string
    brandEmotion: string
    styleWords: string[]
}

const CreateBriefSection = () => {
    const [form] = Form.useForm()
    const [loading, setLoading] = useState(false)
    const [createBrief] = useCreateBriefMutation()
    const [initStyles] = useInitStylesMutation()

    const onFinish = async (values: FormDataProps) => {
        setLoading(true)
        try {
            const payload = {
                clientName: values.clientName,
                data: {
                    productType: values.productType,
                    brandPersonality: values.brandPersonality,
                    brandEmotion: values.brandEmotion,
                    styleWords: values.styleWords
                }
            }

            const res = await createBrief(payload)
            message.success("Бриф создан!")
            if (res?.data?.id)
                await initStyles({briefId: res.data?.id})
        } catch (err) {
            console.error(err)
            message.error("Ошибка при сохранении брифа")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card title="Создание брифа">
            <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                initialValues={{
                    audienceSegments: [],
                    musts: [],
                    donts: []
                }}
            >
                <Divider orientation="left">Информация о бренде</Divider>
                <Form.Item label="Название бренда" name="brandName"
                           rules={[{required: true, message: "Введите название бренда"}]}>
                    <Input placeholder="Например: Kokoro Apparel" />
                </Form.Item>
                <Form.Item label="Описание бренда" name="brandDescription"
                           rules={[{required: true, message: "Введите описание бренда"}]}>
                    <TextArea rows={3} placeholder="Кратко опишите бренд и его идею..." />
                </Form.Item>
                <Form.Item label="Цель бренда" name="brandGoal">
                    <Input placeholder="Например: Увеличить узнаваемость и онлайн-продажи" />
                </Form.Item>
                <Form.Item label="Отрасль / индустрия" name="brandIndustry"
                           rules={[{required: true, message: "Выберите отрасль"}]}>
                    <Select placeholder="Выберите отрасль">
                        {brandTypes.map((item) => (
                            <Select.Option key={item.val} value={item.val}>
                                {item.name}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>

                <Divider orientation="left">Целевая аудитория</Divider>
                <Form.Item label="Сегменты аудитории" name="audienceSegments">
                    <Select
                        mode="tags"
                        placeholder="Добавьте сегменты аудитории (через запятую)"
                        tokenSeparators={[","]}
                    />
                </Form.Item>
                <Form.Item label="Описание аудитории" name="audienceDescriptor">
                    <TextArea rows={2}
                              placeholder="Например: Креативные, увлечённые поп-культурой, активные в интернете" />
                </Form.Item>

                <Divider orientation="left">Желаемое действие</Divider>
                <Form.Item label="Что должен сделать клиент" name="desiredAction">
                    <Input placeholder="Например: Подписаться на Instagram и купить лимитированные дропы" />
                </Form.Item>

                <Divider orientation="left">Сообщение бренда</Divider>
                <Form.Item label="Основная идея" name="messageCore">
                    <Input placeholder="Например: Kokoro — где страсть к аниме встречается с повседневной модой" />
                </Form.Item>
                <Form.Item label="Эмоция / настроение" name="messageEmotion">
                    <Input placeholder="Например: Восторг, ностальгия, чувство принадлежности" />
                </Form.Item>

                <Divider orientation="left">Визуальный стиль</Divider>
                <Form.Item label="Вайб / атмосфера" name="visualVibe">
                    <Input placeholder="Например: Смелый, футуристичный, с нотами ностальгии по аниме" />
                </Form.Item>
                <Form.Item label="Арт-направление" name="visualArtDirection">
                    <TextArea rows={2}
                              placeholder="Например: Контрастная фотография, глитч-эффекты, пастельные акценты" />
                </Form.Item>

                <Divider orientation="left">KPI / Метрики успеха</Divider>
                <Form.Item label="Что будет считаться успехом" name="kpiSuccess">
                    <Input placeholder="Например: 10 000 новых подписчиков и +20% онлайн-продаж за 3 месяца" />
                </Form.Item>

                <Divider orientation="left">Обязательные элементы и запреты</Divider>
                <Form.Item label="Обязательно использовать" name="musts">
                    <Select
                        mode="tags"
                        placeholder="Введите обязательные элементы (через запятую)"
                        tokenSeparators={[","]}
                    />
                </Form.Item>
                <Form.Item label="Не использовать / избегать" name="donts">
                    <Select
                        mode="tags"
                        placeholder="Введите то, что стоит избегать (через запятую)"
                        tokenSeparators={[","]}
                    />
                </Form.Item>

                <Form.Item style={{marginTop: 24}}>
                    <Button type="primary" htmlType="submit" block loading={loading}>
                        Сформировать JSON
                    </Button>
                </Form.Item>
            </Form>
        </Card>
    )
}

export default CreateBriefSection