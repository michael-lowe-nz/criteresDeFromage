import { h } from 'preact';
import { Router } from 'preact-router';

import Home from '../routes/home/index.jsx';
import Questions from '../routes/questions/index.jsx';
import Rules from '../routes/rules/index.jsx';

if (import.meta.hot) {
    import('preact/debug');
}

const App = () => (
    <Router onChange={() => window.scrollTo(0, 0)}>
        <Home path="/" />
        <Questions path="/questions" />
        <Rules path="/rules" />
    </Router>
);

export default App;
