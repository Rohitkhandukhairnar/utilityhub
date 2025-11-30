import './App.css';
import React from 'react';
import university from './img/university.png';
import news from './img/news.png';
import bitcoin from './img/bitcoin.png';
import joke from './img/joke.png';
import advice from './img/advice.png';
import weather from './img/weather.png';
import { BrowserRouter, Routes, Route} from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import University,{Bitcoin, News,Joke,Advice,Weather} from './Tools';
import { Link } from 'react-router-dom';
import { Button ,Card} from 'react-bootstrap';

function App() {
  return (
    <div>
      <BrowserRouter>
      <nav className='nav'>
        <Link className='nav-item' to='/'>HOME</Link>
      </nav>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/university' element={<University/>}/>
        <Route path='/news' element={<News/>}/>
        <Route path='/bitcoin' element={<Bitcoin/>}/>
        <Route path='/joke' element={<Joke/>}/>
        <Route path='/advice' element={<Advice/>}/>
        <Route path='/weather' element={<Weather/>}/>
        <Route path='/*' element={<Notfound/>}/>
      </Routes>
      </BrowserRouter>
      <Footer/>
    </div>
  );
}

function Home(){
  return(
    <div className='cards'>

{/* university */}

    <div>
    <Card className='card' style={{ width: '20rem',boxShadow:'8px 6px 20px 5px #696969' }}>
      <Card.Img variant="top" src={university} />
      <Card.Body>
        <Card.Title>University Finder</Card.Title>
        <Card.Text>
        Get University list and names by entering your country name.
        </Card.Text>
        <Button variant="primary"><Link to='/university' style={{color:'white',textDecoration:'none'}}>START</Link></Button>
      </Card.Body>
    </Card>
    </div>

{/* news */}

    <div>
    <Card className='card' style={{ width: '20rem',boxShadow:'8px 6px 20px 5px #696969' }}>
      <Card.Img variant="top" src={news} />
      <Card.Body>
        <Card.Title>Top News</Card.Title>
        <Card.Text>
        Stay Updated with latest news of every field click on start.
        </Card.Text>
        <Button variant="primary"><Link to='/news' style={{color:'white',textDecoration:'none'}}>START</Link></Button>
      </Card.Body>
    </Card>
    </div>

{/* bitcoin */}
    <div>
    <Card className='card' style={{ width: '20rem',boxShadow:'8px 6px 20px 5px #696969' }}>
      <Card.Img variant="top" src={bitcoin} />
      <Card.Body>
        <Card.Title>Live Bitcoin</Card.Title>
        <Card.Text>
        Check real time Bitcoin Rate with The live price of Bitcoin  with a current market cap.
        </Card.Text>
        <Button variant="primary"><Link to='/bitcoin' style={{color:'white',textDecoration:'none'}}>START</Link></Button>
      </Card.Body>
    </Card>
    </div>

{/* joke  */}
<div>
    <Card className='card' style={{ width: '20rem',boxShadow:'8px 6px 20px 5px #696969' }}>
      <Card.Img variant="top" src={joke} />
      <Card.Body>
        <Card.Title>Joke Dispenser</Card.Title>
        <Card.Text>
        Checkout the programming jokes click on start.
        </Card.Text>
        <Button variant="primary"><Link to='/joke' style={{color:'white',textDecoration:'none'}}>START</Link></Button>
      </Card.Body>
    </Card>
    </div>

{/* Advice  */}
<div>
    <Card className='card' style={{ width: '20rem',boxShadow:'8px 6px 20px 5px #696969' }}>
      <Card.Img variant="top" src={advice} />
      <Card.Body>
        <Card.Title>Advice generator</Card.Title>
        <Card.Text>
        This can range from life tips, motivational quotes, to practical suggestions
        </Card.Text>
        <Button variant="primary"><Link to='/advice' style={{color:'white',textDecoration:'none'}}>START</Link></Button>
      </Card.Body>
    </Card>
    </div>

{/* Weather  */}
<div>
    <Card className='card' style={{ width: '20rem',boxShadow:'8px 6px 20px 5px #696969' }}>
      <Card.Img variant="top" src={weather} />
      <Card.Body>
        <Card.Title>Weather Forecast</Card.Title>
        <Card.Text>
          Get real time weather information with weather forecast.
        </Card.Text>
        <Button variant="primary"><Link to='/weather' style={{color:'white',textDecoration:'none'}}>START</Link></Button>
      </Card.Body>
    </Card>
    </div>

    </div>
  );
}

function Notfound(){
  return(
    <h1> Not Found </h1>
  );
}

function Footer(){
  return(
      <footer className='footer'>
          <ul class="list-inline">
              <li class="list-inline-item"><a href="#">Home</a></li>
              <li class="list-inline-item"><a href="#">Services</a></li>
              <li class="list-inline-item"><a href="#">About</a></li>
              <li class="list-inline-item"><a href="#">Terms</a></li>
              <li class="list-inline-item"><a href="#">Privacy Policy</a></li>
          </ul>
          <p class="copyright" style={{color:'white'}}>Utility Hub © 2024</p>
      </footer>
  );
}

export default App;
export {Home,Notfound,Footer}
