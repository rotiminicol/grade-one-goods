import { NavLink } from 'react-router-dom';

const aboutPages = [
  { name: 'Grade One Goods', path: '/about/grade-one-goods' },
  { name: 'About Us', path: '/about/about-us' },
  { name: 'Our Story', path: '/about/our-story' },
  { name: 'Our Markets', path: '/about/our-markets' },
  { name: 'Shopping Guide', path: '/about/shopping-guide' },
  { name: 'Product Standards', path: '/about/product-standards' },
  { name: 'Shipping', path: '/about/shipping' },
  { name: 'Returns', path: '/about/returns' },
  { name: 'Wholesale & Bulk Sales', path: '/about/wholesale-bulk-sales' },
  { name: 'Contact Us', path: '/about/contact-us' }
];

const AboutSidebar = () => {
  return (
    <aside className="hidden md:block w-64 sticky top-32 h-fit px-6">
      <nav className="space-y-1">
        <h3 className="text-lg font-light text-foreground mb-6">Information</h3>
        {aboutPages.map((page) => (
          <NavLink
            key={page.path}
            to={page.path}
            className={({ isActive }) =>
              `block py-2 text-sm font-light transition-all ${
                isActive
                  ? 'text-primary underline decoration-2 underline-offset-4'
                  : 'text-muted-foreground hover:text-foreground hover:underline hover:decoration-1 hover:underline-offset-4'
              }`
            }
          >
            {page.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default AboutSidebar;
