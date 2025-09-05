//import logo from './logo.svg';
import myPro from './kafe.jpg';
import Student from './component/student';
import './App.css';
import Header from './component/header';
import ReactState from './component/ReactState';
import FormText from './component/FormText';
import RadioForm from './component/RadioForm';
import MultiCheckBox from './component/MultiCheckBox';

function App() {
  return (
    <>
      <Header/> 
      <Student name='Kanokporn Olapruek' no='1' section='Digital Business Techolgy' pic={myPro}/>;
      <ReactState />
      <FormText />
      <RadioForm />
      <MultiCheckBox />
    </>
  );
}

export default App;
