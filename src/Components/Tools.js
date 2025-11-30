import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { Card, ListGroup, Badge, Button, CardImg, CardText, ListGroupItem } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import Cloud from './img/cloudy-day.png';
import Thermometer from './img/thermometer.png';
import weathericon from'./img/weathericon.png';
import wind from './img/wind-power.png';

function University() {
  const [country,setcountry] = useState('');
  const [universitydata,setuniversitydta] = useState([]);

    function Handlechange(event){
      setcountry(event.target.value)
    }
    async function Handleform(event){
      event.preventDefault();
      const cn = country.toLowerCase();
      let url=`http://universities.hipolabs.com/search?country=${cn}`;
      let univobj=await(await fetch(url)).json();
      setuniversitydta(univobj);
    }

  return (
    <div className='body'>
    <form className='form' onSubmit={Handleform}>
      <label className='label' for="country">Country name :</label>
      <input className='input' type="text" value={country} onChange={Handlechange}></input>
      <br></br>
      <button className='button' type="submit">Submit</button>
    </form>
    <table className='table'>
      <tr><th>SR NO</th><th>University name</th><th>State province</th><th>Link</th></tr>
        {universitydata.map((uni,index) => (
        <tr>
          <td>
            {index+1}
          </td>
          <td>
            {uni.name}
          </td>
          <td>
            {uni['state-province']}
          </td>
          <td><a className='a' target='_blank' href={uni.web_pages}>visit site</a>
          </td>
        </tr>
          ))}
    </table>
    </div>
  );
}

function News() {
  const [news, setnews] = useState([]);

  async function load() {
    const url = 'https://inshorts.vercel.app/news/top';
    const obj = await (await fetch(url)).json();
    const myobject = obj['data']['articles'];
    setnews(myobject);
  }

  useEffect(() => {
    const interval=setInterval(()=>(
        load()
    ),1000)
    return ()=>{clearInterval}
  }, []);

  return (
    <div id='divcontainer'>
      {news.map((myd, index) => (
        <Card style={{ width: '20rem' }} key={index}>
          <Card.Header>
            <Badge bg='primary'>{myd.categoryNames}</Badge>
          </Card.Header>
          <Card.Img variant="top" src={myd.imageUrl} />
          <Card.Body>
            <Card.Title>{myd.title}</Card.Title>
            <Card.Text>{myd.content}</Card.Text>
          </Card.Body>
          <Card.Footer><i>Author Name :{myd.authorName}</i></Card.Footer>
        </Card>
      ))}
    </div>
  );
}

function Bitcoin() {
  const [usd, setusdData] = useState([]);
  const [gbp, setgbpData] = useState([]);
  const [eur, seteurData] = useState([]);
  async function load(){
    const url='https://api.coindesk.com/v1/bpi/currentprice.json';
    const obj=await(await fetch(url)).json();
    let myobj=obj.bpi;
    setusdData(myobj.USD);
    setgbpData(myobj.GBP);
    seteurData(myobj.EUR);
  }
  useEffect(() => {
    let interval=setInterval(() => {
      load();
    },1000);
    return () =>clearInterval(interval);
  }, []);
  return (
    <div className="bitcoin">
        <h1>Bitcoin Data</h1>
        <h1>{usd.rate} USD</h1>
        <h1>{gbp.rate} POUND</h1>
        <h1>{eur.rate} EURO</h1>
    </div>
  );
}

function Joke(){
  const [joke,setjoke]=useState([]);
  async function load(){
    const url='https://v2.jokeapi.dev/joke/Programming';
    const obj=await(await fetch(url)).json();
    setjoke(obj);
  }

  return(
    <div className='jokecontainer'>
      <Button variant='primary' onMouseEnter={load} onClick={load}>One More</Button>
      <div>
      <h1 className='joke'>{joke.setup}</h1>
      <h1 className='joke'>{joke.delivery}</h1>
      </div>
    </div>
  );
}

function Advice(){
  const [advice,setadvice]=useState([]);
  async function load(){
    const url='https://api.adviceslip.com/advice';
    const obj=await(await fetch(url)).json();
    const object=obj.slip.advice;
    setadvice(object);
  }

  return(
    <div className='jokecontainer'>
      <Button variant='primary' onMouseEnter={load} onClick={load}>One MOre</Button>
      <div>
      <h1 className='joke'>{advice}</h1>
      </div>
    </div>
  );
}

function Weather(){
  const [input,setinput]=useState('');
  const [mydata,setmydata]=useState([]);
  const [c,setc]=useState([]);
  const [t,sett]=useState('');
  const [w,setw]=useState('');
  const [ws,setws]=useState('');

  function handlechange(event){
    setinput(event.target.value);
  }

  async function showdata(){
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=8213a09a7fdd0d3a9847d94c5560e45a&units=metric`;
    const data=await(await fetch(url)).json();
    setmydata(data);
    setc(data.sys);
    sett(data.main);
    setw(data.weather);
    setws(data.wind);
  }

  return(
    <div className='maindiv'>
    <Card className='weathercard' style={{ width: '20rem',boxShadow:'8px 6px 10px #696969' ,backgroundColor:"white",justifyItems:'center',textAlign:"center"}}>
      <Card.Img variant='top' src={weathericon} style={{width:"100px",height:"100px",margin:"auto",marginTop:'20px'}}></Card.Img>
      <Card.Title>Weather app</Card.Title>
      <Card.Body>
        <Card.Text>
        <input type='text' value={input} onChange={handlechange} style={{height: "35px"}}></input>
        <Button type='submit' onClick={showdata} style={{marginLeft:'5px'}}>Get</Button>
        </Card.Text>
        <Card.Text>
        <h4>{mydata.name}<span>  {c.country}</span></h4>
        <ListGroup>
          <ListGroupItem>
            <span>Temperature(degree celcious): {t.temp}</span>
          </ListGroupItem>
          <ListGroupItem>
            <span>Wind speed(m/s) : {ws.speed}</span>
          </ListGroupItem>
        </ListGroup>
        </Card.Text>
      </Card.Body>
    </Card>
    </div>
  );
}

export default University;
export {News,Bitcoin,Joke,Advice,Weather};
