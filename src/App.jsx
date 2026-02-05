import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import styled from 'styled-components'
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  const [count, setCount] = useState(0)
    const Page = styled.div`
  min-height: 100vh;
  background-color: #f0f4f8;
  padding: 40px;
  font-family: Arial, sans-serif;
`;
const Page1 = styled.div`
  min-height: 100vh;
  background-color: #f6b689;
  padding: 40px;
  font-family: Arial, sans-serif;
`;
const Page2 = styled.div`
  min-height: 100vh;
  background-color: #07deff;
  padding: 40px;
  font-family: Arial, sans-serif;
`;

  return (
    <>
      <Page>
        <h1>Welcome to My Styled Page</h1>
        <p>This page is styled using styled-components.</p>
        <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                    <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>

                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
      </Page>
      <Page1>
        <h1>Another Styled Page</h1>
        <p>This is another page with a different style.</p>
      </Page1>
      <Page2>
        <h1>Third Styled Page</h1>
        <p>This is a third page with yet another style.</p>
        <button>Click Me</button>
      </Page2>
    </>
  )
}

export default App