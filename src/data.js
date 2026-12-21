export const company = {
  name: 'LESCA INTERNATIONAL',
  address: 'Survey No. 93/4, Village Kharsundi, Tal-Khalapur, District Raigad-410202 Maharashtra.',
  email: 'lesca.international@gmail.com',
  // Add these when ready; the header shows the phone line only if they are set.
  phone: '',
  phoneDisplay: ''
};
export const products = [
  {
    slug: 'crumb-rubber',
    title: 'Crumb Rubber',
    eyebrow: 'RECOVERED MATERIAL',
    image: 'https://www.strasse.ind.br/themes/wc_strasse/assets/images/granulado/granulado-de-borracha-01.webp',
    transformationImage: '/images/old-tire-to-crumb-rubber.png',
    description: 'Rubber material recovered through a controlled size-reduction and separation process.',
    detail: 'Crumb rubber is the main material stream recovered from end-of-life tyres. After the steel and textile are separated out, the rubber is reduced to granules that can be used in surfaces, moulded goods and other rubber-based products.',
    process: 'Tyres are cut and size-reduced, the steel and textile fractions are separated, and the remaining rubber is graded into granules.',
    applications: ['Sports and running surfaces', 'Playground surfacing', 'Flooring and mats', 'Moulded rubber products', 'Landscaping']
  },
  {
    slug: 'steel-wire',
    title: 'Recovered Steel Wire',
    eyebrow: 'RECOVERED MATERIAL',
    image: 'https://s.alicdn.com/@sc04/kf/A8e845e83ebd0446eb3cdf4b1ea5811db8/Bulk-Stainless-Steel-Scrap-From-Used-Tires-Recycling-Steel-Slag-2mm-Diameter-Wire-Scrap-Re-Rolling-HMS1-2-Loose-Packaging.png',
    transformationImage: '/images/old-tire-to-steel-wire.png',
    description: 'Recovered steel components separated during end-of-life tyre processing.',
    detail: 'Tyres contain steel wire in the bead and belts. During processing it is separated from the rubber and collected as a clean metal stream that can go back into the steel supply chain.',
    process: 'Magnetic separation removes the steel wire from the rubber stream, and the wire is collected for onward supply.',
    applications: ['Steel re-melting', 'Foundries and steel mills', 'Metal recycling and scrap trade']
  },
  {
    slug: 'textile-fibre',
    title: 'Textile Fibre',
    eyebrow: 'RECOVERED MATERIAL',
    image: 'https://www.rpgrecycling.cz/cardfiles/card-16441/card-16461/img/b62112f34974d7eceac0fc9eb6289421.jpg',
    transformationImage: '/images/old-tire-to-textile-fiber.png',
    description: 'A recovered fibre stream produced during material separation.',
    detail: 'The textile cord inside a tyre is recovered as a fibre stream when the rubber and steel are taken out. It is lightweight, and it can be used where a fibrous filler or insulating material is needed.',
    process: 'Air separation lifts the light fibre away from the heavier rubber granules, and the fibre is collected separately.',
    applications: ['Fibrous fillers', 'Insulation and acoustic products', 'Felt and non-woven products', 'Energy recovery']
  }
];
export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products', children: products.map(p => ({ label: p.title, to: '/products/' + p.slug })) },
  { label: 'Why Recycle', to: '/why-recycling' },
  { label: 'Industry Uses', to: '/industry-uses' },
  { label: 'Contact', to: '/contact' }
];
