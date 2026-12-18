import React from 'react'
import './Footer.css'
import{
    Copyright
} from "lucide-react";

const Footer = () => {
  return (
    <div>
      <div className="feature-footer">
                  <div className='feature1'>
                      <h3>Hyrora</h3>
                      <p>Discover jobs, save opportunities, and track every application — all in one place.</p>
                  </div>
                  <div className='feature2'>
                      <p>Product</p>
                      <p>Features</p>
                      <p>About</p>
                  </div>
      
                  <div className='feature3'>
                      <p>Contact</p>
                      <p>hello@hyrora.com</p>
                  </div>
              </div>
              <div className="copyright">
                  <Copyright size={16} />
                  <p>2026 Hyrora. All rights reserved.</p>
              </div>
    </div>
  )
}

export default Footer
