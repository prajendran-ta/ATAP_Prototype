import type { CampaignFlowData, DisplayBanner, RawCampaignPlatform, SearchAdConfig } from './campaignFlowData'
import { LONDONER_MAX_LANGUAGES } from '../../shared/campaignNaming'

/**
 * Flow profile for Millennium Hotels and Resorts ('Create campaigns with Max').
 *
 * Max only ships an Amadeus Hotels dataset, so for the advertisers picked in the first step the flow
 * reuses it with the brand name replaced (see setFlowAdvertiserName). Millennium Hotels and Resorts has a real
 * brief on top of that, applied here as data overrides:
 *  - platforms: Google Ads (Brand + Generic) and Amadeus DSP (Prospecting + Retargeting) only,
 *  - platform settings: location targeting United Kingdom (travellers to the Singapore hotels), the suggested
 *    brand + generic keywords adopted, the suggested creatives adopted in English,
 *  - splits: first level = Tactic, second level = none (see buildClosedWonDraft, which reads the
 *    profile through getFlowProfile()).
 * Everything is a pure data override; no component knows about the Londoner.
 */

const NAME = 'Millennium Hotels and Resorts'

// Budgets by tactic for the platforms in this flow (GBP). Paid search 192,000 + Display 120,000 = 312,000
// of the 480,000 media plan (video and metasearch are created separately).
const mediaPlanTable = (): CampaignFlowData['conversation']['mediaPlanTable'] => ({
  total: '£343,200',
  fees: '£31,200',
  groups: [
    {
      channel: 'Paid Search',
      subtotal: '£192,000',
      items: [
        { tactic: 'Brand', platforms: ['google-ads'], budget: '£58,000' },
        { tactic: 'Generic', platforms: ['google-ads'], budget: '£134,000' },
      ],
    },
    {
      channel: 'Display Advertising',
      subtotal: '£120,000',
      items: [
        { tactic: 'Prospecting', platforms: ['amadeus-dsp'], budget: '£72,000' },
        { tactic: 'Retargeting', platforms: ['amadeus-dsp'], budget: '£48,000' },
      ],
    },
  ],
})

// Suggested keywords (adopted as-is): brand = the group, its Singapore hotels and MyMillennium direct-booking
// intents; generic = Singapore stays. English, the creative language of the brief.
const BRAND_KEYWORDS = [
  'Millennium Hotels and Resorts',
  'Millennium Hotels Singapore',
  'M Hotel Singapore',
  'Grand Copthorne Waterfront Hotel',
  'Orchard Hotel Singapore',
  'M Social Singapore',
  "Copthorne King's Hotel Singapore",
  'MyMillennium',
  'MyMillennium member rates',
  'Millennium Hotels booking',
  'Millennium Hotels Singapore offers',
  'Millennium Hotels rates',
  'book Millennium Hotels Singapore',
  'Millennium Hotels official site',
  'Millennium Hotels reservations',
  'Millennium Hotels breakfast offer',
  'Millennium Hotels direct',
]
const GENERIC_KEYWORDS = [
  'Singapore hotel',
  'hotels in Singapore',
  'luxury hotel Singapore',
  'Orchard Road hotel',
  'Marina Bay hotel',
  'Singapore city centre hotel',
  'Singapore city break',
  'Singapore holiday from UK',
  'Singapore stopover hotel',
  'family hotel Singapore',
  'best hotels Singapore',
  'Singapore hotel deals',
]

// Paid search creatives (logo + images) uploaded to public/Millenum/; file names contain spaces, so encode them.
const millenniumAsset = (file: string) => `/Millenum/${encodeURIComponent(file)}`

// Search ad modelled on the live Google result for Millennium Hotels (MyMillennium membership, five sitelinks).
const SEARCH_EN = {
  headline: 'MyMillennium Member Rates | MyMillennium Membership',
  description:
    'Discover MyMillennium membership and enjoy dining privileges at participating hotels. Join MyMillennium for exclusive member rates, rewarding stays and privileges. Official Website.',
}
const SEARCH_AD: SearchAdConfig = {
  displayName: 'Millennium Hotels',
  displayUrl: 'https://www.millenniumhotels.com',
  logo: millenniumAsset('Screenshot 2026-12-15 at 09.56.37.png'),
  images: [
    { name: 'M Social Singapore lobby', path: millenniumAsset('M Social Singapore Lobby.jpg') },
    { name: 'M Hotel Singapore guest room', path: millenniumAsset('images (3).jpeg') },
    { name: 'Rooftop pool, Singapore', path: millenniumAsset('Exploring-Millennium-Hotels-and-Resorts-Singapore.webp') },
  ],
  sitelinks: [
    {
      title: 'Book Direct with MyMillennium',
      description: 'Book direct with MyMillennium to enjoy member rates and exclusive privileges.',
    },
    { title: 'Explore Hotels', description: 'Over 100 Hotels Around the Globe. Excellent Locations & Great Service' },
    { title: 'Hotels And Destinations', description: 'Explore luxury at Millennium Hotels Premium accommodations worldwide' },
    { title: 'Special Offers & Packages', description: 'Exclusive discounts and benefits Sign up as a member for free' },
    { title: 'Book Early with Breakfast', description: 'The earlier you book, the more you save!' },
  ],
}

