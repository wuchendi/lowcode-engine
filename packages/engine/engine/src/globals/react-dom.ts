// `window.ReactDOM` with `react-dom/client` (createRoot) for designer pages;
// React itself is `window.React`
import ReactDOM from 'react-dom'
import ReactDOMClient from 'react-dom/client'

export default { ...ReactDOM, ...ReactDOMClient }
