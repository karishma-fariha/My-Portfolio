import React from 'react';
import Hero from '../Components/Hero';
import About from '../Components/About';
import Projects from '../Components/Projects';

const Home = () => {
    return (
        <div>
           <section>
            <Hero></Hero>
           </section>
           <section>
            <About></About>
           </section>
           <section>
            <Projects></Projects>
           </section>
        </div>
    );
};

export default Home;