/**
 * Home Page
 * Main portfolio page with sections for Hero, About, Experience, Projects, Skills, Contact
 */

'use client'

import React from 'react'
import { PageTransition } from '@/components/layout/PageTransition'
import { Container } from '@/components/ui/Container'

export default function Home() {
  return (
    <PageTransition>
      {/* Hero Section Placeholder */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center py-20"
      >
        <Container>
          <div className="flex flex-col items-center justify-center text-center gap-8">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-accent-cyan to-accent-gold bg-clip-text text-transparent">
              Sahil Verma
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl">
              Software Engineer building enterprise solutions
            </p>
            <p className="text-text-secondary">
              (Hero section coming in Week 2 with kinetic typography and 3D elements)
            </p>
          </div>
        </Container>
      </section>

      {/* About Section Placeholder */}
      <section
        id="about"
        className="py-20 border-t border-white/10"
      >
        <Container>
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold">About</h2>
            <p className="text-text-secondary">
              (About section coming in Week 2 with stat cards)
            </p>
          </div>
        </Container>
      </section>

      {/* Experience Section Placeholder */}
      <section
        id="experience"
        className="py-20 border-t border-white/10"
      >
        <Container>
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold">Experience</h2>
            <p className="text-text-secondary">
              (Experience timeline coming in Week 4 with animations)
            </p>
          </div>
        </Container>
      </section>

      {/* Projects Section Placeholder */}
      <section
        id="projects"
        className="py-20 border-t border-white/10"
      >
        <Container>
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold">Projects</h2>
            <p className="text-text-secondary">
              (Projects grid with filters coming in Week 5)
            </p>
          </div>
        </Container>
      </section>

      {/* Skills Section Placeholder */}
      <section
        id="skills"
        className="py-20 border-t border-white/10"
      >
        <Container>
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold">Skills</h2>
            <p className="text-text-secondary">
              (Interactive skills section coming in Week 5)
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Section Placeholder */}
      <section
        id="contact"
        className="py-20 border-t border-white/10"
      >
        <Container>
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold">Contact</h2>
            <p className="text-text-secondary">
              (Contact form coming in Week 6)
            </p>
          </div>
        </Container>
      </section>
    </PageTransition>
  )
}
