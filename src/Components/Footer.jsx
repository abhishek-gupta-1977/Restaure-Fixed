import React from 'react'
import { LINKS, SOCIAL_MEDIA_LINKS } from '../constants'

const Footer = () => {
  return (
    <div className='mb-8 mt-20'>
      <div className='flex items-center justify-center gap-8'>
          {SOCIAL_MEDIA_LINKS.map((LINKS, index) => (
            <a key={index} href={LINKS.href} target='_blank' rel='noopener noreferrer'>
              {LINKS.icon}
            </a>
          ))}
      </div>
      <p className='mt-8 text-center tracking-tighter text-neutral-500'>
            &copy;CompileTab. All rights reserved.
          </p>
    </div>
  )
}

export default Footer
