// Search data (JSON-LD) that tells Google who the studio and its founder are.
// Copied unchanged from today's homepage and founder page, so search results keep
// crediting Nicolas Zapater-Lamadrid as the founder of WebHub Apps.

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.webhubapps.com/#organization",
      "name": "WebHub Apps",
      "alternateName": "WebHubApps",
      "url": "https://www.webhubapps.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.webhubapps.com/team/assets/w.webp",
        "width": 900,
        "height": 872
      },
      "description": "Independent app studio that brings human creativity and AI together to build useful apps for everyday life.",
      "founder": {
        "@id": "https://www.webhubapps.com/nicolas-zapater-lamadrid/#person"
      }
    },
    {
      "@type": "Person",
      "@id": "https://www.webhubapps.com/nicolas-zapater-lamadrid/#person",
      "name": "Nicolas Zapater-Lamadrid",
      "jobTitle": "Founder",
      "alternateName": [
        "Nick Zapater",
        "Nicolas Zapater"
      ],
      "url": "https://www.webhubapps.com/nicolas-zapater-lamadrid/",
      "sameAs": [
        "https://github.com/nickz872"
      ],
      "worksFor": {
        "@id": "https://www.webhubapps.com/#organization"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.webhubapps.com/#page",
      "url": "https://www.webhubapps.com/",
      "name": "WebHub Apps · Independent App Studio",
      "description": "Discover WebHub Apps, an independent studio creating web apps with human imagination and AI. Explore WebHub Hire, WebHub Master API and The Star Project.",
      "inLanguage": "en",
      "about": {
        "@id": "https://www.webhubapps.com/#organization"
      },
      "primaryImageOfPage": "https://www.webhubapps.com/team/assets/share.jpg",
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Claude",
          "applicationCategory": "Artificial intelligence",
          "creator": {
            "@type": "Organization",
            "name": "Anthropic"
          }
        },
        {
          "@type": "SoftwareApplication",
          "name": "ChatGPT",
          "applicationCategory": "Artificial intelligence",
          "creator": {
            "@type": "Organization",
            "name": "OpenAI"
          }
        },
        {
          "@type": "SoftwareApplication",
          "name": "Gemini",
          "applicationCategory": "Artificial intelligence",
          "creator": {
            "@type": "Organization",
            "name": "Google"
          }
        },
        {
          "@type": "SoftwareApplication",
          "name": "Manus",
          "applicationCategory": "Artificial intelligence",
          "creator": {
            "@type": "Organization",
            "name": "Manus"
          }
        },
        {
          "@type": "SoftwareApplication",
          "name": "Computer",
          "applicationCategory": "Artificial intelligence",
          "creator": {
            "@type": "Organization",
            "name": "Perplexity"
          }
        },
        {
          "@type": "SoftwareApplication",
          "name": "NickBot",
          "applicationCategory": "Artificial intelligence",
          "creator": {
            "@type": "Organization",
            "name": "WebHub Apps"
          }
        }
      ]
    }
  ]
};

export const founderJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://www.webhubapps.com/nicolas-zapater-lamadrid/#page",
      "url": "https://www.webhubapps.com/nicolas-zapater-lamadrid/",
      "name": "Nicolas Zapater-Lamadrid | Founder of WebHub Apps",
      "inLanguage": "en",
      "dateCreated": "2026-12-25T00:00:00-05:00",
      "dateModified": "2026-12-25T00:00:00-05:00",
      "mainEntity": {
        "@id": "https://www.webhubapps.com/nicolas-zapater-lamadrid/#person"
      }
    },
    {
      "@type": "Person",
      "@id": "https://www.webhubapps.com/nicolas-zapater-lamadrid/#person",
      "name": "Nicolas Zapater-Lamadrid",
      "givenName": "Nicolas",
      "familyName": "Zapater-Lamadrid",
      "alternateName": [
        "Nick Zapater",
        "Nicolas Zapater"
      ],
      "url": "https://www.webhubapps.com/nicolas-zapater-lamadrid/",
      "description": "Self-taught web developer in Florida and founder of WebHub Apps.",
      "jobTitle": "Founder",
      "worksFor": {
        "@id": "https://www.webhubapps.com/#organization"
      },
      "homeLocation": {
        "@type": "State",
        "name": "Florida"
      },
      "knowsAbout": [
        "Web development",
        "Web applications",
        "Human and AI collaboration"
      ],
      "sameAs": [
        "https://github.com/nickz872"
      ]
    },
    {
      "@type": "Organization",
      "@id": "https://www.webhubapps.com/#organization",
      "name": "WebHub Apps",
      "url": "https://www.webhubapps.com/",
      "founder": {
        "@id": "https://www.webhubapps.com/nicolas-zapater-lamadrid/#person"
      }
    }
  ]
};
