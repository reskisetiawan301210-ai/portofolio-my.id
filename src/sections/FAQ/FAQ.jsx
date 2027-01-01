import React, { useState } from 'react'
import SectionHeader from '../../components/common/SectionHeader'
import Reveal from '../../components/common/Reveal'
import { useLanguage } from '../../context/LanguageContext'
import './FAQ.css'

const FAQ_ITEMS_ID = [
  {
    question: 'Siapa itu Reski Setiawan?',
    answer:
      'Reski Setiawan adalah Software Developer dan Web Developer dari Majalengka, Jawa Barat (Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak). Fokus kerjanya mencakup pengembangan web, aplikasi Android dengan Flutter dan Rust DSP, perangkat keras ESP32-S3, serta dasar keamanan siber.',
  },
  {
    question: 'Apa yang membedakan Reski Setiawan dari individu lain dengan nama serupa?',
    answer:
      'Reski Setiawan secara spesifik adalah pengembang web dan perangkat lunak asal Majalengka, Jawa Barat di balik aplikasi Android OmniSphere, AURA GLOBAL Web Studio, LifeHub AI, dan robot AI ALEKSA. Seluruh rekam jejak, karya, dan sertifikasinya dipublikasikan melalui https://reskisetiawan-dev.my.id dan GitHub @reskisetiawan301210-ai.',
  },
  {
    question: 'Bagaimana perjalanan awal Reski Setiawan di dunia pemrograman?',
    answer:
      'Reski mulai mendalami pemrograman melalui eksperimen mikrokontroler dan perangkat keras seperti Arduino serta modul ESP (Internet of Things). Dari pemahaman logika sistem tertanam tersebut, ia memperluas fokus ke pengembangan aplikasi web modern, aplikasi Android Flutter, dan keamanan siber.',
  },
  {
    question: 'Proyek dan karya apa saja yang telah dibangun oleh Reski Setiawan?',
    answer:
      'Karya yang dikembangkan meliputi aplikasi pemutar musik Android OmniSphere (Flutter, Kotlin/Media3, dan Rust Audio DSP), AURA GLOBAL Web Studio (https://auraglobal.my.id/), ruang kerja produktivitas LifeHub AI (https://lifehub-ai.my.id/), eksplorasi sistem multi-agent NEXUS AI OFFICE, serta robot asisten suara AI ALEKSA berbasis ESP32-S3 dengan modifikasi board ILI9341 dan RadioPlayer di atas basis XiaoZhi.',
  },
  {
    question: 'Sertifikasi industri apa saja yang dimiliki oleh Reski Setiawan?',
    answer:
      'Reski Setiawan memegang 8 sertifikasi terverifikasi dari Fortinet (NSE 3 Cybersecurity & FortiGate 7.6 Operator), Cisco Networking Academy (Introduction to Cybersecurity), Dicoding Indonesia (Belajar Dasar AI), Google & Coursera (Digital Marketing), SoloLearn (Python 3), IBM SkillsBuild (Python for Data Science & AI), dan freeCodeCamp (Responsive Web Design).',
  },
  {
    question: 'Bagaimana cara menghubungi atau bekerja sama dengan Reski Setiawan?',
    answer:
      'Anda dapat menghubungi Reski Setiawan melalui email resmi reskisetiawan301210@gmail.com, GitHub (@reskisetiawan301210-ai), LinkedIn, Instagram @qariol, TikTok @nexus_office3, atau melalui halaman kontak resmi di https://reskisetiawan-dev.my.id/kontak.',
  },
]

const FAQ_ITEMS_EN = [
  {
    question: 'Who is Reski Setiawan?',
    answer:
      'Reski Setiawan is a Software Developer and Web Developer from Majalengka, West Java, Indonesia (SMKN 1 Talaga — Rekayasa Perangkat Lunak). He focuses on modern web engineering, Android apps, ESP32-S3 hardware experiments, and cybersecurity.',
  },
  {
    question: 'What distinguishes Reski Setiawan from others with the same name?',
    answer:
      'Reski Setiawan is the software and web developer from Majalengka, West Java behind OmniSphere, AURA GLOBAL Web Studio, LifeHub AI, and the ALEKSA AI voice robot. His verified projects and credentials are published at https://reskisetiawan-dev.my.id and GitHub @reskisetiawan301210-ai.',
  },
  {
    question: 'How did Reski Setiawan start his coding journey?',
    answer:
      'Reski began coding through hands-on experiments with microcontrollers and hardware such as Arduino and ESP modules (Internet of Things). From mastering system logic and embedded hardware, he expanded into modern web development, Flutter Android apps, and cybersecurity.',
  },
  {
    question: 'What key projects and software has Reski Setiawan built?',
    answer:
      'Key projects include the OmniSphere Android music player (Flutter, Kotlin/Media3, and Rust Audio DSP), AURA GLOBAL Web Studio (https://auraglobal.my.id/), LifeHub AI personal workspace (https://lifehub-ai.my.id/), the NEXUS AI OFFICE multi-agent concept, and the ALEKSA ESP32-S3 AI voice robot with custom ILI9341 board support and PSRAM MP3 radio extensions built on XiaoZhi.',
  },
  {
    question: 'What industry certifications does Reski Setiawan hold?',
    answer:
      'Reski holds 8 verified credentials from Fortinet (NSE 3 Cybersecurity & FortiGate 7.6 Operator), Cisco Networking Academy (Introduction to Cybersecurity), Dicoding Indonesia (Basic AI), Google & Coursera (Digital Marketing), SoloLearn (Python 3), IBM SkillsBuild (Python for Data Science & AI), and freeCodeCamp (Responsive Web Design).',
  },
  {
    question: 'How can you contact or collaborate with Reski Setiawan?',
    answer:
      'You can contact Reski Setiawan via email at reskisetiawan301210@gmail.com, GitHub (@reskisetiawan301210-ai), LinkedIn, Instagram @qariol, TikTok @nexus_office3, or through the official contact page at https://reskisetiawan-dev.my.id/kontak.',
  },
]

function FAQ() {
  const { lang, t } = useLanguage()
  const [openIndex, setOpenIndex] = useState(0) // Default open first question

  const faqItems = lang === 'EN' ? FAQ_ITEMS_EN : FAQ_ITEMS_ID

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx)
  }

  return (
    <section className="faq-section" id="faq">
      <div className="container faq-container">
        <Reveal effect="fade-up" delay={0}>
          <SectionHeader
            title={t('faq_title')}
            watermark={t('faq_watermark')}
            meta={t('faq_meta')}
            subtitle={t('faq_subtitle')}
          />
        </Reveal>

        <div className="faq-list">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <Reveal key={index} effect="fade-up" delay={100 + index * 60}>
                <details
                  className="faq-item"
                  open={isOpen}
                  onClick={(e) => {
                    e.preventDefault()
                    toggleItem(index)
                  }}
                >
                  <summary className="faq-question">
                    <span>{item.question}</span>
                    <span className="faq-icon-wrap" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </summary>
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </details>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQ
