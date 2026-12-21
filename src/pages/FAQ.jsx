import React from 'react';
import { PageHero, CTA } from '../components/Sections';
const questions = [
 ['Why recycle tyres?', 'Recycling recovers rubber, steel and textile fibre for potential reuse instead of discarding the entire tyre.'],
 ['What materials can be recovered?', 'Rubber, steel wire and textile fibre are the principal recovered materials.'],
 ['How are tyres recycled?', 'Tyres are collected, prepared, reduced in size and separated into material streams.'],
 ['Where can recovered rubber be used?', 'Applications include flooring, sports surfaces and moulded products, depending on grade and specifications.'],
 ['How can I request a quotation?', 'Send the LESCA team your material, grade, quantity and delivery requirements through the contact page.']
];
export default function FAQ(){return <><PageHero kicker="TYRE RECYCLING" title="Frequently asked questions" image="/images/industry/industry-uses-hero.jpg"/><section className="products-section"><div className="container"><div className="section-heading"><span className="eyebrow">FAQ</span><h2>Understanding tyre recycling.</h2></div><div className="faq-list">{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section><CTA/></>}
