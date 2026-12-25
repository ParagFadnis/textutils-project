import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import About from './components/About';

import { useState } from 'react';

function App() {

  const [mode, setmode] = useState('light');

  const tooglemode = () => {
    if (mode === 'light') {
      setmode('dark');
      document.body.style.backgroundColor = 'grey';
    } else {
      setmode('light');
      document.body.style.backgroundColor = 'white';
    }
  };

  return (
    <>
      <Navbar
        heading="TextUtils"
        mode={mode}
        tooglemode={tooglemode}
      />

      <TextForm
        mode={mode}
        tooglemode={tooglemode}
      />
    </>
  );
}

export default App;