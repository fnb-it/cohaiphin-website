const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://cohaiphin.com/#organization',
  name: 'Cô Hai Phin',
  url: 'https://cohaiphin.com/',
  logo: 'https://cohaiphin.com/assets/Logo_Do.svg',
  email: 'info@vietspecialtycoffee.com',
  telephone: '+84968099119',
  parentOrganization: {
    '@type': 'LocalBusiness',
    '@id': 'https://www.vietspecialtycoffee.vn/#fnb-vietnam',
    name: 'CÔNG TY CỔ PHẦN DỊCH VỤ FNB VIỆT NAM',
    url: 'https://www.vietspecialtycoffee.vn/',
  },
};

// JSON-LD for search engines: the brand and its parent company.
export function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
    />
  );
}
