import { Link } from "react-router-dom";

function App() {
    let age = 19;

    return (
        <div>
            {age >= 18 ? (
                <Link to="/watch">
                    <button>Watch Movie</button>
                </Link>
            ) : (
                <button disabled>Watch Movie</button>
            )}
        </div>
    );
}

export default App;