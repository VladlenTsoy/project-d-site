import {StrictMode} from "react"
import {createRoot} from "react-dom/client"
import "./index.css"
import App from "./App.tsx"
import {Provider} from "react-redux"
import {store} from "./store.ts"
import {ConfigProvider, theme} from "antd"

const {darkAlgorithm} = theme

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <ConfigProvider
            theme={{
                algorithm: darkAlgorithm
            }}
        >
            <Provider store={store}>
                <App />
            </Provider>
        </ConfigProvider>
    </StrictMode>
)
