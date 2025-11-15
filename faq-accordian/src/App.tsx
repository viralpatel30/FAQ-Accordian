import "./App.css";
import Accordian from "./components/Accordian";
import { accordianAPIResponse as data } from "./utils/constant";

function App() {
  return (
    <div className="main-div">
      <div className="esim-div">
        <h1>{data.heading}</h1>
        <Accordian title={data.faq1title} content={data.faq1content} id={data.faq1id} />
        <Accordian title={data.faq2title} content={data.faq2content} id={data.faq2id} />
        <Accordian title={data.faq3title} content={data.faq3content} id={data.faq3id} />
        <Accordian title={data.faq4title} content={data.faq4content} id={data.faq4id} />
        <Accordian title={data.faq5title} content={data.faq5content} id={data.faq5id} />
      </div>
    </div>
  );
}

export default App;
