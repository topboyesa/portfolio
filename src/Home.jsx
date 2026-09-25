import profile from './assets/manucho.jpeg'

function Home() {
  return (
    <div>
      <img src={profile} alt="Profile" className="profile-img" />
      <h1>Hello There!</h1>
      <p className="tagline">Frontend Developer · Full-Stack Capable</p>
      <p className="bio">
        I use React.js, Javascript, HTML, and CSS to build good-looking frontends.
        And I can implement backend application logic through PHP.
        I am familiar with the Laravel framework.
      </p>
      <p className="bio">
        I believe in doing hollistic work and that is what I deliver to my clients and employers.
      </p>
    </div>
  );
}

export default Home