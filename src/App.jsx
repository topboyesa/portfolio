import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Home from './Home.jsx'
import Projects from './Projects.jsx'
import ContactMe from './ContactMe.jsx'

function App() {
  return (
    <>
      <Header/>
      <section id="whoiam"><Home/></section>
      <section id="myprojects"><Projects/></section>
      <section id="contact"><ContactMe/></section>
      <Footer/>
    </>
  );
}

export default App
