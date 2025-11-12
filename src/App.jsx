import { Button } from 'antd';
import * as GoogleDrive from './services/GoogleDrive';

function App() {
  GoogleDrive.initialize();

  const urlParams = new URLSearchParams(window.location.search);
  const code = urlParams.get('code');

  if (code) {
    GoogleDrive.handleAuthCallback(code);
  }

  return (
    <>
      <p>Drive API Quickstart</p>  
      <Button type='primary' id='authorize_button'>Authorize</Button>
      <Button type='primary' id='signout_button'>Sign Out</Button>
      <pre id='content' style='white-space: pre-wrap'></pre>
    </>
  )
}

export default App
