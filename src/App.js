import Header from "./components/Header";
import Gallery from "./components/Gallery";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import Assassin from "./images/assassins creed assassin GIF.gif";
import Tommy from "./images/bbc two GIF by BBC.gif";
import Arthur from "./images/Red Dead Redemption 2 Rockstar GIF.gif";
import Oppenheimer from "./images/War Trending GIF by Bombay Softwares.gif";

let title = "The spirit of the inner young man";
let bannerText = "Happy Men's mental health month"

const navLinks = [
    {index: 0, name: 'About', url: '#'},
    {index: 1, name: 'Blogs', url: '#'},
    {index: 2, name: 'Team', url: '#'},
    {index: 3, name: 'Contact', url: '#'},
]

const images = [
    {index: 0, name: 'Assassin', url: Assassin},
    {index: 1, name: 'Tommy', url: Tommy},
    {index: 2, name: 'Arthur', url: Arthur},
    {index: 3, name: 'Oppenheimer', url: Oppenheimer},
]

const text = [
  {index: 0, text: 'first button', className: 'primary'},
  {index: 1, text: 'second button', className: 'secondary'},
]

function App() {
  return (
    <>
      {/* <Header navLinks={navLinks} text={text}/> */}
      <Banner header= {title} bannerText={bannerText} text={text}/>
      <Gallery images = {images}/> 
      <Footer text= {text}/>
    </>
  );
}

export default App;
