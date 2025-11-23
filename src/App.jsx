import React, { Component } from 'react'
import $ from 'jquery';
import Navbar from './components/Navbar';
import Landingpage from './components/Landingpage';
import Advice from './components/Advice';
import About from './components/About';
import Mission from './components/Mission';
import Product from './components/Product';
import Contact from './components/Contact';
import Footer from './components/Footer';
export default class App extends Component {





  render() {
    return <>
    
    <Navbar/>
    <Landingpage />
    <Advice />
    <About />
    <Mission />
    <Product />
    <Contact />
    <Footer />
    
    </>
  }
}


