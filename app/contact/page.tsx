import type { Metadata } from 'next';
import { Mail, Phone, MapPin, MessageCircle, Clock } from 'lucide-react';
import { company } from '@/lib/company';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import EnquiryForm from '../components/EnquiryForm';

export const metadata: Metadata = { title: 'Contact', description: 'Request a quote for Coconut Shell Charcoal or copra from Reach Global Impex Inc.' };

export default async function Contact({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product } = await searchParams;
  const def = ['Coconut Shell Charcoal', 'Copra'].includes(product ?? '') ? product : '';
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let’s start your <em>enquiry.</em></>} sub="Tell us the product, quantity and destination — we’ll respond with specifications and an indicative offer." image="/photos/sorting.png" />
      <section className="sec">
        <div className="wrap contact-grid">
          <Reveal dir="left"><EnquiryForm defaultProduct={def} /></Reveal>
          <Reveal dir="right">
            <div className="contact-card">
              <h3>Reach Global Impex Inc.</h3>
              <a href={`mailto:${company.email}`}><Mail size={20} /><span><b>Email</b>{company.email}</span></a>
              <a href={`tel:${company.phone.dial}`}><Phone size={20} /><span><b>Phone</b>{company.phone.display}</span></a>
              <a href={company.whatsapp}><MessageCircle size={20} /><span><b>WhatsApp</b>Chat with our team</span></a>
              <div><MapPin size={20} /><span><b>Office</b>{company.address}</span></div>
              <div><Clock size={20} /><span><b>Response time</b>Within one business day</span></div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