// HTML5 display banners (Google Web Designer) for the Amadeus DSP Prospecting and Retargeting campaigns, served from
// public/Millenum/2021.12.07_MHR_GMKL_<size>/index.html.
export const LONDONER_BANNERS: DisplayBanner[] = [
  { id: '300x250', size: '300x250', width: 300, height: 250 },
  { id: '300x600', size: '300x600', width: 300, height: 600 },
  { id: '728x90', size: '728x90', width: 728, height: 90 },
  { id: '160x600', size: '160x600', width: 160, height: 600 },
].map(banner => ({ ...banner, path: `/Millenum/2021.12.07_MHR_GMKL_${banner.size}/index.html` }))

// The display copy lives in the banners themselves; these fields only describe it.
const DISPLAY_NOTE_EN = 'Messaging is defined in the HTML5 banners'

/** Returns a copy of `data` (already carrying the advertiser name) with the Londoner brief applied. */
export const applyLondonerProfile = (data: CampaignFlowData): CampaignFlowData => {
  const next = JSON.parse(JSON.stringify(data)) as CampaignFlowData

  next.basicInfo = {
    ...next.basicInfo,
    campaignName: `${NAME} UK to Singapore 2027 Campaign`,
    mediaPlanName: `${NAME} — 2027`,
    // Travellers from the UK (origin) to the Singapore hotels (destination).
    namingConvention: 'Channel_Tactic_OriginMarket_DestinationMarket_Language',
    nameParts: { origin: 'GB', destination: 'SG', language: 'English', languageByChannel: LONDONER_MAX_LANGUAGES },
  }
  next.keywords = { ...next.keywords, brand: BRAND_KEYWORDS, generic: GENERIC_KEYWORDS }

  // One property (the Singapore hotels). The brief splits by Tactic, so this list is not used to split, but it
  // keeps the Paris example properties from showing up anywhere.
  next.properties = [`${NAME} — Singapore`]
  next.propertyMediaPlans = (next.propertyMediaPlans ?? []).map(plan => ({ ...plan, properties: next.properties }))

  // Only the two platforms of the brief, in both selectable plans.
  next.conversation.mediaPlanTable = mediaPlanTable()
  next.mediaPlan2026 = { ...next.mediaPlan2026, mediaPlanName: `${NAME} — 2026`, mediaPlanTable: mediaPlanTable() }

  next.platforms = next.platforms.map(platform => {
    if (platform.id === 'google-ads') {
      return {
        ...platform,
        splitBy: 'None (By Tactic)',
        tactics: ['Brand', 'Generic'],
        targeting: {
          ...platform.targeting,
          location: 'United Kingdom',
          audience:
            'UK travellers to Singapore; In-market: Hotels in Singapore; Custom audience (first-party): Millennium loyalty members (MyMillennium)',
        },
        creative: {
          ...platform.creative,
          ...SEARCH_EN,
          searchAd: SEARCH_AD,
          assetImages: [],
          destination:
            'https://www.millenniumhotels.com/?utm_source=google&utm_medium=cpc&utm_campaign=sin_2027_uk_google',
        },
      } as RawCampaignPlatform
    }
    if (platform.id === 'amadeus-dsp') {
      return {
        ...platform,
        splitBy: 'None (By Tactic)',
        targeting: {
          ...platform.targeting,
          location: 'United Kingdom',
          audience:
            'First-party: Millennium website visitors 30d, Millennium abandoned bookings; affinity: Travel & Luxury; in-market: Hotels in Singapore; UK long-haul luxury travellers',
        },
        creative: {
          ...platform.creative,
          headline: DISPLAY_NOTE_EN,
          description: DISPLAY_NOTE_EN,
          adFormat: 'HTML5 display banners',
          banners: LONDONER_BANNERS,
          assetImages: [],
          destination:
            'https://www.millenniumhotels.com/?utm_source=amadeus_dsp&utm_medium=display&utm_campaign=sin_2027_uk_dsp',
        },
      } as RawCampaignPlatform
    }
    return platform
  })

  // English only: drop the dataset's French copy for the brief's platforms.
  next.localizedCreative = Object.fromEntries(
    Object.entries(next.localizedCreative).map(([platformId, copy]) => {
      if (platformId !== 'google-ads' && platformId !== 'amadeus-dsp') return [platformId, copy]
      const rest = { ...copy }
      delete rest.fr
      return [platformId, rest]
    }),
  )
  return next
}
