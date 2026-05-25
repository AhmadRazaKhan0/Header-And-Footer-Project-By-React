import "./App.scss";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";

function App() {
    return (
        <>
            <Header />

            <main className="main">
                <h1>My App is Running 🚀</h1>
                <p>Clean rebuild completed successfully.</p>
            </main>

            <Footer />
        </>
    );
}

export default App;