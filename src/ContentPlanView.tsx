import React, {useState} from "react";
import {
    Card,
    Typography,
    Tag,
    Image,
    Divider,
    Tabs,
    Button,
    message,
} from "antd";

const {Title, Paragraph} = Typography;

interface ContentItem {
    id: string;
    date: string;
    type: "post" | "story" | "reel";
    topic: string;
    caption: string;
    hashtags: string[];
    image_url: string;
}

interface ContentPlan {
    id: string;
    clientId: string;
    month: string;
    items: ContentItem[];
}

const ContentPlanView: React.FC<{ plan: ContentPlan }> = ({plan}) => {
    const [activeTab, setActiveTab] = useState<string>("all");

    const filteredItems =
        activeTab === "all"
            ? plan.items
            : plan.items.filter((i) => i.type === activeTab);

    const copyToClipboard = (caption: string, hashtags: string[]) => {
        const text = `${caption}\n\n${hashtags.join(" ")}`;
        navigator.clipboard.writeText(text);
        message.success("Скопировано!");
    };

    return (
        <div style={{padding: 24}}>
            <Title level={2}>Контент-план на {plan.month}</Title>

            <Tabs
                activeKey={activeTab}
                onChange={setActiveTab}
                items={[
                    {key: "all", label: "Все"},
                    {key: "post", label: "Посты"},
                    {key: "story", label: "Сторис"},
                    {key: "reel", label: "Рилсы"},
                ]}
            />

            <div style={{display: "grid", gap: 20}}>
                {filteredItems.map((item) => (
                    <Card
                        key={item.id}
                        title={`${item.type.toUpperCase()} • ${item.date}`}
                        extra={
                            <Button
                                size="small"
                                onClick={() => copyToClipboard(item.caption, item.hashtags)}
                            >
                                Скопировать текст
                            </Button>
                        }
                    >
                        <Title level={4}>{item.topic}</Title>
                        <Divider/>
                        <Image src={`http://localhost:3000/${item.image_url}`} width={250}/>
                        <Divider/>
                        <Paragraph>{item.caption}</Paragraph>

                        {item.hashtags.length > 0 && (
                            <div style={{marginTop: 8}}>
                                {item.hashtags.map((tag) => (
                                    <Tag key={tag}>{tag}</Tag>
                                ))}
                            </div>
                        )}
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default ContentPlanView;
