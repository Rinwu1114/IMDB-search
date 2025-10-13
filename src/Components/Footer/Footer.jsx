import React from 'react'
import "./Footer.css"


const Footer = () => {
  return (
    <div>
        <footer className="container">
            <div className="footer__title">
                The Movie Database
            </div>
            <div className="footer__links">
                <ul className="footer__links--list">
                    <li className="footer__link">About</li>
                    <li className="footer__link">Contact</li>
                    <li className="footer__link">Privacy</li>
                    <li className="footer__link">Terms of Use</li>
                    <li className="footer__link">FAQs</li>
                </ul>
            </div>
            <div className="footer__copyright">
                Copyright 2025 ©
            </div>

        </footer>
    </div>
  )
}

export default Footer
