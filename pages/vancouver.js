import Link from 'next/link'
import Banner from '../public/areas/area2.webp'
import VancouverLoc from '../public/vancouver/vancouver.webp'
import VancouverPlumbingImg from '../public/vancouver/vancouver-plumbing-service.webp'
import { AreaServiceLayout } from '../sections/sections'

const inlineLinkStyle = {
  color: 'var(--blue)',
  fontWeight: 600,
  textDecoration: 'underline'
}

const vancouverData = {
  cityName: 'Vancouver',
  serviceType: 'Plumbing, Heating & Cooling Services Vancouver',
  meta: {
    title: 'Plumbing Services Vancouver | Heating & Cooling | Airlinx',
    description:
      'Plumbing services Vancouver homeowners can reach 24/7, plus heating, heat pump & water heater service from Airlinx Heating, Cooling & Plumbing Ltd.',
    canonical: 'https://airlinxheating.ca/vancouver/',
    ogImage: 'https://airlinxheating.ca/vancouver/vancouver.webp'
  },
  banner: {
    bg: Banner,
    title: 'Plumbing Services Vancouver, With Heating and Cooling Under One Roof'
  },
  intro: {
    image: VancouverLoc,
    imageAlt: 'Plumbing, heating and cooling services in Vancouver, BC',
    imageTitle: 'Vancouver Plumbing & HVAC Services',
    heading: 'Your Local Plumbing and Heating Company in Vancouver',
    paragraphs: [
      'A leaking tank in Kitsilano. A cold furnace in Renfrew. A top-floor Yaletown condo that won’t cool down in July. Airlinx Heating, Cooling & Plumbing Ltd. handles all three, so you make one call instead of three.',
      'Our plumbing services for Vancouver property owners are backed by licensed technicians, upfront pricing, and 24/7 emergency response.'
    ],
    primaryCta: {
      label: 'Call 604-363-6622',
      href: 'tel:604-363-6622',
      isTel: true
    },
    secondaryCta: {
      label: 'Request a Free Quote',
      href: '/contact-us/'
    }
  },
  serviceSections: [
    {
      id: 'plumbing-services',
      variant: 'plain-columns',
      heading: 'Plumbing Services in Vancouver',
      intro:
        'From sudden leaks to cold showers, plumbing problems can disrupt your whole day. Airlinx helps Vancouver homes and businesses get water and hot water systems working again.',
      sideImage: VancouverPlumbingImg,
      sideImageAlt:
        'Licensed Airlinx technician servicing residential plumbing and tankless water heater piping in Vancouver',
      sideImageTitle: 'Plumbing & Water Heater Service Vancouver',
      background: '#f8fafc',
      accentColor: 'var(--blue)',
      cards: [
        {
          icon: 'plumbing',
          title: '24 Hour Plumbing Service Vancouver',
          description:
            'Burst pipes and failed water heaters don’t wait for business hours. Our 24-hour plumbing service line in Vancouver is open every day, including holidays. If water is escaping, shut off your main valve while you wait.'
        },
        {
          icon: 'water',
          title: 'Water Heater Service',
          description:
            'No hot water, rusty water, or a rumbling tank are signs to book a water heater service. We check the key parts, then tell you whether repair or replacement makes more sense.'
        },
        {
          icon: 'tune',
          title: 'Service For Tankless Water Heater Units',
          description: (
            <>
              We clean inlet filters, flush units where needed, check venting and diagnose error codes.{' '}
              <Link href="/tankless-water-heaters/" style={inlineLinkStyle}>
                Explore tankless water heaters
              </Link>
              .
            </>
          )
        }
      ]
    },
    {
      id: 'heating-services',
      variant: 'open-grid',
      heading: 'Heating Services in Vancouver',
      intro: (
        <>
          Vancouver’s damp winters make a failed system feel colder fast. Our{' '}
          <Link href="/heating-services/" style={inlineLinkStyle}>
            heating services in Vancouver
          </Link>{' '}
          cover repairs, upkeep, and new equipment.
        </>
      ),
      background: '#ffffff',
      accentColor: 'var(--navy)',
      cards: [
        {
          icon: 'build',
          title: 'Heating Repair Vancouver BC',
          description:
            'Short cycling, uneven rooms or odd noises point to a fault. For heating repair Vancouver BC homes can count on, we diagnose first and confirm the price before work starts.'
        },
        {
          icon: 'emergency',
          title: 'Emergency Heating Service',
          description:
            'If your heat quits overnight, our Emergency Heating Service is available 24/7. Before calling, check the thermostat batteries, furnace switch, breaker, and filter.'
        },
        {
          icon: 'tune',
          title: 'Heating Maintenance Vancouver',
          description:
            'Book heating maintenance visits in Vancouver in late summer or early fall. An annual tune-up helps catch worn parts early and may be required by your warranty.'
        },
        {
          icon: 'heating',
          title: 'Furnace Services',
          description: (
            <>
              Our{' '}
              <Link href="/furnace/" style={inlineLinkStyle}>
                furnace services
              </Link>{' '}
              cover installation, repair and tune-ups, from sizing a new unit to fixing ignition, blower and airflow problems.
            </>
          )
        },
        {
          icon: 'fireplace',
          title: 'Fireplace Services',
          description: (
            <>
              We help with ignition problems, uneven flames, dirty glass, and routine{' '}
              <Link href="/fireplace/" style={inlineLinkStyle}>
                fireplace servicing
              </Link>
              . If you smell gas, leave the building, then call 911 or FortisBC’s emergency line.
            </>
          )
        }
      ]
    },
    {
      id: 'air-conditioning-services',
      variant: 'bento-cooling',
      heading: 'Air Conditioning Services',
      intro: (
        <>
          Since the 2021 heat dome, many households treat cooling as a safety need. Our{' '}
          <Link href="/air-conditioning-service/" style={inlineLinkStyle}>
            air conditioning services
          </Link>{' '}
          in Vancouver cover central and ductless systems, including AC repair, installation and maintenance.
        </>
      ),
      background: '#f8fafc',
      accentColor: 'var(--blue)',
      cards: [
        {
          icon: 'cooling',
          title: 'AC Installation',
          href: '/ac-installation/',
          description:
            'The right air conditioner should match your space, not just your budget. We assess room sizes, ductwork and electrical capacity before recommending a central or ductless system.'
        },
        {
          icon: 'handyman',
          title: 'AC Repair',
          href: '/ac-repair/',
          description: (
            <>
              Warm air, weak airflow, water leaks or unusual noises mean your system needs attention. We find the cause and confirm the price before starting the repair.{' '}
              <Link href="/contact-us/" style={inlineLinkStyle}>
                Book AC repair
              </Link>
              .
            </>
          )
        },
        {
          icon: 'tune',
          title: 'AC Maintenance',
          href: '/air-conditioning-maintenance/',
          description:
            'A spring tune-up gets your system ready before the first hot spell. We check filters, coils, refrigerant performance, drainage and controls.'
        },
        {
          icon: 'thermostat',
          title: 'Heat Pump Service',
          href: '/heat-pump/',
          description:
            'A heat pump cools in summer and heats in winter. Our Heat Pump Service includes sizing, installation, seasonal maintenance and repair.'
        },
        {
          icon: 'verified',
          title: 'High-Efficiency Heating and Cooling in Vancouver, BC',
          description: (
            <>
              The right high-efficiency heating and cooling in Vancouver, BC, depends on your insulation, ductwork, and electrical capacity. Rebate rules change, so check our{' '}
              <Link href="/heat-pump-rebate/" style={inlineLinkStyle}>
                heat pump rebate page
              </Link>{' '}
              before you buy.
            </>
          )
        }
      ]
    },
    {
      id: 'boiler-services',
      variant: 'cards',
      heading: 'Boiler Services',
      intro: (
        <>
          Many character homes and older apartment buildings rely on boilers for radiator or in-floor heat. Our{' '}
          <Link href="/boiler-services/" style={inlineLinkStyle}>
            boiler services
          </Link>{' '}
          keep them working.
        </>
      ),
      background: '#ffffff',
      accentColor: 'var(--navy)',
      cards: [
        {
          icon: 'build',
          title: 'Boiler Installation',
          href: '/boilers-installation/',
          description:
            'We size new boilers to your home’s heat loss and explain standard, combination, and high-efficiency options.'
        },
        {
          icon: 'handyman',
          title: 'Boiler Repair',
          href: '/boiler-repair/',
          description:
            'Cold radiators, banging pipes or falling pressure need prompt boiler repair. We confirm the price before fixing the fault.'
        },
        {
          icon: 'tune',
          title: 'Boiler Maintenance',
          href: '/boilers-maintenance/',
          description:
            'An annual boiler maintenance visit checks combustion, venting, pressure, the pump and safety controls.'
        }
      ]
    }
  ],
  commercialHighlight: {
    heading: 'Commercial Heating and Cooling in Vancouver',
    description:
      'Restaurants, offices, retail stores and strata buildings can’t afford long shutdowns. We provide commercial heating and cooling in Vancouver with planned maintenance, repairs and equipment replacement.',
    ctaLabel: 'See commercial HVAC',
    ctaHref: '/commercial-hvac/'
  },
  neighbourhoods: {
    heading: 'Vancouver Heating & Cooling Services for Every Neighbourhood',
    intro: 'Homes here vary block by block, and the job changes with them:',
    items: [
      {
        area: 'Kitsilano, Mount Pleasant and Grandview-Woodland:',
        details: 'Character homes often have older piping, limited duct space and dated electrical panels.'
      },
      {
        area: 'Downtown, Yaletown and the West End:',
        details: 'Condo and apartment work usually needs strata approval and booked building access.'
      },
      {
        area: 'Kerrisdale, Dunbar and Shaughnessy:',
        details: 'Larger homes may need zoned heating, boiler expertise or more than one system.'
      },
      {
        area: 'East Vancouver, Marpole and Hastings-Sunrise:',
        details: 'Basement suites add demand on hot water and heating.'
      }
    ],
    footer: 'Our Vancouver heating & cooling services are planned around these differences.'
  },
  whyChoose: {
    heading: 'Why Choose Airlinx',
    intro: 'People comparing plumbing and heating companies Vancouver-wide should look for proof, not promises. Airlinx offers:',
    bullets: [
      'Licensed technicians with over two decades of experience',
      'Upfront pricing and a competitor price match guarantee',
      'Service for all major brands',
      '24/7 assistance, 365 days a year'
    ],
    footer:
      'As a heating company Vancouver customers can reach from our nearby Burnaby office, we provide HVAC Service Vancouver wide, from small repairs to full replacements. Whatever heating and cooling service in Vancouver you need, we’ll explain your options first.'
  },
  faqs: [
    {
      id: 'faq-1',
      que: 'How quickly can you reach me in an emergency?',
      ans: 'Arrival time depends on your location, traffic, and call volume. Phone us, and we’ll give you a realistic estimate.',
      list: null
    },
    {
      id: 'faq-2',
      que: 'Do I need a permit for a new heat pump or water heater?',
      ans: 'Many installations do. Requirements depend on the equipment and the work involved, so ask us to confirm them in your quote.',
      list: null
    },
    {
      id: 'faq-3',
      que: 'Should I repair or replace my water heater?',
      ans: 'Age, leak location, and repair cost decide it. A leaking tank usually needs replacement, while a faulty valve or element can often be repaired.',
      list: null
    },
    {
      id: 'faq-4',
      que: 'Can you work in a strata building?',
      ans: 'Yes. Send us your strata’s requirements and access rules when booking.',
      list: null
    }
  ],
  bottomCta: {
    heading: 'Book Your Vancouver Service',
    description: 'Get plumbing services Vancouver homes and businesses can rely on, day or night.',
    primaryCta: {
      label: 'Call 604-363-6622',
      href: 'tel:604-363-6622',
      isTel: true
    },
    secondaryCta: {
      label: 'Book an Appointment Online',
      href: '/contact-us/'
    }
  },
  showBrandSlider: false,
  showCertifications: true,
  showLocations: true
}

const Vancouver = () => {
  return <AreaServiceLayout {...vancouverData} />
}

export default Vancouver
