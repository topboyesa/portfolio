import profile from './assets/manucho.jpeg'

function Home() {
  return (
    <div>
      <img src={profile} alt="Profile" /> 
      <h1>Hello There!</h1>
      <p>I am a software developer. 
         I design, build and maintain web applications.
         I am backend web developer but I can also develop full-stack applications for my clients.
         I use React.js, Javascript, HTML, and CSS to build good-looking frontends
         while also implementing application logic through PHP and Java.
         I am also familiar with the Laravel framework.
         I believe in doing hollistic work and that is what I deliver to my clients and empolyers.


      </p>
    </div>
  );
}

export default Home