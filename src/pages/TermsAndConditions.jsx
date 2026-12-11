import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { LuFileText, LuMail, LuPhoneCall, LuMapPin, LuArrowLeft } from 'react-icons/lu';
import './PrivacyPolicy.css';

const termsSections = [
  {
    number: '01',
    title: 'Acceptance of Terms',
    paragraphs: [
      'By accessing or using the Gargi Engineering Services website (www.gargipeb.com), submitting an inquiry, or downloading our brochure, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree with any part of these terms, please refrain from using our website.'
    ]
  },
  {
    number: '02',
    title: 'Engineering Information & Services',
    paragraphs: [
      'All content, technical descriptions, project showcases, structural capabilities, and brochures published on this website are provided for general informational purposes only. They do not constitute a binding engineering proposal, structural certification, or formal contract.',
      'All Pre-Engineered Building (PEB) design, Tekla 3D detailing, connection design, value engineering, and civil consultancy services are governed by separate written agreements, approved technical specifications, and applicable Indian and international design codes (such as IS, AISC, MBMA, and ASCE) mutually agreed upon with the client.'
    ]
  },
  {
    number: '03',
    title: 'Intellectual Property Rights',
    paragraphs: [
      'All materials on this website—including text, graphics, logos, 3D structural renders, photographs, videos, engineering workflows, and downloadable brochures—are the intellectual property of Gargi Engineering Services or its licensors and are protected by applicable copyright and trademark laws.',
      'You may view or download materials solely for your personal or internal business evaluation. You may not reproduce, distribute, modify, republish, or commercially exploit any content from this website without our prior written consent.'
    ]
  },
  {
    number: '04',
    title: 'User Submissions & Inquiries',
    paragraphs: [
      'When you submit project details, contact information, or technical requirements through our contact or consultation forms, you confirm that the information provided is accurate and that you are authorized to share it.',
      'Please avoid submitting confidential proprietary drawings through general web forms until an appropriate Non-Disclosure Agreement (NDA) or formal engagement is established.'
    ]
  },
  {
    number: '05',
    title: 'Acceptable Use',
    paragraphs: [
      'You agree to use this website only for lawful purposes. You must not:'
    ],
    bullets: [
      'Attempt to gain unauthorized access to our servers, APIs, or website infrastructure.',
      'Use automated scraping, bots, or spam tools to submit fraudulent inquiries.',
      'Transmit any malicious code, viruses, or harmful material through our forms.',
      'Misrepresent your identity or affiliation when communicating with our team.'
    ]
  },
  {
    number: '06',
    title: 'Limitation of Liability',
    paragraphs: [
      'While we strive to keep all information on this website accurate and up to date, Gargi Engineering Services makes no warranties regarding the completeness, reliability, or uninterrupted availability of the website.',
      'To the fullest extent permitted by law, Gargi Engineering Services shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of, or inability to use, this website or reliance on general informational content.'
    ]
  },
  {
    number: '07',
    title: 'Third-Party Links',
    paragraphs: [
      'This website may include links to external websites or embedded tools (such as Google Maps) for your convenience. Gargi Engineering Services does not endorse or assume responsibility for the content, availability, or practices of any third-party websites.'
    ]
  },
  {
    number: '08',
    title: 'Governing Law & Jurisdiction',
    paragraphs: [
      'These Terms & Conditions are governed by and construed in accordance with the laws of India. Any disputes arising out of or relating to the use of this website shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra, India.'
    ]
  },
  {
    number: '09',
    title: 'Changes to These Terms',
    paragraphs: [
      'Gargi Engineering Services reserves the right to revise these Terms & Conditions at any time without prior notice. Continued use of the website after updates are posted constitutes your acceptance of the revised terms.'
    ]
  }
];

export default function TermsAndConditions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="privacy-page-wrapper">
      <SEO
        title="Terms & Conditions"
        description="Read the Terms & Conditions governing the use of the Gargi Engineering Services website and engineering inquiry services."
        keywords="terms and conditions, Gargi Engineering Services, legal terms, PEB engineering consultancy"
      />
      <Navbar />

      {/* Main Content */}
      <section className="privacy-content-sec">
        <div className="container">
          <div className="privacy-card">
            <div className="privacy-page-header">
              <div className="privacy-badge">
                <LuFileText /> Legal Agreement
              </div>
              <h1 className="privacy-page-title">Terms &amp; Conditions</h1>
              <p className="privacy-page-subtitle">
                Please read these Terms &amp; Conditions carefully before using the Gargi Engineering Services website or submitting an engineering inquiry.
              </p>
              <p className="privacy-updated-text">Effective Date: January 1, 2026</p>
            </div>

            <div className="privacy-intro">
              <p>
                These Terms &amp; Conditions govern your access to and use of the website operated by <strong>Gargi Engineering Services</strong> (<strong>www.gargipeb.com</strong>). By browsing this website or using our inquiry forms, you acknowledge that you have read, understood, and agreed to comply with these terms.
              </p>
            </div>

            <div className="privacy-sections-list">
              {termsSections.map((sec) => (
                <div className="privacy-section-block" key={sec.number}>
                  <div className="privacy-section-header">
                    <span className="privacy-section-num">{sec.number}</span>
                    <h2 className="privacy-section-title">{sec.title}</h2>
                  </div>

                  {sec.paragraphs.map((para, idx) => (
                    <p className="privacy-section-para" key={idx}>
                      {para}
                    </p>
                  ))}

                  {sec.bullets && (
                    <ul className="privacy-section-list">
                      {sec.bullets.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {/* Contact Block */}
            <div className="privacy-contact-box">
              <h3 className="privacy-contact-title">Questions About These Terms?</h3>
              <p className="privacy-contact-desc">
                If you have any questions or clarifications regarding these Terms &amp; Conditions, please contact us:
              </p>
              <div className="privacy-contact-grid">
                <div className="privacy-contact-item">
                  <LuMapPin className="privacy-contact-icon" />
                  <span>PCMC, Chinchwad, Pune and Nagpur, India</span>
                </div>
                <div className="privacy-contact-item">
                  <LuPhoneCall className="privacy-contact-icon" />
                  <a href="tel:+917875800441">+91 78758 00441</a>
                </div>
                <div className="privacy-contact-item">
                  <LuMail className="privacy-contact-icon" />
                  <a href="mailto:pebgargiengineering@gmail.com">pebgargiengineering@gmail.com</a>
                </div>
              </div>
            </div>

            <div className="privacy-back-row">
              <Link to="/" className="privacy-back-btn">
                <LuArrowLeft /> Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
