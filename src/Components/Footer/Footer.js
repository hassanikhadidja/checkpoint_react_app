import React from 'react';
import { Container, Navbar } from 'react-bootstrap';
import './Footer.css';

function Footer() {
  return (
    <Navbar 
      fixed="bottom" 
      className="footer-quote py-3 shadow-sm"
      style={{ backgroundColor: 'white', borderTop: '4px solid #0d6efd' }}
    >
      <Container className="justify-content-center text-center">
        <blockquote className="blockquote mb-0">
          <p className="quote-text">
            Building the future, one checkpoint at a time.
          </p>
          <footer className="blockquote-footer mt-3">  {/* increased spacing here */}
            React Checkpoint — <cite title="Khadidja">Khadidja</cite>
          </footer>
        </blockquote>
      </Container>
    </Navbar>
  );
}

export default Footer;