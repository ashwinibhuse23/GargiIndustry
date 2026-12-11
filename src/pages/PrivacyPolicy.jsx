import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { LuShieldCheck, LuMail, LuPhoneCall, LuMapPin, LuArrowLeft } from 'react-icons/lu';
import './PrivacyPolicy.css';

const policySections = [
  {
    number: '01',
    title: 'Information We Collect',
    paragraphs: [
      'When you visit the Gargi Engineering Services website or submit an inquiry through our contact form, consultation request modal, or brochure download form, we may collect personal and business information that you voluntarily provide to us. This includes your full name, email address, phone number, company name, selected engineering service, and project details or requirements.',
      'We may also automatically collect non-personal technical data when you browse our website, such as your browser type, device type, operating system, referring URLs, pages visited, and general usage patterns through analytics tools.'
    ]
  },
  {
    number: '02',
    title: 'How We Use Your Information',
    paragraphs: [
      'We use the information we collect strictly for legitimate business and engineering communication purposes, including:'
    ],
    bullets: [
      'Responding to your technical inquiries, consultation requests, and project quotation requests.',
      'Providing requested engineering brochures, service information, and project proposals.',
      'Evaluating project scope, structural requirements, and PEB or detailing specifications.',
      'Improving our website functionality, user experience, and service offerings.',
      'Complying with applicable legal, regulatory, and contractual obligations.'
    ]
  },
  {
    number: '03',
    title: 'Cookies & Analytics',
    paragraphs: [
      'Our website uses Google Analytics and similar standard web technologies to understand visitor traffic, page performance, and how users interact with our services. These cookies collect aggregated statistical information and do not directly identify you personally.',
      'You can choose to disable or manage cookies through your browser settings at any time. Please note that disabling certain cookies may affect how some features of the website function.'
    ]
  },
  {
    number: '04',
    title: 'Data Sharing & Confidentiality',
    paragraphs: [
      'Gargi Engineering Services respects the confidentiality of your personal details as well as your project drawings, specifications, and business inquiries. We do not sell, rent, or trade your personal information to third parties.',
      'We may share information only with trusted internal engineering teams, authorized technical partners, or service providers (such as email delivery and hosting providers) who are bound to keep such information confidential and use it solely to assist us in responding to your request, or when required by law.'
    ]
  },
  {
    number: '05',
    title: 'Data Security & Retention',
    paragraphs: [
      'We implement reasonable administrative, technical, and organizational safeguards to protect your personal and project information against unauthorized access, disclosure, alteration, or destruction.',
      'We retain your inquiry information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, maintain business communication, or satisfy legal and accounting requirements.'
    ]
  },
  {
    number: '06',
    title: 'Third-Party Links',
    paragraphs: [
      'Our website may contain links to external websites or embedded third-party services (such as Google Maps). We are not responsible for the privacy practices or content of those external sites, and we encourage you to review their respective privacy policies.'
    ]
  },
  {
    number: '07',
    title: 'Your Rights & Choices',
    paragraphs: [
      'You have the right to request access to the personal information we hold about you, ask for corrections to any inaccurate details, or request deletion of your contact information from our records, subject to applicable legal obligations.',
      'To exercise any of these rights or opt out of future communications, please contact us using the details provided below.'
    ]
  },
  {
    number: '08',
    title: 'Changes to This Privacy Policy',
    paragraphs: [
      'Gargi Engineering Services may update this Privacy Policy from time to time to reflect changes in our practices, services, or legal requirements. Any updates will be posted on this page with an updated effective date.'
    ]
  }
];

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="privacy-page-wrapper">
      <SEO
        title="Privacy Policy"
        description="Read the Privacy Policy of Gargi Engineering Services to understand how we collect, use, and safeguard your personal and project inquiry information."
        keywords="privacy policy, Gargi Engineering Services, data protection, PEB engineering consultancy privacy"
      />
      <Navbar />

      {/* Main Content */}
      <section className="privacy-content-sec">
        <div className="container">
          <div className="privacy-card">
            <div className="privacy-page-header">
              <div className="privacy-badge">
                <LuShieldCheck /> Legal &amp; Data Protection
              </div>
              <h1 className="privacy-page-title">Privacy Policy</h1>
              <p className="privacy-page-subtitle">
                Gargi Engineering Services is committed to protecting your privacy and handling your project and contact information responsibly.
              </p>
              <p className="privacy-updated-text">Effective Date: January 1, 2026</p>
            </div>

            <div className="privacy-intro">
              <p>
                This Privacy Policy explains how <strong>Gargi Engineering Services</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) collects, uses, stores, and protects information provided by visitors and clients through our website (<strong>www.gargipeb.com</strong>) and associated inquiry forms. By using our website or submitting your details, you agree to the practices described in this policy.
              </p>
            </div>

            <div className="privacy-sections-list">
              {policySections.map((sec) => (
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
              <h3 className="privacy-contact-title">Contact Us About Privacy</h3>
              <p className="privacy-contact-desc">
                If you have any questions regarding this Privacy Policy or how your information is handled, please reach out to us:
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
